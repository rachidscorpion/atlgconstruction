import Database from 'better-sqlite3';
import path from 'path';
import fs from 'fs';

const DATA_DIR = path.join(process.cwd(), 'data');
const DB_PATH = path.join(DATA_DIR, 'gallery.db');

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

const db = new Database(DB_PATH);

// Enable WAL mode for better concurrent access
db.pragma('journal_mode = WAL');

// Create tables
db.exec(`
  CREATE TABLE IF NOT EXISTS admins (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS gallery_images (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    filename TEXT NOT NULL,
    original_filename TEXT NOT NULL,
    uploaded_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    file_size INTEGER,
    mime_type TEXT
  );

  CREATE INDEX IF NOT EXISTS idx_gallery_filename ON gallery_images(filename);
`);

export interface Admin {
  id: number;
  username: string;
  password_hash: string;
  created_at: string;
}

export interface GalleryImage {
  id: number;
  filename: string;
  original_filename: string;
  uploaded_at: string;
  file_size: number | null;
  mime_type: string | null;
}

// Admin operations
export const adminOps = {
  findByUsername: (username: string): Admin | undefined => {
    const stmt = db.prepare('SELECT * FROM admins WHERE username = ?');
    return stmt.get(username) as Admin | undefined;
  },

  create: (username: string, passwordHash: string): Admin => {
    const stmt = db.prepare('INSERT INTO admins (username, password_hash) VALUES (?, ?)');
    const result = stmt.run(username, passwordHash);
    const admin = db.prepare('SELECT * FROM admins WHERE id = ?').get(result.lastInsertRowid) as Admin;
    return admin;
  },

  getAll: (): Admin[] => {
    const stmt = db.prepare('SELECT * FROM admins');
    return stmt.all() as Admin[];
  }
};

// Gallery operations
export const galleryOps = {
  getAll: (): GalleryImage[] => {
    const stmt = db.prepare('SELECT * FROM gallery_images ORDER BY uploaded_at DESC');
    return stmt.all() as GalleryImage[];
  },

  getById: (id: number): GalleryImage | undefined => {
    const stmt = db.prepare('SELECT * FROM gallery_images WHERE id = ?');
    return stmt.get(id) as GalleryImage | undefined;
  },

  getByFilename: (filename: string): GalleryImage | undefined => {
    const stmt = db.prepare('SELECT * FROM gallery_images WHERE filename = ?');
    return stmt.get(filename) as GalleryImage | undefined;
  },

  create: (filename: string, originalFilename: string, fileSize?: number, mimeType?: string): GalleryImage => {
    const stmt = db.prepare('INSERT INTO gallery_images (filename, original_filename, file_size, mime_type) VALUES (?, ?, ?, ?)');
    const result = stmt.run(filename, originalFilename, fileSize || null, mimeType || null);
    const image = db.prepare('SELECT * FROM gallery_images WHERE id = ?').get(result.lastInsertRowid) as GalleryImage;
    return image;
  },

  delete: (id: number): boolean => {
    const stmt = db.prepare('DELETE FROM gallery_images WHERE id = ?');
    const result = stmt.run(id);
    return result.changes > 0;
  },

  deleteByFilename: (filename: string): boolean => {
    const stmt = db.prepare('DELETE FROM gallery_images WHERE filename = ?');
    const result = stmt.run(filename);
    return result.changes > 0;
  }
};

export default db;
