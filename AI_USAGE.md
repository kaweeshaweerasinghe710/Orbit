# AI usage

This document explains how AI tools were used to build Orbit and what I checked, changed or rejected. It also lists what I decided myself.

## Tools used

| Tool | What it was used for |
| --- | --- |
| **Claude Code** (Anthropic, Claude model) running in VS Code | Planning the build step by step. Writing and refactoring code. Writing unit tests. Finding and fixing bugs. Running TypeScript, ESLint and Jest checks. 

AI did not make any commits. I created every branch, reviewed the changes, and committed and merged them myself through pull requests. 

## How I worked with the AI

1. **I gave it the brief first.** I give the assignment instructions and set the domain  and the twist (infinite scroll). We agreed on a plan of feature steps: foundation, state, navigation, auth, home feed, details, favourites, tests, and then extras.
2. **One feature per branch.** For each step I made a branch. The AI did the work on that branch, and I read and do some changes the diff before committing.
3. **Every change was checked.** After each change, `tsc`, `eslint` and `jest` were run, and I ran the app on the Android emulator and in the web preview. Anything that looked or felt wrong, I do changes.

## What the AI helped with

- **State:** Redux Toolkit slices, RTK Query endpoints (including `infiniteQuery` for the feed), and listener middleware that saves favourites.
- **Auth:** DummyJSON login and register, Zod form validation, and storing tokens in Keychain.
- **Screens:** the Home feed with loading, error-retry and empty states; Details; Favourites; Profile; the landing page; and the sign-in and register screens.
- **Tests:** unit tests for slices, validation schemas, token storage, share text, linking, and the logout dialog.

## Where I corrected or rejected the AI's output

These are cases where the first AI suggestion was not good enough and I changed the direction.

1. **Input validation.** I built the form validation rules myself with Zod and checked that each error shows under the right field:
   - **Login:** username and password are required; username at least 3 characters, password at least 6.
   - **Register:** first and last name 2–40 letters; username 3–20 characters (letters, numbers, dots and underscores only); a valid email; a password of at least 8 characters with a letter and a number; and "Confirm password" must match.
   
2. **Logout confirmation.** The first version used the system `Alert`. I wanted a proper in-app popup, so it became a themed `ConfirmDialog` component with its own tests.
3. **Landing page.** The app first opened straight to the login form. I asked for a landing page before sign-in. Later I removed pieces of the AI-written text I did not want, such as the "Use the demo account" shortcut and a credits line.
4. **URLs not changing on web.** In the web preview, the URL stayed the same between screens, and refreshing an article page lost the back button. This was fixed with a React Navigation `linking` config and initial routes for the tabs, plus tests.

## Bugs found while checking AI-written code

- The web build first failed with "Flow is not supported" from a navigation library. Vite's dependency optimiser had to be told about `.web.*` file extensions.
- An error appeared when a path pattern `''` matched two routes, so the linking config was fixed.
- On the Favourites tab, the browser tab title showed the internal route name `FavouritesTab`.
- The password show/hide button was smaller than the 48dp minimum touch target, so it was enlarged.
- In the web version, the browser drew its own focus outline and autofill background inside the text fields, so these were removed with CSS.

## What I decided myself

- **Project structure:** the feature-based folder layout (`auth`, `news`, `favourites`, `profile`, `landing`), with shared components, theme, store and navigation kept separate.
- **Pages:** which screens the app has and how they connect: Landing, Sign in, Create account, Home feed, Article details, Favourites and Profile.
- **Page designs:** the layout and look of each page: the colours, the header with my name, the landing page, the split sign-in screen, article cards, and the logout popup.
- **Logic:** how the app behaves: the sign-in flow, keeping the session, infinite scroll on the feed, saving favourites per user, the theme choice, and the form validation rules.
