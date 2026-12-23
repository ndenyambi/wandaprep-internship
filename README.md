# Wandaprep Internship — Next.js Signup Flow

A small Next.js exercise built during my internship at [Wandaprep](https://wandaprep.com), focused on form handling, validation, and server actions in the Next.js App Router. It implements a signup flow with client-side + server-side validation using Zod and React Hook Form.

## What it does

- Renders a signup screen (`/signup`) collecting name, email, and password
- Validates input with a shared Zod schema (`signupSchema`) reused on both the form and the server action
- Submits through a Next.js Server Action (`"use server"`) that checks for a duplicate email and stores the new user
- Redirects to `/account` on success

The "database" here is intentionally a simple in-memory array (`src/database/store.ts`) — this was scoped as a learning exercise on the signup flow itself, not a persistence layer.

## Tech stack

- **Next.js 15** (App Router, Turbopack) + **React 19**
- **React Hook Form** + **@hookform/resolvers** for form state and validation wiring
- **Zod 4** for schema validation, shared between client and server
- **Tailwind CSS 4** for styling
- **TypeScript** throughout

## Architecture

```mermaid
flowchart LR
    A[SignupScreen<br/>src/screens/signup.tsx] -->|react-hook-form + zod| B[Form Submit]
    B --> C[signup Server Action<br/>src/actions/signup.ts]
    C --> D[addUser<br/>src/database/helpers.ts]
    D --> E[(In-memory store<br/>src/database/store.ts)]
    C -->|redirect| F[/account]
```

## Project structure

```
src/
├── app/
│   ├── page.tsx           # Home
│   └── signup/page.tsx    # Signup route
├── screens/signup.tsx      # Signup screen/UI
├── components/             # Reusable inputs & buttons
├── actions/signup.ts        # Server action: validate + persist + redirect
├── database/                # In-memory store + helpers
└── utils/schema/signup.ts   # Shared Zod schema
```

## Local setup

```bash
npm install
npm run dev
```

Visit `http://localhost:3000/signup`.

No environment variables are required — there's no external database or API in this exercise.

## Deployment

This is a self-contained Next.js app with no external dependencies, so it deploys cleanly to Vercel or Netlify as-is with zero configuration. Since the "database" is an in-memory array, any deployed instance would reset its data on each serverless cold start — fine for demoing the form flow, not meant for real persistence.

---

Developed by [Nfor Nde Nyambi](https://nde.ndetek.com)
