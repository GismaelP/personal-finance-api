<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
<!-- BEGIN:frontend-engineering-guidelines -->
## Technology Stack

- Next.js with App Router
- React
- TypeScript
- Existing project styling solution

## Architecture

Use a feature-based frontend architecture.

### Directory Responsibilities

**src/app/**
- Next.js routes and layouts.
- Route-level loading and error states.
- Page components should primarily compose features.
- Avoid implementing entire application interfaces inside page files.

**src/components/ui/**
- Generic reusable UI components.
- Components must not depend on business-specific features.

**src/components/layout/**
- Shared application layout components such as navigation, headers, and sidebars.

**src/features/**
- Organize business functionality by feature.
- Each feature may contain its own components, hooks, types, and utilities.
- Avoid unnecessary dependencies between unrelated features.

**src/lib/**
- Shared infrastructure code and API clients.

**src/hooks/**
- Hooks reusable across multiple features.

**src/types/**
- Shared TypeScript types.

**src/utils/**
- Shared pure utility functions.

## Component Design Rules

1. Each component should have one clear responsibility.
2. Separate substantial or independently reusable components into their own files.
3. Prefer composition over large, monolithic components.
4. Avoid duplicated UI and business logic.
5. Keep business-specific components inside their feature directory.
6. Do not extract trivial JSX into separate components without a clear benefit.
7. Use meaningful component and file names.
8. Define explicit TypeScript props and data types.
9. Avoid using `any` without a documented reason.

## Next.js Conventions

1. Use App Router conventions.
2. Prefer Server Components by default.
3. Add `"use client"` only when browser-side interactivity or client hooks require it.
4. Keep client component boundaries as small as practical.
5. Use Next.js `Link` for internal navigation.
6. Use Next.js `Image` when appropriate for optimized application images.
7. Use `layout.tsx` for shared route layouts.
8. Use `loading.tsx` and `error.tsx` where route-level loading and error handling are needed.
9. Follow Next.js data-fetching and caching conventions appropriate to the installed version.
10. Never expose backend secrets or private credentials to client components.

## API Integration

- Keep API communication separate from presentation components when practical.
- Use typed request and response contracts.
- Handle loading, error, and empty states.
- Keep financial calculations and authoritative business rules in the backend.
- Respect server/client boundaries when calling FastAPI.

## Styling

- Follow the styling system already installed in the project.
- Reuse existing UI components and design tokens.
- Avoid adding new component libraries without approval.
- Maintain responsive layouts.
- Use semantic HTML and accessible interaction patterns.

## Implementation Workflow

Before making changes:
1. Inspect the existing project.
2. Identify relevant routes, components, and dependencies.
3. Propose a file organization consistent with these guidelines.
4. Avoid unnecessary restructuring.

During implementation:
1. Implement small, coherent changes.
2. Extract components based on responsibility.
3. Preserve existing functionality.
4. Avoid unrelated modifications.

After implementation:
1. Run available lint and TypeScript checks.
2. Run relevant tests.
3. Report what was verified.
4. Explain any unresolved issues.

## Architectural Principle

Favor simple, maintainable, feature-oriented code over both monolithic components and unnecessary abstractions.

Do not sacrifice maintainability merely to complete a feature in fewer files.
<!-- END:frontend-engineering-guidelines -->