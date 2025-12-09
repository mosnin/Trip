"use client";

import { openDB, DBSchema, IDBPDatabase } from 'idb';

interface PyDreamDB extends DBSchema {
  images: {
    key: string;
    value: {
      id: string;
      prompt: string;
      imageData: string;
      timestamp: number;
    };
    indexes: { 'by-timestamp': number };
  };
}

class ImageDatabase {
  private dbPromise: Promise<IDBPDatabase<PyDreamDB>> | null = null;

  constructor() {
    // Only initialize in browser environment
    if (typeof window !== 'undefined') {
      this.dbPromise = openDB<PyDreamDB>('pydream-db', 1, {
        upgrade(db) {
          const store = db.createObjectStore('images', { keyPath: 'id' });
          store.createIndex('by-timestamp', 'timestamp');
        },
      });
    }
  }

  private async getDB(): Promise<IDBPDatabase<PyDreamDB>> {
    if (!this.dbPromise) {
      throw new Error('Database not available in server environment');
    }
    return this.dbPromise;
  }

  async saveImage(prompt: string, imageData: string): Promise<string> {
    const db = await this.getDB();
    const id = `img_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

    await db.add('images', {
      id,
      prompt,
      imageData,
      timestamp: Date.now(),
    });

    return id;
  }

  async getRecentImages(limit: number = 9): Promise<Array<{
    id: string;
    prompt: string;
    imageData: string;
    timestamp: number;
  }>> {
    const db = await this.getDB();
    const tx = db.transaction('images', 'readonly');
    const index = tx.store.index('by-timestamp');

    let cursor = await index.openCursor(null, 'prev');
    const images = [];

    while (cursor && images.length < limit) {
      images.push(cursor.value);
      cursor = await cursor.continue();
    }

    return images;
  }

  async deleteImage(id: string): Promise<void> {
    const db = await this.getDB();
    await db.delete('images', id);
  }

  async clearAll(): Promise<void> {
    const db = await this.getDB();
    await db.clear('images');
  }
}

export const imageDB = new ImageDatabase();
