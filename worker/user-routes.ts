import { Hono } from "hono";
import type { Env } from './core-utils';
import { CodalEntity, UserProgressEntity } from "./entities";
import { ok, bad } from './core-utils';
import { UserProgress, Codal } from "@shared/types";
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
  app.post('/api/codals', async (c) => {
    const data = (await c.req.json()) as Codal;
    if (!data.article || !data.text || !data.subject || !data.code) return bad(c, 'Missing required fields');
    const id = data.id || crypto.randomUUID();
    const codal = await CodalEntity.create(c.env, { ...data, id });
    return ok(c, codal);
  });
  app.delete('/api/codals/:id', async (c) => {
    const id = c.req.param('id');
    const entity = new CodalEntity(c.env, id);
    if (!await entity.exists()) return bad(c, 'Not found');
    const state = await entity.getState();
    if (!state.tags?.some(t => t.toLowerCase() === 'custom')) return bad(c, 'Cannot delete official codals');
    await entity.delete();
    return ok(c, { deleted: id });
  });
  app.put('/api/codals/:id', async (c) => {
    const id = c.req.param('id');
    const entity = new CodalEntity(c.env, id);
    if (!await entity.exists()) return bad(c, 'Not found');
    const body = await c.req.json<Codal>();
    if (!body.article || !body.text || !body.subject || !body.code) return bad(c, 'Required fields missing');
    const state = await entity.getState();
    const updated: Codal = { ...state, ...body, id };
    await entity.save(updated);
    return ok(c, updated);
  });
  // PROGRESS / SRS / REVIEWS
  app.get('/api/reviews', async (c) => {
    await CodalEntity.ensureSeed(c.env);
    const progressList = await UserProgressEntity.list(c.env);
    const now = new Date().toISOString();
    let dueProgress = progressList.items
      .filter(p => p.nextReview <= now)
      .sort((a, b) => Date.parse(a.nextReview) - Date.parse(b.nextReview));
    dueProgress = dueProgress.slice(0, 50);
    const items: { codal: Codal; progress: UserProgress }[] = [];
    for (const p of dueProgress) {
      const codalEntity = new CodalEntity(c.env, p.codalId);
      if (await codalEntity.exists()) {
        const codal = await codalEntity.getState();
        items.push({ codal, progress: p });
      }
    }
    return ok(c, { items, count: items.length });
  });
  app.get('/api/progress', async (c) => {
    const list = await UserProgressEntity.list(c.env);
    const now = new Date().toISOString();
    const items = list.items;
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
    const progressId = data.codalId;
    const entity = new UserProgressEntity(c.env, progressId);
    const existing = await entity.getState();
    const updated: UserProgress = {
      ...existing,
      ...data,
      id: progressId,
      codalId: data.codalId,
      lastReviewedAt: new Date().toISOString()
    };
    await entity.save(updated);
    return ok(c, updated);
  });
  // ADMINISTRATION / DATA PORTABILITY
  app.post('/api/import', async (c) => {
    const body = await c.req.json<{ codals?: Codal[]; progress?: UserProgress[] }>();
    let codalCount = 0;
    let progressCount = 0;
    if (body.codals && Array.isArray(body.codals)) {
      for (const codal of body.codals) {
        await CodalEntity.create(c.env, codal);
        codalCount++;
      }
    }
    if (body.progress && Array.isArray(body.progress)) {
      for (const p of body.progress) {
        const entity = new UserProgressEntity(c.env, p.codalId);
        await entity.save({ ...p, id: p.codalId });
        progressCount++;
      }
    }
    return ok(c, { imported: { codals: codalCount, progress: progressCount } });
  });
  app.delete('/api/danger/reset', async (c) => {
    const progressList = await UserProgressEntity.list(c.env);
    const codalList = await CodalEntity.list(c.env);
    let deletedCount = 0;
    // Delete all progress
    if (progressList.items.length > 0) {
      deletedCount += await UserProgressEntity.deleteMany(c.env, progressList.items.map(p => p.id));
    }
    // Delete only custom codals
    const customIds = codalList.items
      .filter(c => c.tags?.some(t => t.toLowerCase() === 'custom'))
      .map(c => c.id);
    if (customIds.length > 0) {
      deletedCount += await CodalEntity.deleteMany(c.env, customIds);
    }
    return ok(c, { deleted: deletedCount });
  });
}