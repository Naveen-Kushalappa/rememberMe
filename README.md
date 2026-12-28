# rememberMe
App to remember things you wanted to do

## Run it locally

```bash
pnpm install
pnpm dev
```

Then open http://localhost:3000.

- `pnpm lint` checks the code for common mistakes.
- `pnpm build` makes the production build, the same step Vercel runs on every push.


How to generate migration: 

- `pnpm exec drizzle-kit generate --name=create-users` or `pnpm run db:generate --name=create-users`
- `pnpm run db:migrate`