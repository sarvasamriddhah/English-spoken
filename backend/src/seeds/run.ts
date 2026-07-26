import { v4 as uuid } from 'uuid';
import { db } from '@config/database';

const seedData = async () => {
  try {
    console.log('Seeding database...');

    // Seed vocabulary
    const vocabularyData = [
      {
        id: uuid(),
        word: 'serendipity',
        definition: 'The occurrence of events by chance in a happy or beneficial way',
        example_usage: 'Meeting my best friend was pure serendipity.',
        difficulty_level: 'intermediate',
      },
      {
        id: uuid(),
        word: 'ephemeral',
        definition: 'Lasting for a very short time',
        example_usage: 'The beauty of cherry blossoms is ephemeral.',
        difficulty_level: 'advanced',
      },
      {
        id: uuid(),
        word: 'eloquent',
        definition: 'Fluent or persuasive in speaking or writing',
        example_usage: 'The speaker gave an eloquent speech.',
        difficulty_level: 'advanced',
      },
    ];

    for (const vocab of vocabularyData) {
      await db.query(
        `INSERT INTO vocabulary (id, word, definition, example_usage, difficulty_level) 
         VALUES ($1, $2, $3, $4, $5) ON CONFLICT DO NOTHING`,
        [vocab.id, vocab.word, vocab.definition, vocab.example_usage, vocab.difficulty_level]
      );
    }

    // Seed idioms
    const idiomData = [
      {
        id: uuid(),
        idiom: 'break the ice',
        meaning: 'To initiate conversation in a social setting to reduce awkwardness',
      },
      {
        id: uuid(),
        idiom: 'piece of cake',
        meaning: 'Something that is easy to do',
      },
      {
        id: uuid(),
        idiom: 'under the weather',
        meaning: 'To feel sick or unwell',
      },
    ];

    for (const idiom of idiomData) {
      await db.query(
        `INSERT INTO idioms (id, idiom, meaning) VALUES ($1, $2, $3) ON CONFLICT DO NOTHING`,
        [idiom.id, idiom.idiom, idiom.meaning]
      );
    }

    // Seed phrasal verbs
    const phrasalVerbData = [
      {
        id: uuid(),
        phrasal_verb: 'give up',
        meaning: 'To stop trying or to quit',
      },
      {
        id: uuid(),
        phrasal_verb: 'pick up',
        meaning: 'To collect someone/something or to learn something quickly',
      },
      {
        id: uuid(),
        phrasal_verb: 'put off',
        meaning: 'To postpone or to make someone feel uncomfortable',
      },
    ];

    for (const pv of phrasalVerbData) {
      await db.query(
        `INSERT INTO phrasal_verbs (id, phrasal_verb, meaning) VALUES ($1, $2, $3) ON CONFLICT DO NOTHING`,
        [pv.id, pv.phrasal_verb, pv.meaning]
      );
    }

    console.log('✓ Database seeding completed');
    await db.close();
    process.exit(0);
  } catch (error) {
    console.error('Seeding failed:', error);
    process.exit(1);
  }
};

seedData();
