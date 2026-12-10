# Frontend

Next.js 16 (React 19 + TypeScript, App Router) frontend for the personal finance app.

## Setup

```bash
cp .env.example .env.local
npm install
npm run dev
```

Open <http://localhost:3000>, select **Sign in to demo**, and add an entry from the
dashboard or the Expenses view.

## Scripts

| Command                | Description                     |
| ---------------------- | ------------------------------- |
| `npm run dev`          | Start the development server    |
| `npm run build`        | Create a production build       |
| `npm run start`        | Serve the production build      |
| `npm run lint`         | Run ESLint                      |
| `npm run typecheck`    | Run TypeScript without emitting |
| `npm test`             | Run Vitest once                 |
| `npm run test:watch`   | Run Vitest in watch mode        |
| `npm run format`       | Format files with Prettier      |
| `npm run format:check` | Check formatting                |

## Layout

```text
src/
├── app/                   # App Router pages, layout, and global styles
├── components/            # Shared layout and UI components
├── features/              # Auth, dashboard, expenses, and workspace composition
├── lib/api.ts             # API base URL and expense and health requests
└── test/setup.ts          # Testing Library / jest-dom setup
```

## Environment

| Variable              | Default                 | Description                    |
| --------------------- | ----------------------- | ------------------------------ |
| `NEXT_PUBLIC_API_URL` | `http://localhost:8000` | Base URL of the FastAPI server |

`NEXT_PUBLIC_*` variables are inlined at build time. Set the value before running
`npm run build` (and rebuild the Docker image if you change it).

## Docker

```bash
docker build -t personal-finance-frontend .
docker run --rm -p 3000:3000 personal-finance-frontend
```

## Tailwind class order

Write base utilities in this order.

1. **Position and layout** · `relative`, `flex`, `grid`, alignment and gaps.
2. **Dimensions** · `w-full`, `max-w-7xl`, `min-h-screen`.
3. **Spacing** · margin, then padding. Use `mx-auto`, `px-5`, `py-4`.
4. **Surface** · rounding, borders, backgrounds, and shadows.
5. **Typography** · alignment, font size, weight, tracking, and text color.
6. **Variants** · interaction states such as `hover:` and `focus-visible:`, then
   responsive overrides in breakpoint order.

```tsx
<button className="flex items-center gap-2 w-full mt-4 px-4 py-2 rounded-lg bg-indigo-700 text-sm font-semibold text-white hover:bg-indigo-800 sm:w-auto">
  Add expense
</button>
```

Use the shared shadcn primitives for repeated controls and keep feature-specific
layout classes beside the feature.

## UI components

The shadcn CLI copies editable components into `src/components/ui/`. Add components
from this directory with `npx shadcn add <component>`. The purple theme lives in
`src/app/globals.css`. Import individual icons from `lucide-react`.
