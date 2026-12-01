# KeepMePosted — CPRG 303B · Group 9 (Nueve)

A study planner built with Expo Router and TypeScript.

## Run it

```
npm install
npx expo start
```

Scan the QR code with Expo Go. On Sign In, tap **Continue (test only)**.

## What is done: Navigation & Main Screens

- Project setup: `package.json`, `app.json`, `tsconfig.json`, `.gitignore`
- `src/app/_layout.tsx`: providers, loading spinner, `Stack.Protected` (signed in / signed out)
- `src/app/(tabs)/_layout.tsx`: the four tabs
- `src/app/(tabs)/index.tsx` (Home), `tasks.tsx`, `upcoming.tsx`
- `src/theme.ts` (light and dark colours from Part B), `src/dates.ts`
- `src/components/`: `TaskRow`, `CourseTag`, `Chips`, `AddButton`

## Temporary files: replace them with your part

| File | Replace with | Owner |
| --- | --- | --- |
| `src/app/sign-in.tsx`, `sign-up.tsx` | the real screens | Accounts & Task Data |
| `src/context/AuthContext.tsx` | Supabase session | Accounts & Task Data |
| `src/context/TaskContext.tsx` | the tasks table (keep the function names) | Accounts & Task Data |
| `src/app/task-form.tsx`, `src/app/task/[id].tsx` | the real screens | Task Form & Camera |
| `src/app/(tabs)/settings.tsx` | the real screen | Database & Settings |
| `src/context/ThemeContext.tsx` | `useStoredState` (keep theme, colours, setTheme) | Database & Settings |
| `src/components/Placeholder.tsx`, `TestButton.tsx` | delete when no screen uses them | whoever is last |

To see the main screens with tasks in them before Task Form exists, set `USE_TEST_TASKS = true` in `TaskContext.tsx`. Set it back to `false` before you push.

## Team rules

- Never commit `.env`. Commit `.env.example` (names only, no values).
- Only the Supabase **publishable** key goes in the app, never the secret key.
- Don't commit `node_modules`.
- Colours come from `useTheme()`. Don't type a hex code in a screen, or dark mode breaks.
- Keep the names in `useTasks()`, `useAuth()` and `useTheme()` the same, so other screens keep working.
