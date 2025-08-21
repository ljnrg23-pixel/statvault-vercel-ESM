
import { decodeState, startState, doAct } from '../lib/engine.js';

export default async function handler(req, res) {
  const body = req.body || {};
  let st = decodeState(body.state_b64);
  if(!st) st = startState();
  const type = body.type;
  const payload = body.payload || {};
  const out = doAct(st, type, payload);
  res.status(200).json(out);
}
