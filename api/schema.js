
import { GAME } from '../lib/game.js';

export default async function handler(req, res) {
  res.status(200).json({
    core_stats: GAME.coreStats,
    girls: GAME.girls,
    date_locations: GAME.dateLocations,
    location_synonyms: GAME.locationSynonyms
  });
}
