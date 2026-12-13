# Bracketly

Tamper-evident result reporting and scoring for grassroots esports tournaments in Nepal.
Final Year Project (6CS007) by Biplov Maharjan, Herald College Kathmandu.

## What each folder does

```
project/
├── apps/
│   ├── api/                    BACKEND (NestJS) – the server and business logic
│   │   ├── prisma/             database design
│   │   │   ├── schema.prisma   all tables (users, teams, tournaments, matches, ledger…)
│   │   │   └── migrations/     history of database changes (created by Prisma)
│   │   ├── src/
│   │   │   ├── main.ts         starts the server on port 4000
│   │   │   ├── app.module.ts   plugs every part of the backend together
│   │   │   ├── database/       connection to PostgreSQL (Prisma)
│   │   │   └── modules/        one folder per feature (health, later auth, teams…)
│   │   ├── test/               automated tests
│   │   └── .env                backend settings (database address, secrets) – not committed
│   │
│   └── web/                    FRONTEND (Next.js + React + Tailwind) – the website
│       ├── src/app/            pages: page.tsx = home page, layout.tsx = shared layout
│       └── .env.local          frontend settings (API address) – not committed
│
├── docker/
│   └── docker-compose.yml      runs PostgreSQL and Redis on your PC
│
├── package.json                project commands (see below)
└── .gitignore                  files git should never commit
```

## Commands

| Command              | What it does                                  |
| -------------------- | --------------------------------------------- |
| `npm install`        | download all libraries (first time)           |
| `npm run db:up`      | start the database and Redis (Docker)         |
| `npm run db:down`    | stop them                                     |
| `npm run db:migrate` | apply database changes from `schema.prisma`   |
| `npm run dev:api`    | run the backend → http://localhost:4000/api/health |
| `npm run dev:web`    | run the website → http://localhost:3000       |
| `npm test`           | run the tests                                 |
