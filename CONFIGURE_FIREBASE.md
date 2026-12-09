# Configure Firebase for Dots and Boxes Multiplayer

This app uses **Firebase Realtime Database** (not Firestore), so you **do not need to enable billing**. The free Spark plan is enough.

Follow these steps.

## 1. Create or open a Firebase project

1. Go to **[Firebase Console](https://console.firebase.google.com)** and sign in with your Google account.
2. Click **"Create a project"** (or select your existing project, e.g. `dot-and-boxes-bf2dd`).
3. Enter a project name and continue through the setup. You can turn off Google Analytics if you don’t need it.

## 2. Create Realtime Database (no billing)

1. In the left sidebar, go to **Build → Realtime Database**.
2. Click **"Create Database"**.
3. Pick a location (e.g. your region) and click **Next**.
4. Choose **"Start in test mode"** so the app can read and write during development. Click **Enable**.

You do **not** need to enable billing for Realtime Database.

## 3. Add an index for room codes (required for “Join by code”)

1. In Realtime Database, open the **Rules** tab.
2. Open **`firebase-database.rules.json`** in this project, copy its full contents, and paste into the Rules editor (replace existing rules).
3. Click **Publish**.

## 4. Register a web app and get your config

1. Click the **gear icon** next to "Project Overview" → **Project settings**.
2. Under **"Your apps"**, click the **Web** icon `</>` to add a web app (if you haven’t already).
3. Enter an app nickname (e.g. `Dots and Boxes`) and click **Register app**.
4. Copy the `firebaseConfig` object (apiKey, authDomain, projectId, etc.).

## 5. Paste the config into the app

1. Open **`src/firebaseConfig.ts`** in this project.
2. Replace the placeholder values with the ones from the Firebase Console.

Example:

```ts
export const firebaseConfig = {
  apiKey: 'AIzaSyC...',
  authDomain: 'dot-and-boxes-bf2dd.firebaseapp.com',
  projectId: 'dot-and-boxes-bf2dd',
  storageBucket: 'dot-and-boxes-bf2dd.appspot.com',
  messagingSenderId: '123456789012',
  appId: '1:123456789012:web:abcdef...',
};
```

3. Save the file.

## 6. Run the app

Restart Metro if it’s running, then run the app. Use the **Online** tab to create or join a multiplayer room.

---

**Summary:** Use **Realtime Database** (Build → Realtime Database → Create Database). Do **not** use Firestore for this app; the project is set up for Realtime Database only, and it works on the free plan without billing.
