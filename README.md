# Cloudflare Workers React Template

[![[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/onelasttry-ambisyoso/barmaster-ph-premier-philippine-bar-exam-prep)]](https://deploy.workers.cloudflare.com)

A production-ready full-stack boilerplate for Cloudflare Workers with a React frontend. Features Durable Objects for stateful entities (users, chats, messages), Hono routing, TanStack Query, shadcn/ui, Tailwind CSS, and TypeScript end-to-end.

## 🚀 Features

- **Full-Stack TypeScript**: Shared types between Worker and React app.
- **Durable Objects**: Per-entity storage (e.g., UserEntity, ChatBoardEntity) with indexing for listing.
- **RESTful API**: CRUD for users, chats, and messages with pagination.
- **Modern UI**: shadcn/ui components, Tailwind CSS, dark mode, responsive design.
- **State Management**: TanStack Query for data fetching/caching.
- **Development Workflow**: Vite HMR, Bun scripts, live reload.
- **Production-Ready**: Error boundaries, logging, CORS, Cloudflare deployment.
- **Demo Data**: Seeded users, chats, and messages for instant testing.

## 🛠 Tech Stack

- **Backend**: Cloudflare Workers, Hono, Durable Objects, SQLite (via DO storage).
- **Frontend**: React 18, Vite, TypeScript, Tailwind CSS, shadcn/ui, Lucide icons.
- **Data**: TanStack Query, React Router, Zod (validation).
- **Utils**: Framer Motion (animations), Sonner (toasts), Immer (immutability).
- **Build**: Bun, Wrangler, Cloudflare Vite plugin.
- **Dev Tools**: ESLint, Prettier, TypeScript strict mode.

## ⚡ Quick Start

### Prerequisites
- [Bun](https://bun.sh) v1.0+
- [Cloudflare Wrangler](https://developers.cloudflare.com/workers/wrangler/install-and-update/)
- Cloudflare account (free tier sufficient).

### Installation
```bash
bun install
```

### Development
```bash
# Start dev server (frontend + worker proxy)
bun dev

# In another terminal, generate types
bun cf-typegen
```

Open [http://localhost:3000](http://localhost:3000) (or `PORT=8080 bun dev`).

### Build for Production
```bash
bun build
```

### Preview Production Build
```bash
bun preview
```

## 📖 Usage

### API Endpoints
All routes under `/api/` with JSON responses `{ success: boolean, data?: T, error?: string }`.

- **Users**:
  ```
  GET /api/users?cursor=abc&limit=10     # List with pagination
  POST /api/users                        # { name: string } → { id, name }
  DELETE /api/users/:id
  POST /api/users/deleteMany             # { ids: string[] }
  ```

- **Chats**:
  ```
  GET /api/chats?cursor=abc&limit=10     # List
  POST /api/chats                        # { title: string } → { id, title }
  DELETE /api/chats/:id
  POST /api/chats/deleteMany             # { ids: string[] }
  ```

- **Messages** (per chat):
  ```
  GET /api/chats/:chatId/messages
  POST /api/chats/:chatId/messages       # { userId: string, text: string }
  ```

Test with `curl` or frontend.

### Frontend Customization
- Replace `src/pages/HomePage.tsx` with your app.
- Use `src/lib/api-client.ts` for API calls: `api<User[]>('/api/users')`.
- Add routes in `src/main.tsx` via React Router.
- shadcn/ui components ready in `src/components/ui/`.
- Theme toggle and sidebar layout available.

### Backend Customization
- Add entities in `worker/entities.ts` extending `IndexedEntity`.
- Add routes in `worker/user-routes.ts` using `ok(c, data)`, `bad(c, 'err')`.
- Core utils (`worker/core-utils.ts`) handle storage/indexing automatically.

## ☁️ Deployment

1. **Login to Cloudflare**:
   ```bash
   wrangler login
   ```

2. **Deploy**:
   ```bash
   bun deploy
   ```
   Deploys Worker + static assets (SPA routing preserved).

3. **Custom Domain** (optional):
   Edit `wrangler.jsonc` and run `wrangler deploy`.

One-click deploy:
[[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/onelasttry-ambisyoso/barmaster-ph-premier-philippine-bar-exam-prep)]

Bindings (Durable Objects) auto-migrate on deploy.

## 🏗 Project Structure

```
├── src/              # React frontend
│   ├── components/   # UI (shadcn, layout, pages)
│   ├── hooks/        # Custom hooks
│   ├── lib/          # API client, utils
│   └── pages/        # Router pages
├── shared/           # Shared types/mock data
├── worker/           # Cloudflare Worker backend
│   ├── core-utils.ts # Entity base classes
│   ├── entities.ts   # UserEntity, ChatBoardEntity
│   └── user-routes.ts # API routes
├── wrangler.jsonc    # Worker config
└── package.json      # Bun scripts
```

## 🔧 Development Workflow

- **Hot Reload**: Frontend auto-reloads, Worker updates on save (via dynamic import).
- **Type Generation**: `bun cf-typegen` after Worker changes.
- **Linting**: `bun lint`.
- **Seeds**: Demo data auto-seeds on first list API call.
- **Error Reporting**: Client errors logged to Worker console.

## 🤝 Contributing

1. Fork & clone.
2. `bun install && bun dev`.
3. Add features/PRs.

## 📄 License

MIT. See [LICENSE](LICENSE) (create if missing).