import { Hono } from "hono";
import type { Env } from './core-utils';
import { MemberEntity, MinistryEntity, EventEntity, PrayerRequestEntity, FinancialTransactionEntity } from "./entities";
import { ok, bad, notFound } from './core-utils';
export function userRoutes(app: Hono<{ Bindings: Env }>) {
  // --- Members ---
  app.get('/api/members', async (c) => {
    await MemberEntity.ensureSeed(c.env);
    return ok(c, await MemberEntity.list(c.env));
  });
  app.post('/api/members', async (c) => {
    const data = await c.req.json();
    const id = data.id || crypto.randomUUID();
    const member = await MemberEntity.create(c.env, { ...data, id });
    return ok(c, member);
  });
  app.put('/api/members/:id', async (c) => {
    const id = c.req.param('id');
    const data = await c.req.json();
    const inst = new MemberEntity(c.env, id);
    if (!await inst.exists()) return notFound(c);
    await inst.patch(data);
    return ok(c, await inst.getState());
  });
  app.delete('/api/members/:id', async (c) => {
    const id = c.req.param('id');
    const success = await MemberEntity.delete(c.env, id);
    return ok(c, { success });
  });
  // --- Public Birthdays ---
  app.get('/api/birthdays', async (c) => {
    const { items } = await MemberEntity.list(c.env);
    const currentMonth = new Date().getMonth();
    const birthdays = items.filter(m => {
      if (!m.allowPublicBirthday || !m.birthDate) return false;
      const bMonth = new Date(m.birthDate).getMonth();
      return bMonth === currentMonth;
    });
    return ok(c, birthdays);
  });
  // --- Ministries ---
  app.get('/api/ministries', async (c) => {
    await MinistryEntity.ensureSeed(c.env);
    return ok(c, await MinistryEntity.list(c.env));
  });
  app.post('/api/ministries', async (c) => {
    const data = await c.req.json();
    const id = crypto.randomUUID();
    const ministry = await MinistryEntity.create(c.env, { ...data, id });
    return ok(c, ministry);
  });
  app.put('/api/ministries/:id', async (c) => {
    const id = c.req.param('id');
    const data = await c.req.json();
    const inst = new MinistryEntity(c.env, id);
    if (!await inst.exists()) return notFound(c);
    await inst.patch(data);
    return ok(c, await inst.getState());
  });
  app.delete('/api/ministries/:id', async (c) => {
    const id = c.req.param('id');
    const success = await MinistryEntity.delete(c.env, id);
    return ok(c, { success });
  });
  // --- Finances ---
  app.get('/api/finance', async (c) => {
    return ok(c, await FinancialTransactionEntity.list(c.env));
  });
  app.post('/api/finance', async (c) => {
    const data = await c.req.json();
    const id = crypto.randomUUID();
    const transaction = await FinancialTransactionEntity.create(c.env, { ...data, id });
    return ok(c, transaction);
  });
  app.delete('/api/finance/:id', async (c) => {
    const id = c.req.param('id');
    const success = await FinancialTransactionEntity.delete(c.env, id);
    return ok(c, { success });
  });
  // --- Events ---
  app.get('/api/events', async (c) => {
    await EventEntity.ensureSeed(c.env);
    const { items } = await EventEntity.list(c.env);
    const publicOnly = c.req.query('public') === 'true';
    const filtered = publicOnly ? items.filter(e => e.isPublic) : items;
    return ok(c, { items: filtered });
  });
  app.post('/api/events', async (c) => {
    const data = await c.req.json();
    const id = crypto.randomUUID();
    const event = await EventEntity.create(c.env, { ...data, id });
    return ok(c, event);
  });
  app.put('/api/events/:id', async (c) => {
    const id = c.req.param('id');
    const data = await c.req.json();
    const inst = new EventEntity(c.env, id);
    if (!await inst.exists()) return notFound(c);
    await inst.patch(data);
    return ok(c, await inst.getState());
  });
  app.delete('/api/events/:id', async (c) => {
    const id = c.req.param('id');
    const success = await EventEntity.delete(c.env, id);
    return ok(c, { success });
  });
  // --- Prayer Requests ---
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
  app.patch('/api/prayers/:id/toggle', async (c) => {
    const id = c.req.param('id');
    const inst = new PrayerRequestEntity(c.env, id);
    if (!await inst.exists()) return notFound(c);
    const next = await inst.mutate(s => ({ ...s, isPrayedFor: !s.isPrayedFor }));
    return ok(c, next);
  });
  app.delete('/api/prayers/:id', async (c) => {
    const id = c.req.param('id');
    const success = await PrayerRequestEntity.delete(c.env, id);
    return ok(c, { success });
  });
  // --- Dashboard Stats ---
  app.get('/api/stats', async (c) => {
    const members = await MemberEntity.list(c.env);
    const prayers = await PrayerRequestEntity.list(c.env);
    const events = await EventEntity.list(c.env);
    const finance = await FinancialTransactionEntity.list(c.env);
    const balance = finance.items.reduce((acc, curr) => 
      curr.type === 'income' ? acc + curr.amount : acc - curr.amount, 0);
    return ok(c, {
      totalMembers: members.items.length,
      pendingPrayers: prayers.items.filter(p => !p.isPrayedFor).length,
      upcomingEvents: events.items.length,
      monthlyBalance: balance
    });
  });
}