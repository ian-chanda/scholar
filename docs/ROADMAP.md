# Scholar — Roadmap & Team Guide

## 1) Product Direction
- **Scholar** is a university application app (university-first).
- Primary discovery is by **university**. Programs are nested under each university, but search should also match program names.
- **Home is a dashboard**: upcoming deadlines + application status across universities (not just a directory).

## 2) MVP Scope
### In scope (MVP)
- Auth: welcome, sign in, sign up, forgot password.
- Browse/search universities and view university details.
- View programs offered by a university and program details.
- Apply to a program (multi-step form) and track application status.
- Profile management and document uploads (basic).

### Later (v2)
- Saved universities/programs, notifications center, in-app support/chat, payments/fees, admin/reviewer panel, recommendations.

## 3) Page Map
### Auth (logged out)
- `welcome` — value prop + Sign in / Create account
- `sign-in`
- `sign-up`
- `forgot-password`

### Main tabs (logged in)
- `home` — deadline cards + application status summary per university; quick link to explore universities
- `universities` — search/browse universities (card: image, name, short description)
- `applications` — list of my applications + statuses
- `profile` — personal info, documents entry, settings, logout

### Detail / flow screens (stack)
- `university/[id]` — university home: hero image, name, description, key facts, CTAs
  - Sections: **Overview** | **Programs** | **Campus/Photos** | **Admissions**
- `university/[id]/program/[programId]` — program details, requirements, “Apply”
- `application/new` — multi-step apply flow (from a program; requires `universityId` + `programId`)
- `application/[id]` — status timeline, checklist, submitted info/docs
- `documents` — upload/view required documents
- `edit-profile`
- `notifications`

### University detail: “important info” (MVP fields)
- Key facts: location, tuition range, intakes, language, accreditation
- Admissions: deadlines, requirements, application fee, contact/website
- Programs: degree, duration, intake, deadline
- Campus: photo gallery, facilities/housing (short)

## 4) Navigation / Route Tree (Expo Router)
```text
src/app/
  _layout.tsx                         # root: auth gate -> (auth) or (app)
  (auth)/
    _layout.tsx                       # auth stack
    welcome.tsx
    sign-in.tsx
    sign-up.tsx
    forgot-password.tsx
  (app)/
    _layout.tsx                       # app stack
    (tabs)/
      _layout.tsx                     # bottom tabs
      home.tsx
      universities.tsx
      applications.tsx
      profile.tsx
    university/
      [id].tsx
      [id]/
        program/
          [programId].tsx
    application/
      new.tsx
      [id].tsx
    documents.tsx
    edit-profile.tsx
    notifications.tsx
```

### Key user flows
- **First open:** `welcome` -> `sign-up/sign-in` -> `home`
- **Discover & apply:** `universities` -> `university/[id]` -> `program/[programId]` -> `application/new` -> `application/[id]`
- **Track progress:** `home` or `applications` -> `application/[id]` (status + checklist)
- **Manage profile/docs:** `profile` -> `edit-profile` / `documents`

## 5) Milestones
- **M0 — Foundation (Hermes):** nav skeleton + auth gate, folder structure, shared UI primitives, theme/constants, mock data + TypeScript types.
- **M1 — Read-only UI:** each owned screen renders with mock data (no backend). Focus on layout, components, loading/empty states.
- **M2 — API contract:** freeze `docs/api.md` (endpoints, request/response, errors, auth). Frontend types match the contract.
- **M3 — Integration:** replace mocks with real API per slice; handle loading, empty, error, and success states.
- **M4 — Polish & QA:** form validation, edge cases, basic tests/lint/typecheck clean, bug bash.

## 6) Team & Job Assignment
> Rule: one screen/flow = one owner. No drive-by rewrites. Use PRs and ask before changing shared code.

| Owner | Focus | Responsibilities |
|---|---|---|
| **Hermes** (lead / backend) | Navigation, backend, reviews | Build nav skeleton & auth gate; define API contract (`docs/api.md`); implement backend; review PRs for structure/consistency; unblock team. |
| **Ndanji** | Universities (discovery) | `universities` list/search UI; `university/[id]` detail page (Overview/Programs/Campus/Admissions sections); university card component; read-only data display from mock/types. |
| **Ken** | Applications (tracking & flow) | `applications` list; `application/[id]` status timeline/checklist; `application/new` multi-step form UI; handle form state, validation, edge cases. |
| **Emmanuel** | Profile & documents | `profile` screen; `edit-profile` form; `documents` upload/view UI; settings/logout UI; form validation and user-friendly errors. |

### Shared responsibilities (everyone)
- Keep code readable and consistent with existing project patterns.
- Use TypeScript types (no `any` unless justified).
- Test your screens manually on device/simulator and include test steps in PR.
- Update docs when you make a decision that affects others.

## 7) Working Rules (Beginner-Safe)
- **Branch/PR workflow:** work on a branch, open a PR, get review before merge. Keep PRs small (one feature/screen).
- **Ownership:** only the owner edits their slice. For shared files (`_layout.tsx`, shared components, types), coordinate first.
- **Do not break the structure:** follow the route tree above; ask before adding/renaming routes.
- **State & data:** start with mock data in a shared `src/data/` (or `src/mocks/`) and typed models in `src/types/`.
- **UI consistency:** reuse shared components (`components/`) and theme/constants; avoid one-off styles when a shared pattern exists.
- **Commits:** clear messages (e.g., `feat: add universities list screen`).

### AI usage policy (important)
AI is a learning tool, not a replacement for understanding.
- **Good uses:** boilerplate, styling help, explaining errors, regex/small utilities, docs lookup, refactoring suggestions.
- **Not allowed:** pasting a whole feature you don't understand, or letting AI decide the app structure.
- **Required when using AI:**
  1. You can explain every line you submit.
  2. You tested it manually and can describe the test steps.
  3. PR notes mention where AI helped (briefly).
  4. Code follows project conventions (no unnecessary comments/noise).

## 8) Definition of Done (per screen/PR)
- [ ] Matches the agreed route/screen purpose.
- [ ] Works on iOS/Android (or Expo Go) without crashes.
- [ ] Handles loading, empty, and error states (when applicable).
- [ ] Uses typed props/data (no unexplained `any`).
- [ ] No secrets/keys committed.
- [ ] PR includes: screenshot/video, what changed, how tested, notes on AI help (if any).

## 9) Docs & Resources (source of truth)
Keep project docs in `docs/`:
- `docs/ROADMAP.md` — this file (scope, routes, ownership)
- `docs/api.md` — API contract (Hermes owns, team reviews)
- `docs/decisions.md` — short notes on important choices

Official references:
- Expo Router (navigation/file-based routing): https://docs.expo.dev/router/introduction/
- Expo docs (SDK/APIs): https://docs.expo.dev/
- React Native components/APIs: https://reactnative.dev/docs/components-and-apis
- React fundamentals (state/hooks): https://react.dev/learn
- TypeScript handbook: https://www.typescriptlang.org/docs/
- Git basics: https://git-scm.com/docs/gittutorial

## 10) Suggested Next Actions
1. **Hermes:** scaffold the route tree + tab layout + auth gate; add shared types/mock data.
2. **Team:** read this roadmap + Expo Router intro before coding.
3. **Kickoff:** agree on mock data shape (University, Program, Application, User/Document).
4. **Weekly check-in:** demo progress, unblock issues, review next slice.
