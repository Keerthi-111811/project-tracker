# Project Tracker

A multi-view project management UI built with React + TypeScript + Tailwind CSS.

## State Management: Zustand

Zustand was chosen over React Context + useReducer for the following reasons:

- **No boilerplate**: No providers, no reducers, no action types. State is defined in a single `create()` call.
- **Selector-based subscriptions**: Components only re-render when the specific slice they subscribe to changes — critical for performance with 500+ tasks.
- **Outside-React access**: The store can be read/written outside of React components (e.g., in utility functions), which simplifies URL sync logic.
- **Minimal bundle size**: ~1KB gzipped vs the overhead of a full Context + useReducer setup with memoization.

## Features

- **Kanban Board** — drag cards between columns with custom drag-and-drop (no libraries)
- **List View** — sortable table with virtual scrolling (500+ tasks, no libraries)
- **Timeline / Gantt** — horizontal bar chart for the current month
- **Filters** — multi-select status, priority, assignee + date range, synced to URL
- **Live Collaboration** — simulated presence indicators with animated avatars
- **Empty States** — styled empty states for all views and filter results

## Tech Stack

- React 19 + TypeScript
- Vite
- Tailwind CSS v4
- Zustand

## Running Locally

```bash
npm install
npm run dev
```

## Performance Notes

- Virtual scrolling renders only visible rows + 5 buffer rows above/below
- Zustand selectors prevent unnecessary re-renders
- No external drag-and-drop or virtual scrolling libraries
- No UI component libraries (all components are custom-built)
