# Scout planner

Scout planner is a single-page app that helps with planning scout events.

You can try it at https://harmac.cz

## Running locally for development
1) Setup Firestore emulator (see [instructions](https://cloud.google.com/firestore/docs/emulator)) and start it: `gcloud emulators firestore start --host-port 127.0.0.1:8080`.
2) Save the Firestore emulator host to `client/.env.local` file - create `client/.env.local` file with the following content:
```
FIRESTORE_EMULATOR_HOST="127.0.0.1:8080"
```
3) From the repository root, install dependencies with `npm ci -w common -w client`.
4) Start the development server with `npm start -w client` and open http://localhost:3000. Restart the server after changing `client/.env.local`.

Only Firestore uses this emulator. Firebase Authentication and Cloud Functions still use their configured services. The production build ignores `FIRESTORE_EMULATOR_HOST`.
