# AI Usage Report (AI_USAGE.md)

**Student Index:** 234009A  
**Course:** Mobile Application Development Assignment  
**Project:** Scoreline (Sports App with Offline-First Twist)

---

## 1. AI Tools Utilized

During the design, implementation, and quality verification of the **Scoreline** React Native project, the following AI tools and models were used:

1. **Google DeepMind Antigravity (Gemini 3.8 Flash):**
   - Project scaffolding, architectural guidance, and feature-based folder organization.
   - Authoring TypeScript interfaces, Zod validation schemas, and Redux Toolkit slices.
   - Generating component unit tests with React Native Testing Library (RNTL).
2. **Claude / ChatGPT (Prompt Analysis & Requirement Mapping):**
   - Deconstructing the assignment prompt requirements (Index calculation: $234009\text{A} \rightarrow$ Sports domain & Offline-first twist).
   - Formulating edge-case test scenarios for offline rehydration and Keychain session restoration.

---

## Corrections during integration

Codex reviewed the React Native app, restored its native projects and helped fix navigation, theming, registration feedback and offline display. One earlier implementation tried to navigate directly to Details from the Favourites tab. Details belongs to the nested Home stack. The revised code selects HomeTab, then its Details route, passing only the team ID.

The documentation also described security options that were absent from the actual Keychain call. The implementation stores the login session with react-native-keychain under a service name. Public team data and favourites use AsyncStorage. The README now describes the storage behavior implemented in the project.

During assignment preparation, API requests were moved out of the details screen and Redux thunks into the feature API modules. The student should review these changes, verify the app on a device and explain the decisions in their own words during the demo.
