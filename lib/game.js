
export const GAME = {
  startDate: "1994-04-04",
  rng: { a: 1664525, c: 1013904223, mod: 2 ** 32, seedDefault: 987654321 },
  coreStats: ["math","reading","science","art","athletics","aesthetics","fun"],
  mechanics: {
    weekdayPlanGain: 1,
    weekendFreeGain: 5,
    walkHome: { dailyTriggerChance: 0.25, selectionMode: "sequence", convoPlayerTurns: 3 }
  },
  calendarEvents: [
    { date:"1994-04-04", id:"opening_day" },
    { date:"1994-05-02", date_to:"1994-05-08", id:"golden_week" },
    { date:"1994-05-28", id:"athletics_festival_day1" },
    { date:"1994-05-29", id:"athletics_festival_day2" },
    { date:"1994-06-20", id:"club_festival" },
    { date:"1994-09-09", id:"club_meeting_1" },
    { date:"1994-09-26", date_to:"1994-10-02", id:"school_trip" },
    { date:"1994-10-31", id:"halloween" },
    { date:"1994-11-25", id:"club_meeting_2" },
    { date:"1994-12-24", id:"xmas_party" },
    { date:"1995-01-01", id:"new_year" },
    { date:"1995-02-14", id:"valentines" },
    { date:"1995-02-25", date_to:"1995-02-26", id:"club_meeting_3" },
    { date:"1995-03-13", id:"white_day" },
    { date:"1995-03-14", date_to:"1995-03-15", id:"finals" },
    { date:"1995-03-17", id:"ending_day" }
  ],
  dateLocations: ["Movies","Amusement Park","Local Park","Karaoke","Art Museum","Aquarium","Sporting Event","Library","Coffee","Hike"],
  locationSynonyms: {
    "Movies":["movie theater","cinema","drive-in movie","drive-in theater","film"],
    "Coffee":["cafe","coffee shop","latte place"],
    "Library":["book stacks","reading room","public library"],
    "Sporting Event":["stadium","ball game","sports arena","gym"],
    "Art Museum":["museum","gallery","science museum"],
    "Hike":["trail","mountain walk","beach","seaside"],
    "Local Park":["park","riverside park","playground"]
  },
  girls: {
    shiori:{ yesWalk:20, yesDate:20, unlock:{type:"event", id:"opening_day"}, prefs:["Movies","Amusement Park","Local Park","Art Museum","Coffee"] },
    hikaru:{ yesWalk:25, yesDate:25, unlock:{type:"post_dates",target:"shiori",min_dates:2}, prefs:["Movies","Amusement Park","Local Park","Art Museum","Coffee"] },
    kimiko:{ yesWalk:100, yesDate:100, unlock:{type:"thresholds",all_core_stats_at_least:5}, prefs:["Movies","Amusement Park","Local Park","Art Museum","Coffee"] },
    aiko:{ yesWalk:50, yesDate:50, unlock:{type:"stat_reach",stat:"math",min:50}, prefs:["Movies","Amusement Park","Local Park","Art Museum","Coffee"] },
    yumi:{ yesWalk:40, yesDate:40, unlock:{type:"stat_reach",stat:"reading",min:50}, prefs:["Library","Coffee","Local Park","Art Museum","Movies"] },
    miyuki:{ yesWalk:50, yesDate:50, unlock:{type:"stat_reach",stat:"science",min:50}, prefs:["Art Museum","Local Park","Aquarium","Coffee","Amusement Park"] },
    emiko:{ yesWalk:40, yesDate:40, unlock:{type:"stat_reach",stat:"art",min:50}, prefs:["Art Museum","Local Park","Coffee","Movies","Amusement Park"] },
    kaori:{ yesWalk:60, yesDate:60, unlock:{type:"stat_reach",stat:"athletics",min:50}, prefs:["Sporting Event","Amusement Park","Local Park","Hike","Coffee"] },
    sakura:{ yesWalk:50, yesDate:50, unlock:{type:"stat_reach",stat:"aesthetics",min:50}, prefs:["Art Museum","Coffee","Amusement Park","Local Park","Movies"] },
    yuki:{ yesWalk:70, yesDate:70, unlock:{type:"stat_reach",stat:"fun",min:50}, prefs:["Amusement Park","Karaoke","Local Park","Movies","Coffee"] }
  }
};
