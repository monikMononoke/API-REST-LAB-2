import { Hono } from 'hono';
import { logger } from 'hono/logger';
import { cors } from 'hono/cors';
import { serve } from '@hono/node-server';
import { readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { characters } from './mock-data.js';
import { CharacterListResponse } from './model.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const dbFilePath = join(__dirname, 'db.json');

let db = {
  characters,
};

const loadDb = async () => {
  try {
    const raw = await readFile(dbFilePath, 'utf-8');
    db = JSON.parse(raw);
  } catch {
    // If db.json does not exist yet, start from mock-data.
  }
};

const saveDb = async () => {
  await writeFile(dbFilePath, JSON.stringify(db, null, 2), 'utf-8');
};

const app = new Hono();
app.use(logger());

app.use('/api/*', cors());

app.get('/api/character', async (context) => {
  const response: CharacterListResponse = {
    info: {
      count: db.characters.length,
    },
    results: db.characters,
  };
  return context.json(response);
});

app.get('/api/character/:id', (context) => {
  return context.json(
    db.characters.find((c) => c.id === Number(context.req.param('id')))
  );
});

app.put('/api/character/:id', async (context) => {
  const id = Number(context.req.param('id'));
  const character = await context.req.json();
  db.characters = db.characters.map((c) =>
    c.id === id ? { ...c, ...character } : c
  );

  await saveDb();

  return context.body(null, 204);
});

const bootstrap = async () => {
  await loadDb();

  serve({ fetch: app.fetch, port: 3000 }, (info) => {
    console.log(`API running on ${info.port}`);
  });
};

bootstrap();
