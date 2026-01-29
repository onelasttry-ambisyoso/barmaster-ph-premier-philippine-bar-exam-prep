import { Hono } from "hono";
import type { Env } from './core-utils';
import { CodalEntity, UserProgressEntity } from "./entities";
import { ok, bad, isStr } from './core-utils';
import { UserProgress } from "@shared/types";
export function userRoutes(app: Hono<{ Bindings: Env }>) {
  // CODALS
  app.get('/api/codals', async (c) => {
    await CodalEntity.ensureSeed(c.env);
    const cursor = c.req.query('cursor');
    const limit = c.req.query('limit');
    const results = await CodalEntity.list(c.env, cursor, limit ? Number(limit) : 50);
    return ok(c, results);
  });
  app.get('/api/codals/:id', async (c) => {
    const entity = new CodalEntity(c.env, c.req.param('id'));
    if (!await entity.exists()) return bad(c, 'Codal not found');
    return ok(c, await entity.getState());
  });
  // PROGRESS / SRS
  app.get('/api/progress', async (c) => {
    const list = await UserProgressEntity.list(c.env);
    // Filter for due reviews
    const now = new Date().toISOString();
    const due = list.items.filter(p => p.nextReview <= now);
    return ok(c, { items: due, count: due.length });
  });
  app.post('/api/progress', async (c) => {
    const data = (await c.req.json()) as UserProgress;
    if (!data.codalId) return bad(c, 'codalId required');
    // Ensure ID is set for IndexedEntity (using codalId as unique key per user-item pair)
    const progress: UserProgress = { ...data, id: data.codalId };
    const saved = await UserProgressEntity.create(c.env, progress);
    return ok(c, saved);
  });
}