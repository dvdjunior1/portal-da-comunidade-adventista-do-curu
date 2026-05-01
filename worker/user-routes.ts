import { Hono } from "hono";
import type { Env } from './core-utils';
import { MemberEntity, MinistryEntity, EventEntity, PrayerRequestEntity } from "./entities";
import { ok, bad, isStr } from './core-utils';
export function userRoutes(app: Hono<{ Bindings: Env }>) {
  // Members
  app.get('/api/members', async (c) => {
    await MemberEntity.ensureSeed(c.env);
    return ok(c, await MemberEntity.list(c.env));
  });
  app.post('/api/members', async (c) => {
    const data = await c.req.json();
    const member = await MemberEntity.create(c.env, { ...data, id: data.id || crypto.randomUUID() });
    return ok(c, member);
  });
  // Ministries
  app.get('/api/ministries', async (c) => {
    await MinistryEntity.ensureSeed(c.env);
    return ok(c, await MinistryEntity.list(c.env));
  });
  // Events
  app.get('/api/events', async (c) => {
    await EventEntity.ensureSeed(c.env);
    const { items } = await EventEntity.list(c.env);
    const publicOnly = c.req.query('public') === 'true';
    const filtered = publicOnly ? items.filter(e => e.isPublic) : items;
    return ok(c, { items: filtered });
  });
  app.post('/api/events', async (c) => {
    const data = await c.req.json();
    const event = await EventEntity.create(c.env, { ...data, id: crypto.randomUUID() });
    return ok(c, event);
  });
  // Prayer Requests
  app.get('/api/prayers', async (c) => {
    return ok(c, await PrayerRequestEntity.list(c.env));
  });
  app.post('/api/prayers', async (c) => {
    const { requesterName, request } = await c.req.json();
    if (!requesterName || !request) return bad(c, "Campos obrigatórios ausentes");
    const prayer = await PrayerRequestEntity.create(c.env, {
      id: crypto.randomUUID(),
      requesterName,
      request,
      createdAt: Date.now(),
      isPrayedFor: false
    });
    return ok(c, prayer);
  });
  // Dashboard Stats
  app.get('/api/stats', async (c) => {
    const members = await MemberEntity.list(c.env);
    const prayers = await PrayerRequestEntity.list(c.env);
    const events = await EventEntity.list(c.env);
    return ok(c, {
      totalMembers: members.items.length,
      pendingPrayers: prayers.items.filter(p => !p.isPrayedFor).length,
      upcomingEvents: events.items.length
    });
  });
}