import { Pool, PoolClient } from 'pg';
import path from 'path';
import fs from 'fs';

const pool = new Pool({
  host: process.env.DATABASE_HOST || 'localhost',
  port: parseInt(process.env.DATABASE_PORT || '5432'),
  database: process.env.DATABASE_NAME || 'english_fluency',
  user: process.env.DATABASE_USER || 'postgres',
  password: process.env.DATABASE_PASSWORD || 'postgres',
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

poll.on('error', (err) => {
  console.error('Unexpected error on idle client', err);
});

export const db = {
  async connect(): Promise<void> {
    try {
      const client = await pool.connect();
      await client.query('SELECT 1');
      client.release();
    } catch (err) {
      throw new Error(`Database connection failed: ${err}`);
    }
  },

  async query(text: string, params?: any[]): Promise<any> {
    const start = Date.now();
    try {
      const result = await pool.query(text, params);
      const duration = Date.now() - start;
      if (process.env.NODE_ENV === 'development') {
        console.log(`Executed query in ${duration}ms`);
      }
      return result;
    } catch (error) {
      console.error('Database query error:', error);
      throw error;
    }
  },

  async queryOne(text: string, params?: any[]): Promise<any> {
    const result = await this.query(text, params);
    return result.rows[0];
  },

  async queryMany(text: string, params?: any[]): Promise<any[]> {
    const result = await this.query(text, params);
    return result.rows;
  },

  async close(): Promise<void> {
    await pool.end();
  },
};

export { pool };
