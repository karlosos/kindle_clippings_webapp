![vscode-portfolio banner](./docs/dashboard_small.png)

<div align="center">

[![Built with Vite+](https://img.shields.io/badge/built%20with-Vite%2B-646cff.svg)](https://viteplus.dev/)
[![style: styled-components](https://img.shields.io/badge/style-%F0%9F%92%85%20styled--components-orange.svg?colorB=daa357&colorA=db748e)](https://github.com/styled-components/styled-components)
[![Build and Deploy](https://github.com/karlosos/kindle_clippings_webapp/actions/workflows/main.yml/badge.svg)](https://github.com/karlosos/kindle_clippings_webapp/actions/workflows/main.yml)
[![codecov](https://codecov.io/gh/karlosos/kindle_clippings_webapp/branch/main/graph/badge.svg?token=ZjCaLcN8Pt)](https://codecov.io/gh/karlosos/kindle_clippings_webapp)

</div>

---

<h4 align="center"><img src="./docs/logo_books.png" width="18px" />Kindle Clippings Manager</h4>

<p align="center">
  <a href="#about">About</a> •
  <a href="#what-i-have-learned">What I Have Learned</a> •
  <a href="#development">Development</a> •
  <a href="#deployment">Deployment</a>
</p>

<p align="center">
<table>
<tbody>
<td align="center">
<img width="2000" height="0"><br>
Website: <b><a href="https://karlosos.github.io/kindle_clippings_webapp/#/demo">karlosos.github.io/kindle_clippings_webapp 🌐</a></b><br>
<img width="2000" height="0">
</td>
</tbody>
</table>
</p>

## About

Import Kindle Clippings and show them in accessible way. The app divides clippings into books and gives an option to delete and like highlights.

All functions:

- import clippings
- browse clippings
- create backup and load from backup (saved to json file)
- export all clippings from book to txt file
- save application state in `localStorage` (app state is persistent)

## What I Have Learned

This project was more goal oriented rather than education oriented. I wanted to have a simple application for managing my kindle clippings.

## Development

You will need Node 24 (24.11 or newer). I suggest using `nvm` for managing your node versions: run `nvm use` in this folder.

1. Install dependencies with `npm install`.
1. Run the application with `npm start`.
1. Access application under `localhost:3000`.

The project uses [Vite+](https://viteplus.dev/) for development, building, testing, linting and formatting. Everything is configured in `vite.config.ts`.

| Command                 | What it does                              |
| ----------------------- | ----------------------------------------- |
| `npm run check`         | Check formatting, lint and types          |
| `npx vp check --fix`    | Fix formatting and lint problems          |
| `npm test`              | Run all tests                             |
| `npm run test:coverage` | Run all tests with a code coverage report |
| `npm run build`         | Build to `dist`                           |
| `npm run preview`       | Serve the built application               |

Staged files are checked before every commit.

## Deployment

The version in the About dialog comes from git when the app is built: the tag of the current commit (`v0.1.0`), or the last tag and the commit id (`v0.1.0-b4731cc`). To release a version, push the tag together with the commit, so the deployed build can see it.

Application is automatically deployed to GithubPages using `.github/workflows/main.yml` workflow.
