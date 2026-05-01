# Cloudflare Workers Chat Demo

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/dvdjunior1/portal-da-comunidade-adventista-do-curu)

A full-stack real-time chat application built with Cloudflare Workers, Durable Objects, and React. Demonstrates scalable user management, chat boards, and message persistence using a single Durable Object namespace for multiple entity types.

## Features

- **Real-time Chat**: Create chats, send messages, and manage users with Durable Objects for stateful persistence.
- **Type-safe APIs**: Hono-based backend with shared TypeScript types between frontend and worker.
- **Modern UI**: shadcn/ui components, Tailwind CSS, dark mode, and responsive design.
- **Entity Indexing**: Efficient listing and pagination for users and chats.
- **Production-ready**: Error handling, CORS, logging, and Cloudflare deployment.
- **Offline-first Demo Data**: Seeded with mock users and chats for instant testing.

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite, Tailwind CSS, shadcn/ui, TanStack Query, React Router
- **Backend**: Cloudflare Workers, Hono, Durable Objects (GlobalDurableObject + Entity pattern)
- **State Management**: React Query for caching, Zustand (extensible)
- **UI Libraries**: Lucide icons, Sonner toasts, Framer Motion
- **Tools**: Bun (package manager), Wrangler (deployment), ESLint, TypeScript

## Quick Start

### Prerequisites

- [Bun](https://bun.sh/) installed (≥1.0)
- [Cloudflare Account](https://dash.cloudflare.com/) with Workers enabled
- [Wrangler CLI](https://developers.cloudflare.com/workers/wrangler/install/) (installed via `bunx wrangler`)

### Installation

1. Clone the repository:
   ```bash
   git clone <your-repo-url>
   cd adventista-curuca-po-thebwffl0mw2yjghorrg2
   ```

2. Install dependencies:
   ```bash
   bun install
   ```

3. Generate Worker types (optional, for IDE support):
   ```bash
   bun run cf-typegen
   ```

### Development

1. Start the dev server:
   ```bash
   bun run dev
   ```
   Opens at `http://localhost:3000` (or `$PORT`).

2. In a new terminal, deploy to preview:
   ```bash
   bun run deploy
   ```

3. Access APIs at `/api/*` (e.g., `http://localhost:3000/api/health`).

**Hot Reload**: Frontend auto-reloads. Worker changes require redeploy (`wrangler deploy`).

### Usage Examples

Replace `HomePage.tsx` content to build your UI. Example API calls (using `api-client.ts`):

```typescript
// List users
const users = await api<{ items: User[]; next: string | null }>('/api/users');

// Create chat
const chat = await api<Chat>('/api/chats', {
  method: 'POST',
  body: JSON.stringify({ title: 'My Chat' })
});

// Send message
const message = await api<ChatMessage>('/api/chats/${chat.id}/messages', {
  method: 'POST',
  body: JSON.stringify({ userId: 'u1', text: 'Hello!' })
});
```

Seed data auto-loads on first `/api/users` or `/api/chats` request.

## Deployment

Deploy to Cloudflare Workers in one command:

```bash
bun run deploy
```

Or use the [Cloudflare Dashboard](https://dash.cloudflare.com/?workers).

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/dvdjunior1/portal-da-comunidade-adventista-do-curu)

**Custom Domain**: Update `wrangler.jsonc` and run `wrangler deploy`.

**Production Tips**:
- Set `compatibility_date` in `wrangler.jsonc`.
- Enable Observability (already configured).
- Use `wrangler tail` for logs.

## Project Structure

```
├── src/              # React frontend
├── worker/           # Cloudflare Worker backend
│   ├── entities.ts   # Define entities (UserEntity, ChatBoardEntity)
│   └── user-routes.ts # Add routes here
├── shared/           # Shared types
└── package.json      # Bun scripts
```

## Extending

- **New Entities**: Extend `IndexedEntity` in `worker/entities.ts`.
- **New Routes**: Add to `worker/user-routes.ts`.
- **UI Components**: Use shadcn (`npx shadcn-ui@latest add <component>`).
- **Demo UI**: Edit `src/pages/HomePage.tsx`.

## License

MIT. Built with [Cloudflare Workers Boilerplate](https://developers.cloudflare.com/workers/).