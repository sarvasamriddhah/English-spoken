import { db } from '@config/database';

export class ContentService {
  async getDailyVocabulary() {
    const vocab = await db.queryOne(
      `SELECT * FROM vocabulary WHERE DATE(created_at) = CURRENT_DATE ORDER BY RANDOM() LIMIT 1`
    );

    return vocab;
  }

  async getDailyIdiom() {
    const idiom = await db.queryOne(
      `SELECT * FROM idioms WHERE DATE(created_at) = CURRENT_DATE ORDER BY RANDOM() LIMIT 1`
    );

    return idiom;
  }

  async getDailyPhrasalVerb() {
    const phrasalVerb = await db.queryOne(
      `SELECT * FROM phrasal_verbs WHERE DATE(created_at) = CURRENT_DATE ORDER BY RANDOM() LIMIT 1`
    );

    return phrasalVerb;
  }
}
