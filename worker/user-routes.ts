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
    const results = await CodalEntity.list(c.env, cursor, limit ? Number(limit) : 100);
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
    const now = new Date().toISOString();
    // Total Mastery
    const items = list.items;
    // Filter for due reviews
    const due = items.filter(p => p.nextReview <= now);
    return ok(c, { 
      items: items, 
      count: due.length,
      masteredCount: items.filter(i => i.repetition > 3).length 
    });
  });
  app.post('/api/progress', async (c) => {
    const data = (await c.req.json()) as UserProgress;
    if (!data.codalId) return bad(c, 'codalId required');
    // Use codalId as the unique ID to prevent duplicates per provision
    const progressId = data.codalId;
    const entity = new UserProgressEntity(c.env, progressId);
    // Merge or Update existing
    const existing = await entity.getState();
    const updated: UserProgress = {
      ...existing,
      ...data,
      id: progressId,
      codalId: data.codalId
    };
    await entity.save(updated);
    return ok(c, updated);
  });
}