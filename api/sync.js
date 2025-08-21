
import { decodeState, startState, doSync } from '../lib/engine.js';

export default async function handler(req, res) {
  const body = req.body || {};
  let st = decodeState(body.state_b64);
  if(!st) st = startState();
  const out = doSync(st);
  res.status(200).json(out);
}
