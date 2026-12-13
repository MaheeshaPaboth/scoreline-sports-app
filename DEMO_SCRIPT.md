# Scoreline demo (target 2 minutes 50 seconds)

Before recording, start Metro or install the bundled Android build. Check the demo login and team API on the device. Start signed out with networking enabled.

| Time | Show and explain |
| --- | --- |
| 0:00?0:15 | Show Login, quick-fill the demo credentials and sign in. Point out the user's name and the Premier League feed. |
| 0:15?0:32 | Open a club, show its stadium and description, then tap its heart. Open Favourites. |
| 0:32?1:00 | Close the app completely, disable networking and reopen it. Show the restored session, saved favourite, offline banner and cached Home list. Restore networking to trigger refresh. |
| 1:00?1:25 | Open RootNavigator and navigation/types. Trace Login through Home to Details and show the typed item ID. |
| 1:25?1:50 | Show the sports API and fetchSportsItems. Trace a successful response from the request through Redux to the saved list. Explain why thunks suit this flow. |
| 1:50?2:20 | Show storage.ts, favouritesSlice and useNetworkStatus. Explain what survives restart, how the banner gets its state and which transition triggers refresh. |
| 2:20?2:50 | Show the Keychain service and logout. Contrast token storage with the public team cache. Show the test results and explain one assertion. |

Capture five separate screenshots from this run: Login, Home, Details, Favourites and the cached list with the offline banner. Use your own narration and confirm the exported recording is under three minutes.
