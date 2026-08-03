import Database from "better-sqlite3";
import fs from "node:fs";
import path from "node:path";

const globalForDb = globalThis as unknown as { __lawnDb?: Database.Database };

function initDb(): Database.Database {
  const dataDir = path.join(process.cwd(), "data");
  if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });

  const instance = new Database(path.join(dataDir, "lawn.db"), { timeout: 5000 });
  instance.pragma("busy_timeout = 5000");
  instance.pragma("journal_mode = WAL");
  instance.pragma("foreign_keys = ON");

  instance.exec(`
    CREATE TABLE IF NOT EXISTS logs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      type TEXT NOT NULL,
      date TEXT NOT NULL,
      product TEXT,
      n_pct REAL,
      p_pct REAL,
      k_pct REAL,
      amount TEXT,
      notes TEXT,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS photos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      filename TEXT NOT NULL,
      taken_date TEXT NOT NULL,
      notes TEXT,
      diagnosis TEXT,
      diagnosis_summary TEXT,
      log_id INTEGER REFERENCES logs(id) ON DELETE SET NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS profile (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      grass_type TEXT NOT NULL DEFAULT 'cool-season',
      grass_species TEXT,
      region TEXT,
      lawn_size TEXT,
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS ai_cache (
      cache_key TEXT PRIMARY KEY,
      payload TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `);

  instance
    .prepare(`INSERT OR IGNORE INTO profile (id, grass_type) VALUES (1, 'cool-season')`)
    .run();

  return instance;
}

export function getDb(): Database.Database {
  if (!globalForDb.__lawnDb) {
    globalForDb.__lawnDb = initDb();
  }
  return globalForDb.__lawnDb;
}

export type { LogType, LawnLog, LawnPhoto, LawnProfile } from "./types";
