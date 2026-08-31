# Tracker — Task Management Dashboard

A Kanban-style task management dashboard built with React. Drag tasks between
columns, track progress with a live doughnut chart, and manage tasks against
a mock REST API.

## Features

- **Drag-and-drop Kanban board** — move tasks between To do / In progress / Done
  columns (`@hello-pangea/dnd`)
- **Progress chart** — a live doughnut chart (Chart.js) showing completion
  percentage for the active board
- **REST API integration** — tasks are fetched, created, updated, and deleted
  through a REST API (`json-server`), with **optimistic UI updates** so the
  interface feels instant even while requests are in flight
- **Context API** — global theme (light/dark) and active-board state, no prop
  drilling
- **Reusable UI components** — `Button`, `Modal`, `Dropdown`, `FormInput` used
  consistently across the app
- **Multiple boards** — switch between boards from the sidebar
- **Light & dark mode**

## Tech stack

| Layer          | Tools                                      |
|----------------|---------------------------------------------|
| UI             | React 19, Vite                              |
| Drag and drop  | @hello-pangea/dnd                           |
| Charts         | Chart.js, react-chartjs-2                   |
| HTTP client    | Axios                                       |
| Mock REST API  | json-server                                 |
| State          | React Context API                           |
| Linting        | oxlint                                      |

## Getting started

Clone the repo and install dependencies:

```bash
git clone https://github.com/vaibhav-cmyk/Task-Management-Dashboard.git
cd task-dashboard
npm install
```

This app needs **two things running at once**: the mock API and the Vite dev
server. Open two terminals:

**Terminal 1 — start the mock REST API** (serves `db.json` on port 4000):

```bash
npm run server
```

**Terminal 2 — start the frontend** (usually on port 5173):

```bash
npm run dev
```

Then open the URL Vite prints (typically `http://localhost:5173`).

> If you see a banner saying the app couldn't reach the API, it means
> `npm run server` isn't running — start it in a separate terminal.

## Project structure

```
src/
  api/            REST API calls (axios)
  context/        ThemeContext, BoardContext (Context API)
  components/     Board, Column, TaskCard, Sidebar, ProgressChart,
                  Modal, Dropdown, FormInput, Button, NewTaskModal
  App.jsx
  main.jsx
  index.css       design tokens + global styles
db.json           mock data served by json-server
```

## Customizing the data

Edit `db.json` to change the seed boards/tasks. `json-server` watches the
file, so changes are picked up automatically while it's running.

## Scripts

| Command           | Description                          |
|--------------------|--------------------------------------|
| `npm run dev`      | Start the Vite dev server            |
| `npm run server`   | Start the mock REST API (port 4000)  |
| `npm run build`    | Production build                     |
| `npm run preview`  | Preview the production build         |
| `npm run lint`     | Lint the project with oxlint         |

## Notes for deployment

`json-server` is meant for local development/demo purposes only. For a real
deployment, swap `src/api/taskApi.js` to point at a real backend (Express,
Firebase, Supabase, etc.) — the rest of the app doesn't need to change since
all data access goes through that one file.
