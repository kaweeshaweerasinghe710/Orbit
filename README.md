# 🪐 Orbit

**Space news, one scroll at a time.** Orbit is a React Native discovery app: sign in, browse the latest spaceflight and astronomy articles in an endless feed, open any story for details, and save favourites that survive app restarts — even offline.

Built for **IN3210 Mobile Applications Development — Assignment 2**.

| | |
|---|---|
| **Domain** | Space & Science |
| **Twist** | Infinite scroll — paged loading, "loading more" indicator, pull-to-refresh, no duplicate items |
| **Platform** | React Native CLI 0.88 · TypeScript · Android (tested on Pixel 7 Pro emulator, API 35) |

---


## Features

| Requirement | How Orbit does it |
|---|---|
| **Authentication** | DummyJSON login and (simulated) registration. Forms use react-hook-form + Zod with clear, per-field messages. The user's name and avatar appear in the Home header and on the Profile tab. |
| **Secure token storage** | Access + refresh tokens are stored **only** in the iOS Keychain / Android Keystore via `react-native-keychain`. They are never put in Redux, AsyncStorage or MMKV. Logout clears them. |
| **Session restore** | On launch the stored token is validated with `/auth/me`; an expired token is refreshed once; if offline, the cached profile is used so the app still opens signed-in. |
| **Navigation** | Separate auth flow, bottom tabs (Home, Favourites, Profile), and Home → Details / Favourites → Details stacks. All route params are typed. |
| **Home** | Article cards (image, source, date, title, summary) with loading, error-with-retry, and empty states. |
| **Infinite scroll (twist)** | Pages of 10 load as you scroll, with a "Loading more articles…" footer, pull-to-refresh, a retry button if a page fails, and de-duplication by article ID. |
| **Details** | Receives only the article **ID**, fetches its own data, has a favourite toggle in the header and a "Read full article" button. Shows "not found" for deleted articles. |
| **Favourites** | Toggle from any card or from Details. Saved per user in AsyncStorage, restored after restart, shown in a Favourites tab with a count badge. Favourites also open offline from a saved copy. |
| **UI** | Theme tokens (colours, spacing, typography, radii) in one place, Feather icons everywhere, 48 dp minimum touch targets, one column on phones / two on tablets, accessibility labels. |

---

## Getting started

### Prerequisites

| Tool | Version |
|---|---|
| Node.js | 22.11 or newer |
| JDK | 17–21 |
| Android Studio | with Android SDK, an emulator (or a USB-debugging phone) |
| `ANDROID_HOME` | set to your SDK folder, with `platform-tools` and `emulator` on `PATH` |

Follow the official [React Native environment setup](https://reactnative.dev/docs/set-up-your-environment) (React Native CLI, Android) if any of these are missing.

### Install and run

```sh
git clone https://github.com/kaweeshaweerasinghe710/Orbit.git
cd Orbit
npm install
```

1. Start an Android emulator from Android Studio's **Device Manager** (or connect a phone with USB debugging on) and wait for the home screen.
2. **Terminal 1** — start Metro and leave it running:
   ```sh
   npm start
   ```
3. **Terminal 2** — build and install the app:
   ```sh
   npm run android
   ```
   The first build downloads Gradle, the NDK and build tools and can take 15–25 minutes. Later builds take 1–2 minutes.

### Demo account

DummyJSON provides the test users. Use:

```
Username: emilys
Password: emilyspass
```

> DummyJSON is a mock API: **Register** validates the form and calls `POST /users/add`, but new users are not saved, so sign in with the demo account afterwards.

### Scripts

| Command | What it does |
|---|---|
| `npm start` | Start the Metro bundler |
| `npm run android` | Build, install and launch on Android |
| `npm test` | Run all Jest tests |
| `npm run lint` | Run ESLint |
| `npx tsc --noEmit` | Type-check the project |

### Troubleshooting

| Problem | Fix |
|---|---|
| `SDK location not found` | Set `ANDROID_HOME` and restart the terminal / editor. |
| `"Use port 8082 instead?"` | Answer **No** — Metro is already running on 8081. |
| Red screen "Unable to load script" | Metro isn't running — run `npm start`. |
| Red screen "500" after changing Babel config or packages | `npm start -- --reset-cache` |
| Icons appear as boxes | Rebuild with `npm run android` (fonts are native assets). |

---

## Architecture

### Folder structure (feature-based)

```
src/
├── app/              App root: providers (Redux, safe area, theme)
├── components/       Shared UI: AppText, Button, Icon, TextField, FormField,
│                     Banner, StateView, LoadingView, Screen
├── config/           API base URLs, page size, timeouts
├── navigation/       Root / auth / tab / stack navigators, typed param lists
├── services/api/     RTK Query base APIs (one per server) + error mapping
├── store/            Store setup, typed hooks, listener middleware
├── theme/            Design tokens + ThemeProvider
└── features/
    ├── auth/         api · components · screens · services (Keychain) · store · validation
    ├── news/         api · components · hooks · screens · utils (feed, details)
    ├── favourites/   components · screens · services (AsyncStorage) · store
    └── profile/      screens
```

Each feature owns its API endpoints, state, screens and tests. Shared code lives outside `features/` only when two or more features use it.

### Layers and data flow

```
 Screen (UI only)
   │  reads state / calls hooks
   ▼
 Hooks & selectors ── useArticleFeed, useGetArticleByIdQuery, useAppSelector
   │
   ▼
 Redux store
   ├── RTK Query cache ─── spaceflightApi ──► Spaceflight News API
   │                   └── dummyJsonApi  ──► DummyJSON (auth)
   ├── auth slice      ◄── thunks: login / restoreSession / logout ──► Keychain
   └── favourites slice◄── listener middleware ──► AsyncStorage
```

- **UI** components never call `fetch`, the Keychain or AsyncStorage directly.
- **API calls** live in RTK Query endpoints, injected per feature into a shared base API.
- **Side effects** that react to actions (saving favourites) live in listener middleware, so reducers stay pure.

### APIs

| API | Used for |
|---|---|
| [Spaceflight News API v4](https://api.spaceflightnewsapi.net/v4/docs/) | Article feed (`/articles/?limit&offset&ordering`) and details (`/articles/{id}/`). Free, no API key, and supports offset pagination, which the infinite-scroll twist needs. |
| [DummyJSON](https://dummyjson.com/docs/auth) | Login, token refresh, current user, simulated registration. |

---

## State management

Orbit uses **Redux Toolkit**, with three tools for three kinds of async work:

| Tool | Used for | Why |
|---|---|---|
| **RTK Query** | All server data (feed, details, auth endpoints) | Loading/error state, caching, refetching and request de-duplication come built in. Its `infiniteQuery` stores every page in one cache entry, which is exactly what the infinite-scroll twist needs. |
| **Thunks** (`createAsyncThunk`) | Login, session restore, logout | These steps combine an API call with the Keychain. A thunk keeps that sequence in one testable place. |
| **Listener middleware** | Persisting favourites | Loads favourites after sign-in, clears them on logout, and saves (debounced) whenever they change — without putting storage code in reducers or screens. |

---

## How the infinite scroll works

1. `getArticles` is an RTK Query **`infiniteQuery`**. Page 1 starts at offset 0; `getNextPageParam` adds the page size (10) while the API returns a `next` link, and stops when it returns `null`.
2. `FlatList`'s `onEndReached` calls `loadMore`, which only requests a page when **nothing is already loading** and the last page didn't fail. This prevents duplicate requests when the event fires several times.
3. **No duplicate items:** with offset paging on a live feed, a newly published article shifts every item down by one, so the last item of page *N* can reappear on page *N+1*. `flattenUniqueArticles` merges all pages and keeps only the first occurrence of each ID.
4. **Pull-to-refresh** calls `refetch({ refetchCachedPages: false })`, which reloads only page 1 instead of every page already scrolled through.
5. The footer shows **"Loading more articles…"**, a **Try again** button if a page failed, or **"You're all caught up"** at the end.

The logic lives in [`useArticleFeed`](src/features/news/hooks/useArticleFeed.ts); the screen only renders state.

---

## Key decisions

1. **RTK Query instead of hand-written thunks for server data.** Writing loading, error, caching and pagination by hand for every request would be repetitive and easy to get wrong. RTK Query gives these for free, and its built-in `infiniteQuery` handles paging, so my own code only has to decide the next offset and remove duplicates. I still use thunks for login and logout because those steps also write to the Keychain, which is not a server request.

2. **Tokens only in the Keychain, never in Redux.** The brief says tokens must be stored securely. If I also kept the token in Redux it would sit in memory and could appear in debugging tools, so Redux only holds the public profile (name, email, avatar). The `/auth/me` request receives the token directly from the Keychain.

3. **Feature-based folders.** Each feature (`auth`, `news`, `favourites`, `profile`) has its own `api`, `store`, `screens` and tests. When I work on favourites, everything I need is in one folder, and features talk to each other only through exported actions and selectors. Shared building blocks (buttons, text fields, theme) live in `components/` and `theme/`.

4. **Favourites store a snapshot, per user.** A favourite saves the card fields (title, image, source, summary, URL) rather than just an ID. That lets the Favourites tab render instantly without network calls, and lets Details show a saved copy when offline. Favourites are stored under a per-user key, so two accounts on one device don't share a list.

5. **De-duplicating the feed by ID.** I chose offset pagination because the API supports it simply, but I found that new articles shift the offsets while scrolling. Instead of switching to a more complex cursor approach, I remove duplicates when merging pages, which also guarantees unique `FlatList` keys.

---

## Testing

```sh



