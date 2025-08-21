
import { GAME } from './game.js';

export function encodeState(s){ return Buffer.from(JSON.stringify(s)).toString('base64'); }
export function decodeState(b64){
  if(!b64) return null;
  try { return JSON.parse(Buffer.from(b64, 'base64').toString('utf8')); }
  catch { return null; }
}
export function startState(){
  const stats = {}; for(const k of GAME.coreStats) stats[k]=0;
  return {
    date: GAME.startDate,
    seed: GAME.rng.seedDefault,
    weekPlan: null,
    core: stats,
    girls: Object.fromEntries(Object.keys(GAME.girls).map(id => [id, {unlocked:false, phone:false, walk_home:0, preferred_date:0, dates:0}])),
    rr:{queue:[], index:0},
    walkChat: null
  };
}
export function weekdayName(dateStr){
  const d = new Date(dateStr+'T00:00:00Z');
  return ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'][d.getUTCDay()];
}
function plusDays(dateStr, n){
  const d = new Date(dateStr+'T00:00:00Z'); d.setUTCDate(d.getUTCDate()+n);
  return d.toISOString().slice(0,10);
}
function inRange(dateStr, ev){
  if(ev.date_to){ return dateStr >= ev.date && dateStr <= ev.date_to; }
  return dateStr === ev.date;
}
function todayEvent(state){
  return GAME.calendarEvents.find(ev => inRange(state.date, ev)) || null;
}
function lcgNext(state){
  const {a,c,mod} = GAME.rng;
  state.seed = (state.seed * a + c) % mod;
  return state.seed / mod;
}
function unlockCheck(state){
  for(const [id,g] of Object.entries(GAME.girls)){
    if(state.girls[id].unlocked) continue;
    const u = g.unlock;
    if(u.type === 'event'){
      const ev = todayEvent(state);
      if(ev && ev.id===u.id){
        state.girls[id].unlocked=true; state.girls[id].phone=true;
        if(!state.rr.queue.includes(id)) state.rr.queue.push(id);
      }
    }else if(u.type === 'thresholds'){
      const ok = GAME.coreStats.every(k => state.core[k] >= (u.all_core_stats_at_least||0));
      if(ok){ state.girls[id].unlocked=true; if(!state.rr.queue.includes(id)) state.rr.queue.push(id); }
    }else if(u.type === 'stat_reach'){
      if(state.core[u.stat] >= u.min){ state.girls[id].unlocked=true; if(!state.rr.queue.includes(id)) state.rr.queue.push(id); }
    }else if(u.type === 'post_dates'){
      const tgt = u.target;
      if(state.girls[tgt]?.dates >= (u.min_dates||0)){ state.girls[id].unlocked=true; if(!state.rr.queue.includes(id)) state.rr.queue.push(id); }
    }
  }
}
function pickGirl(state){
  const unlocked = Object.keys(state.girls).filter(id => state.girls[id].unlocked);
  if(unlocked.length===0) return null;
  if(GAME.mechanics.walkHome.selectionMode==='random'){
    const idx = Math.floor(lcgNext(state) * unlocked.length);
    return unlocked[idx];
  }else{
    if(state.rr.queue.length===0) state.rr.queue = unlocked.slice();
    const id = state.rr.queue[state.rr.index % state.rr.queue.length];
    state.rr.index = (state.rr.index + 1) % state.rr.queue.length;
    return id;
  }
}

export function doSync(st){
  const weekday = weekdayName(st.date);
  const ev = todayEvent(st);
  if(ev) unlockCheck(st);
  return {
    state_b64: encodeState(st),
    cues: {
      date: st.date,
      weekday,
      event: ev ? ev.id : null,
      needs_week_plan: (weekday==='Monday' && !st.weekPlan) ? true : false,
      weekend_choice_needed: (weekday==='Saturday' || weekday==='Sunday') ? true : false,
      note: ev ? `Event today: ${ev.id}` : 'No special event today.'
    }
  };
}

export function doAct(st, type, payload){
  const weekday = weekdayName(st.date);
  const result = {};
  function endDay(){
    st.walkChat = null;
    st.date = plusDays(st.date, 1);
    result.ended = true;
    result.next_date = st.date;
    result.next_weekday = weekdayName(st.date);
  }

  if(type==='set_week_plan'){
    if(weekday!=='Monday') result.error='Not Monday';
    else if(!GAME.coreStats.includes(payload.stat)) result.error='Invalid stat';
    else { st.weekPlan = payload.stat; result.ok=true; }
  }
  else if(type==='train_weekday'){
    if(['Monday','Tuesday','Wednesday','Thursday','Friday'].includes(weekday)){
      if(!st.weekPlan) result.error='No weekly plan set';
      else { st.core[st.weekPlan] += GAME.mechanics.weekdayPlanGain; result.ok=true; }
    } else result.error='Not a weekday';
  }
  else if(type==='train_weekend'){
    if(weekday==='Saturday' || weekday==='Sunday'){
      if(!GAME.coreStats.includes(payload.stat)) result.error='Invalid stat';
      else { st.core[payload.stat] += GAME.mechanics.weekendFreeGain; result.ok=true; }
    } else result.error='Not a weekend';
  }
  else if(type==='roll_after_school'){
    if(['Monday','Tuesday','Wednesday','Thursday','Friday'].includes(weekday)){
      const r = lcgNext(st);
      if(r < GAME.mechanics.walkHome.dailyTriggerChance){
        const gid = pickGirl(st);
        if(gid){ result.outcome = 'girl_waiting'; result.girl_id = gid; }
        else { result.outcome='none'; endDay(); }
      } else { result.outcome='none'; endDay(); }
    } else result.error='After school only on weekdays';
  }
  else if(type==='ask_walk_home'){
    const gid = payload.girl_id;
    if(!gid || !st.girls[gid]?.unlocked) result.error='Girl not available';
    else if(payload.answer!=='yes'){ result.outcome='declined_by_player'; endDay(); }
    else {
      const chance = (GAME.girls[gid].yesWalk||0)/100;
      const r = lcgNext(st);
      if(r < chance){ st.walkChat = { girlId: gid, turn: 0 }; result.outcome='accepted'; }
      else { result.outcome='declined_by_girl'; endDay(); }
    }
  }
  else if(type==='walk_chat'){
    const chat = st.walkChat;
    if(!chat) result.error='No active walk chat';
    else {
      chat.turn += 1;
      result.turn = chat.turn;
      if(chat.turn >= GAME.mechanics.walkHome.convoPlayerTurns){
        st.girls[chat.girlId].walk_home += 1;
        st.walkChat = null;
        result.finished = true;
        endDay();
      } else { result.finished = false; }
    }
  }
  else if(type==='stats'){
    result.stats = st.core;
  }
  else if(type==='advance_day'){
    endDay();
  }
  else { result.error='Unknown action type'; }

  unlockCheck(st);
  return { state_b64: encodeState(st), result };
}
