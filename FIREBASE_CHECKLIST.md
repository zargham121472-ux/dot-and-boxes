# Firebase setup checklist

| Step | Status |
|------|--------|
| 1. Create Realtime Database (Build → Realtime Database → Create Database, test mode) | ✅ You said done |
| 2. Paste rules from `firebase-database.rules.json` in Realtime Database → Rules → Publish | ✅ You said done |
| 3. Add web app in Project settings → Your apps → Web `</>` and copy `firebaseConfig` | ✅ You said done |
| 4. **Paste the 3 values into `src/firebaseConfig.ts`** (see below) | ⬜ Do this last |

## Last step: paste into `src/firebaseConfig.ts`

In Firebase Console: **Project settings** (gear) → **Your apps** → your **Web** app. You’ll see something like:

```javascript
apiKey: "AIzaSyB...",
messagingSenderId: "123456789012",
appId: "1:123456789012:web:abc...",
```

In your project, open **`src/firebaseConfig.ts`** and replace:

- `'YOUR_FIREBASE_API_KEY'` → your **apiKey** (in quotes)
- `'YOUR_FIREBASE_MESSAGING_SENDER_ID'` → your **messagingSenderId** (in quotes)
- `'YOUR_FIREBASE_APP_ID'` → your **appId** (in quotes)

Save the file. Then run the app and use the **Online** tab to create or join a room.
