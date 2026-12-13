# Scoreline

IN3210 Assignment 2 ? Index 234009A. The last numeric digit (9) selects Sports. The preceding digit (0) selects offline-first discovery.

Scoreline lists English Premier League clubs from TheSportsDB. Sign in with the demo account, open a club to read about its stadium and history, and tap the heart to keep it in Favourites. After the first successful download, the saved list and favourites remain readable offline. Team badges use remote image URLs, so images that the device has never loaded may be unavailable offline.

## Run the app

1. Clone this repository and run `npm ci --legacy-peer-deps` using Node 18 or newer.
2. For Android, install JDK 17 and Android Studio with SDK Platform 35 and Build Tools 35.0.0. Set `JAVA_HOME` and `ANDROID_HOME`, then start an emulator or connect a phone with USB debugging.
3. Start Metro with `npm start`. In a second terminal, run `npm run android`.
4. For iOS, use macOS with Xcode. Run `bundle install` in the root and `bundle exec pod install` inside `ios/`. Return to the root and run `npm run ios` with Metro running.
5. On Login, tap **Quick-fill Demo Credentials**, then **Sign In**. DummyJSON provides the demo user `emilys` with password `emilyspass`. Registration calls its simulated user creation endpoint. Use the demo account to sign in.

A successful [Android build](https://github.com/MaheeshaPaboth/scoreline-sports-app/actions/workflows/android.yml) provides a downloadable **Scoreline-Android** artifact. Extract the APK and install it on Android. This assignment build uses the standard development signing key.

## Architecture

`App.tsx` installs Redux and the theme provider. `src/navigation/` switches between the auth stack and the Home and Favourites tabs. The Home stack owns the Details route. Each feature under `src/features/` contains its screens and related state or API code. Shared storage, connectivity monitoring and reusable views live in `src/shared/`. Colours, spacing and text styles live in `src/theme/`.

## Key decisions

- **Redux Toolkit thunks** coordinate network requests and local storage. The sports thunk checks connectivity, saves a successful response and reads the last list when a request fails. Screens can display existing clubs while a refresh runs.
- **Separate storage by purpose.** The Keychain service stores the authentication session and clears it on logout. AsyncStorage holds public team data, favourites and the theme preference. Favourites contain enough team information to read Details without another request.
- **Pass a team ID to Details.** Both tabs can open the same club without copying a team object into navigation state. Details looks up the ID online or resolves it against saved records offline.
- **Refresh on reconnect.** The NetInfo listener remembers the previous connection state. An offline-to-online transition refreshes the list automatically. A single banner above the tabs shows when saved data is in use.

## Screenshots

Captured on an Android emulator. Select a screenshot to view it at full size.

| Login | Home | Team details |
| --- | --- | --- |
| [![Scoreline sign-in form](docs/screenshots/login.png)](docs/screenshots/login.png) | [![Premier League team list](docs/screenshots/home.png)](docs/screenshots/home.png) | [![Arsenal team details](docs/screenshots/details.png)](docs/screenshots/details.png) |

| Favourites | Offline mode |
| --- | --- |
| [![Arsenal saved in Favourites](docs/screenshots/favourites.png)](docs/screenshots/favourites.png) | [![Cached teams and the offline banner in airplane mode](docs/screenshots/offline.png)](docs/screenshots/offline.png) |

## Verification and demonstration

Run `npm run typecheck`, `npm run lint` and `npm test -- --runInBand`. The tests cover reducer transitions, input rules, the offline banner and team-card interactions. Dark mode is the selected bonus.

The [demo guide](DEMO_SCRIPT.md) covers the recording sequence.
