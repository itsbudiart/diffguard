# DiffGuard

DiffGuard is a local-first diff checker built with Next.js.
It helps compare text and structured content (JSON, YAML, XML) in a clean side-by-side interface.

## Requirements

- Node.js 22+
- npm 10+

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Build for production

```bash
npm run build
npm run start
```

## Docker

Build image:

```bash
docker build -t diffguard:latest .
```

Run container:

```bash
docker run --rm -p 3000:3000 diffguard:latest
```

Open `http://localhost:3000`.

## Scripts

- `npm run dev` - run development server
- `npm run build` - create production build
- `npm run start` - start production server
- `npm run lint` - run ESLint
