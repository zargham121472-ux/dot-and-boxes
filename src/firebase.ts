import { initializeApp, type FirebaseApp } from 'firebase/app';
import { getDatabase, type Database } from 'firebase/database';
import { firebaseConfig } from './firebaseConfig';

let app: FirebaseApp | null = null;
let db: Database | null = null;

export function getFirebaseApp(): FirebaseApp {
  if (app) {
    return app;
  }
  app = initializeApp(firebaseConfig);
  return app;
}

export function getDb(): Database {
  if (db) {
    return db;
  }
  db = getDatabase(getFirebaseApp());
  return db;
}
