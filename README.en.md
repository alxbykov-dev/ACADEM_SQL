[![CI](https://github.com/alxbykov-dev/ACADEM_SQL/actions/workflows/verify.yml/badge.svg)](https://github.com/alxbykov-dev/ACADEM_SQL/actions/workflows/verify.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

# ACADEM_SQL — interactive SQL tutorial

**Language:** [Русский](README.md) · English

**Repository:** https://github.com/alxbykov-dev/ACADEM_SQL · GitHub: [@alxbykov-dev](https://github.com/alxbykov-dev)
**🌐 Live version:** https://alxbykov-dev.github.io/ACADEM_SQL/

An interactive SQL tutorial **from scratch to junior data analyst**, with interview preparation.
A portfolio project: the tutorial runs entirely in the browser — SQLite is powered by
[sql.js](https://github.com/sql-js/sql.js) (WebAssembly); no server or DBMS installation is needed.

> Current version: **v26.40** (format vYY.NN; the number is shown in the site header and grows with every change).

## What it looks like

A lesson with a running example: query, result table and chart.

![JOIN lesson: query, result table and chart](screenshots/lesson-join.png)

Sandbox: free-form queries against the "Academy" training database, with grouping and revenue by segment.

![Sandbox: JOIN + GROUP BY query, revenue by customer segment](screenshots/sandbox.png)

Game hub: five SQL practice modes with XP, stars and leaderboards.

![ACADEM_SQL game hub](screenshots/game.png)

## What's inside

| Section | Contents |
|---|---|
| **20 lessons** | from `SELECT` and joins to window functions, recursive CTEs, JSON/ARRAY, query plans and a final project |
| **105 examples** | each runs with one click; result — a table + a chart |
| **30 checked tasks** | automatic result verification, hints, reference solutions; `l1` has 7 sequential steps, `l19project` has 4 final-project steps |
| **85 quiz questions** | 76 in lessons + 9 in materials, with explanations; progress is saved in the browser |
| **Sandbox** | free-form queries against the "Academy" (7 tables) and "Stroyka" (3 tables) databases |
| **Game hub** (`#/game`) | an SQL expedition with XP and stars, a timed battle with combos and leaderboards, bug hunting, daily challenges and sandbox missions |
| **Cheat sheet & interview** | SELECT execution order, templates, dialect comparison; 21 interview questions with answers and a preparation checklist |
| **RU/EN interface** | language switcher in the header: choosing EN translates the UI, all lesson texts, examples, tasks, quizzes, materials and the game hub (SQL code and data values stay as in the DB); the choice is remembered |
| **9 reference sections** | `cheat`, `interview`, `resources`, `portfolio`, `program`, `analyst`, `sysanalyst`, `coursemap`, `sqlproject` |

The training databases are generated deterministically in code (`assets/db.js`) — identical data
for every user, with no external files or network requests for data.

## Stack

- **Frontend:** plain HTML / CSS / JavaScript, no frameworks and no build step
- **In-browser DB:** SQLite via sql.js (WASM), vendored in `vendor/`
- **Local server:** Python 3 (`serve.py`, standard library only)
- **Verification:** a Node.js verifier script + GitHub Actions (CI on every push/PR)
- **Public version:** GitHub Pages — https://alxbykov-dev.github.io/ACADEM_SQL/ (automatic deployment from the `main` branch on every push, the `pages.yml` workflow); run locally with `python3 serve.py 8080`

## Quick start

```bash
python3 serve.py 8080
# open http://localhost:8080
```

A server is needed instead of just opening `index.html`: in Chrome, loading via `file://`
will not load the WASM engine (it may work in Firefox). `serve.py` serves the correct
`application/wasm` MIME type and disables caching.

## Verifying tasks (for developers)

All examples, reference solutions, data invariants and lesson structure are checked automatically — **188/188**:

```bash
npm ci
node tools/verify-tasks.cjs
```

The same check runs in CI (`.github/workflows/verify.yml`) on every push and pull request.

## Repository structure

```
├── index.html            # entry point (SPA with hash routing)
├── serve.py              # local server with .wasm MIME support
├── assets/
│   ├── app.js            # router, lesson rendering, sandbox, game, progress
│   ├── db.js             # schema and generation of the "Academy"/"Stroyka" training DBs
│   ├── lessons-a..d.js   # lessons and tasks
│   ├── resources.js      # materials: cheat sheet, interview, portfolio, etc.
│   └── style.css
├── vendor/               # sql.js (sql-wasm.js + sql-wasm.wasm), MIT license
├── tools/
│   └── verify-tasks.cjs  # verifier: 105 examples + 30 reference solutions + 53 checks = 188
├── docs/                 # job-market research, 7-day study plan
├── backups/              # local backup script (archives are not stored in Git)
├── screenshots/          # UI screenshots for this README
└── .github/workflows/    # CI verification (verify.yml) and GitHub Pages deployment (pages.yml)
```

## Documentation

- [Data-analyst job market research (in Russian)](docs/вакансии-аналитик-данных.md) — vacancies (hh.ru, banks, fintech, construction, CIS) and the evidence base.
- [7-day study plan (in Russian)](docs/план-7-дней.md) — an intensive one-week learning plan.
- [`backups/README.md`](backups/README.md) — how backups are organized.

## About the materials

Lesson texts are original notes written from course-program topics; course materials were not copied verbatim. The `sqlproject` section separately documents the differences between SQLite and PostgreSQL.

## Author

- GitHub: [@alxbykov-dev](https://github.com/alxbykov-dev)
- Website: [alxbykov.ru](https://alxbykov.ru)
- Website: [alxbykov.com](http://alxbykov.com)

## License

MIT — see [`LICENSE`](LICENSE). Files in `vendor/` are the sql.js library (also MIT).
