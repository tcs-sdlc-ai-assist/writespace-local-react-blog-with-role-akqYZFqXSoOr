# WriteSpace

A fully client-side, role-based blog platform built with Vite, React 18, and Tailwind CSS. All data persisted in localStorage — no backend required.

## Tech Stack

- React 18 (JSX)
- Vite
- Tailwind CSS
- React Router v6
- localStorage for persistence
- Vercel for deployment

## Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

### Build

```bash
npm run build
```

### Preview

```bash
npm run preview
```

## Deployment

Deploy to Vercel as a static SPA. The `vercel.json` includes SPA rewrites so all routes resolve to `index.html`.

## Default Admin Credentials

- **Username:** admin
- **Password:** adminpass

## Project Structure

```
src/
├── components/
│   ├── Avatar.jsx          # User avatar component
│   └── StatCard.jsx        # Dashboard statistics card
├── utils/
│   └── storage.js          # localStorage persistence helpers
└── index.css               # Global styles and Tailwind directives
```

## License

This project is private and proprietary.
