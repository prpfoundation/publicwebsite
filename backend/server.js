import express from 'express';
import cookieParser from 'cookie-parser';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import { randomUUID } from 'crypto';
import { db } from './src/lib/db/client.js';
import { users, products, donations, orders, orderItems, profiles } from './src/lib/db/schema.js';
import { eq, count, inArray, and, isNull } from 'drizzle-orm';
import { z } from 'zod';

const envPath = path.resolve('.env');
if (!fs.existsSync(envPath)) {
  fs.writeFileSync(envPath, 'DATABASE_URL=\nJWT_SECRET=secret\nPORT=3000\n');
}
dotenv.config({ path: envPath });

const app = express();
app.use(express.json());
app.use(cookieParser());
// basic request logging
app.use((req, _res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

const JWT_SECRET = process.env.JWT_SECRET || 'secret';

function authenticate(roles = []) {
  return (req, res, next) => {
    const token = req.cookies.token;
    if (!token) return res.status(401).json({ error: 'Unauthorized' });
    try {
      const payload = jwt.verify(token, JWT_SECRET);
      if (roles.length && !roles.includes(payload.role)) {
        return res.status(403).json({ error: 'Forbidden' });
      }
      req.user = payload;
      next();
    } catch (e) {
      res.status(401).json({ error: 'Unauthorized' });
    }
  };
}

/**
 * POST /api/signup
 * Register a new user with role "user" and set a session cookie.
 * Body: { firstName: string, lastName: string, email: string, password: string }
 * Response: { role: string, redirect: string }
 */
const signupSchema = z.object({
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  email: z.string().email(),
  password: z.string().min(6),
});

app.post('/api/signup', async (req, res) => {
  const parsed = signupSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: 'Invalid fields' });
  }
  const { firstName, lastName, email, password } = parsed.data;
  const existing = await db.select().from(users).where(eq(users.email, email));
  if (existing.length) {
    return res.status(409).json({ error: 'Email already in use' });
  }
  const passwordHash = await bcrypt.hash(password, 10);
  const [user] = await db
    .insert(users)
    .values({ firstName, lastName, email, passwordHash, role: 'user' })
    .returning({ id: users.id, role: users.role });
  await db.insert(profiles).values({ userId: user.id, fullName: `${firstName} ${lastName}` });
  const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, {
    expiresIn: '1h',
    jwtid: randomUUID(),
  });
  res.cookie('token', token, { httpOnly: true, sameSite: 'lax' });
  res.status(201).json({ user: { id: user.id, role: user.role }, redirect: '/' });
});

/**
 * POST /api/login
 * Authenticate a user with email and password and set a session cookie.
 * Body: { email: string, password: string }
 * Response: { role: string, redirect: string }
 */
const loginSchema = z.object({ email: z.string().email(), password: z.string().min(1) });

app.post('/api/login', async (req, res) => {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: 'Invalid fields' });
  }
  const { email, password } = parsed.data;
  console.log(`Login attempt for ${email}`);
  const [user] = await db.select().from(users).where(eq(users.email, email));
  if (!user) {
    console.log(`Login failed: user not found`);
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  const match = await bcrypt.compare(password, user.passwordHash);
  if (!match) {
    console.log(`Login failed: incorrect password for ${email}`);
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, {
    expiresIn: '1h',
    jwtid: randomUUID(),
  });
  res.cookie('token', token, { httpOnly: true, sameSite: 'lax' });
  console.log(`Login successful for ${email}`);
  res.json({ user: { id: user.id, role: user.role }, redirect: user.role === 'admin' ? '/admin' : '/' });
});

/**
 * POST /api/logout
 * Clears the authentication cookie.
 * Response: { ok: true }
 */
app.post('/api/logout', (req, res) => {
  res.clearCookie('token');
  res.json({ ok: true });
});

/**
 * GET /api/me
 * Returns the role of the authenticated user.
 * Response: { role: string }
 */
app.get('/api/me', async (req, res) => {
  const token = req.cookies.token;
  if (!token) return res.status(401).json({ error: 'Unauthorized' });
  try {
    const payload = jwt.verify(token, JWT_SECRET);
    const [profile] = await db
      .select({ fullName: profiles.fullName, avatarUrl: profiles.avatarUrl })
      .from(profiles)
      .where(eq(profiles.userId, payload.id));
    res.json({ id: payload.id, role: payload.role, fullName: profile?.fullName || '', avatarUrl: profile?.avatarUrl || '' });
  } catch (e) {
    res.status(401).json({ error: 'Unauthorized' });
  }
});

/**
 * GET /api/profile
 * Returns profile of authenticated user
 */
app.get('/api/profile', authenticate(), async (req, res) => {
  const [profile] = await db
    .select({
      fullName: profiles.fullName,
      phone: profiles.phone,
      address: profiles.address,
      avatarUrl: profiles.avatarUrl,
    })
    .from(profiles)
    .where(eq(profiles.userId, req.user.id));
  res.json(profile || {});
});

const profileSchema = z.object({
  fullName: z.string().min(1).optional(),
  phone: z.string().optional(),
  address: z.string().optional(),
  avatarUrl: z.string().url().optional(),
  password: z.string().min(6).optional(),
});

/**
 * PATCH /api/profile
 * Update profile fields
 */
app.patch('/api/profile', authenticate(), async (req, res) => {
  const parsed = profileSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: 'Invalid data' });
  const { password, ...rest } = parsed.data;
  if (password) {
    const passwordHash = await bcrypt.hash(password, 10);
    await db.update(users).set({ passwordHash }).where(eq(users.id, req.user.id));
  }
  const [profile] = await db
    .insert(profiles)
    .values({ userId: req.user.id, ...rest })
    .onConflictDoUpdate({ target: profiles.userId, set: rest })
    .returning({ fullName: profiles.fullName, avatarUrl: profiles.avatarUrl, phone: profiles.phone, address: profiles.address });
  res.json(profile);
});

/**
 * GET /api/products
 * Fetch all available products.
 * Response: Product[]
 */
app.get('/api/products', async (req, res) => {
  const result = await db.select().from(products);
  res.json(result);
});

/**
 * GET /api/products/:id
 * Fetch a single product by its id.
 * Response: Product
 */
app.get('/api/products/:id', async (req, res) => {
  const productId = Number(req.params.id);
  const [product] = await db
    .select()
    .from(products)
    .where(eq(products.id, productId));
  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }
  res.json(product);
});

/**
 * GET /api/donations
 * Fetch all donation campaigns.
 * Response: Donation[]
 */
app.get('/api/donations', async (req, res) => {
  const result = await db.select().from(donations);
  res.json(result);
});

/**
 * POST /api/orders
 * Create a new order for the authenticated user.
 * Body: { items: {productId:number, quantity:number}[], shipping info }
 * Response: { id: number, status: string }
 */
app.post('/api/orders', authenticate(), async (req, res) => {
  const { items, email, firstName, lastName, address, city, country, postalCode } = req.body;
  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: 'No items' });
  }
  if (!email || !firstName || !lastName || !address || !city || !country || !postalCode) {
    return res.status(400).json({ error: 'Missing shipping information' });
  }
  const productIds = items.map((i) => i.productId);
  const productRecords = await db
    .select()
    .from(products)
    .where(inArray(products.id, productIds));
  let total = 0;
  for (const item of items) {
    const product = productRecords.find((p) => p.id === item.productId);
    if (!product || product.stock < item.quantity) {
      return res.status(400).json({ error: 'Insufficient stock' });
    }
    total += Number(product.price) * item.quantity;
  }
  const [order] = await db
    .insert(orders)
    .values({
      total,
      status: 'pending',
      paymentMethod: 'cod',
      userId: req.user.id,
      email,
      firstName,
      lastName,
      address,
      city,
      country,
      postalCode,
    })
    .returning({ id: orders.id });
  await db.insert(orderItems).values(
    items.map((item) => ({
      orderId: order.id,
      productId: item.productId,
      quantity: item.quantity,
    }))
  );
  await Promise.all(
    items.map((item) => {
      const product = productRecords.find((p) => p.id === item.productId);
      return db
        .update(products)
        .set({ stock: product.stock - item.quantity })
        .where(eq(products.id, item.productId));
    })
  );
  res.json({ id: order.id, status: 'pending' });
});

/**
 * GET /api/user/orders
 * Fetch orders for the authenticated user.
 * Response: OrderWithItems[]
 */
app.get('/api/user/orders', authenticate(), async (req, res) => {
  const userOrders = await db
    .select({
      id: orders.id,
      total: orders.total,
      status: orders.status,
      paymentMethod: orders.paymentMethod,
      email: orders.email,
      firstName: orders.firstName,
      lastName: orders.lastName,
      address: orders.address,
      city: orders.city,
      country: orders.country,
      postalCode: orders.postalCode,
      deliveryDate: orders.deliveryDate,
      createdAt: orders.createdAt,
    })
    .from(orders)
    .where(eq(orders.userId, req.user.id));

  const orderIds = userOrders.map((o) => o.id);
  const items = orderIds.length
    ? await db
        .select({
          id: orderItems.id,
          orderId: orderItems.orderId,
          productId: orderItems.productId,
          quantity: orderItems.quantity,
          name: products.name,
          price: products.price,
          imageUrl: products.imageUrl,
        })
        .from(orderItems)
        .leftJoin(products, eq(orderItems.productId, products.id))
        .where(inArray(orderItems.orderId, orderIds))
    : [];

  const result = userOrders.map((order) => ({
    ...order,
    items: items.filter((i) => i.orderId === order.id),
  }));
  res.json(result);
});

/**
 * GET /api/user/orders/:id
 * Fetch a single order for the authenticated user.
 * Response: OrderWithItems
 */
app.get('/api/user/orders/:id', authenticate(), async (req, res) => {
  const orderId = Number(req.params.id);
  const [order] = await db
    .select({
      id: orders.id,
      total: orders.total,
      status: orders.status,
      paymentMethod: orders.paymentMethod,
      email: orders.email,
      firstName: orders.firstName,
      lastName: orders.lastName,
      address: orders.address,
      city: orders.city,
      country: orders.country,
      postalCode: orders.postalCode,
       deliveryDate: orders.deliveryDate,
      createdAt: orders.createdAt,
    })
    .from(orders)
    .where(and(eq(orders.id, orderId), eq(orders.userId, req.user.id)));
  if (!order) {
    return res.status(404).json({ error: 'Order not found' });
  }

  const items = await db
    .select({
      id: orderItems.id,
      productId: orderItems.productId,
      quantity: orderItems.quantity,
      name: products.name,
      price: products.price,
      imageUrl: products.imageUrl,
    })
    .from(orderItems)
    .leftJoin(products, eq(orderItems.productId, products.id))
    .where(eq(orderItems.orderId, orderId));

  res.json({ ...order, items });
});

/**
 * POST /api/user/orders/:id/cancel
 * Cancel a pending order for current user
 */
app.post('/api/user/orders/:id/cancel', authenticate(['user']), async (req, res) => {
  const orderId = Number(req.params.id);
  const [updated] = await db
    .update(orders)
    .set({ status: 'canceled' })
    .where(and(eq(orders.id, orderId), eq(orders.userId, req.user.id), eq(orders.status, 'pending')))
    .returning({ id: orders.id, status: orders.status });
  if (!updated) return res.status(404).json({ error: 'Order not cancelable' });
  res.json(updated);
});

/**
 * GET /api/admin/stats
 * Admin: get total orders and donations statistics.
 * Response: { totalOrders: number, totalDonations: number }
 */
app.get('/api/admin/stats', authenticate(['admin']), async (_req, res) => {
  const [orderCount] = await db.select({ value: count() }).from(orders);
  const [donationCount] = await db.select({ value: count() }).from(donations);
  res.json({ totalOrders: Number(orderCount.value), totalDonations: Number(donationCount.value) });
});

app.get('/api/admin/summary', authenticate(['admin']), async (_req, res) => {
  const [userCount] = await db.select({ value: count() }).from(users);
  const [orderCount] = await db.select({ value: count() }).from(orders);
  const [pendingCount] = await db
    .select({ value: count() })
    .from(orders)
    .where(eq(orders.status, 'pending'));
  res.json({ users: Number(userCount.value), orders: Number(orderCount.value), pending: Number(pendingCount.value) });
});

/**
 * GET /api/admin/orders
 * Admin/Worker: list all orders with their items.
 * Response: OrderWithItems[]
 */
app.get('/api/admin/orders', authenticate(['admin', 'worker']), async (_req, res) => {
  const allOrders = await db
    .select({
      id: orders.id,
      total: orders.total,
      status: orders.status,
      userId: orders.userId,
      userEmail: users.email,
      paymentMethod: orders.paymentMethod,
      deliveryDate: orders.deliveryDate,
      email: orders.email,
      firstName: orders.firstName,
      lastName: orders.lastName,
      address: orders.address,
      city: orders.city,
      country: orders.country,
      postalCode: orders.postalCode,
      createdAt: orders.createdAt,
    })
    .from(orders)
    .leftJoin(users, eq(orders.userId, users.id));
  const orderIds = allOrders.map((o) => o.id);
  const items = orderIds.length
    ? await db
        .select({
          id: orderItems.id,
          orderId: orderItems.orderId,
          productId: orderItems.productId,
          quantity: orderItems.quantity,
          name: products.name,
          price: products.price,
          imageUrl: products.imageUrl,
        })
        .from(orderItems)
        .leftJoin(products, eq(orderItems.productId, products.id))
        .where(inArray(orderItems.orderId, orderIds))
    : [];
  const result = allOrders.map((order) => ({
    ...order,
    items: items.filter((i) => i.orderId === order.id),
  }));
  res.json(result);
});

/**
 * GET /api/admin/orders/:id
 * Admin/Worker: fetch a single order with items.
 * Response: OrderWithItems
 */
app.get('/api/admin/orders/:id', authenticate(['admin', 'worker']), async (req, res) => {
  const orderId = Number(req.params.id);
  const [order] = await db
    .select({
      id: orders.id,
      total: orders.total,
      status: orders.status,
      userId: orders.userId,
      userEmail: users.email,
      paymentMethod: orders.paymentMethod,
      deliveryDate: orders.deliveryDate,
      email: orders.email,
      firstName: orders.firstName,
      lastName: orders.lastName,
      address: orders.address,
      city: orders.city,
      country: orders.country,
      postalCode: orders.postalCode,
      createdAt: orders.createdAt,
    })
    .from(orders)
    .leftJoin(users, eq(orders.userId, users.id))
    .where(eq(orders.id, orderId));
  if (!order) {
    return res.status(404).json({ error: 'Order not found' });
  }

  const items = await db
    .select({
      id: orderItems.id,
      productId: orderItems.productId,
      quantity: orderItems.quantity,
      name: products.name,
      price: products.price,
      imageUrl: products.imageUrl,
    })
    .from(orderItems)
    .leftJoin(products, eq(orderItems.productId, products.id))
    .where(eq(orderItems.orderId, orderId));

  res.json({ ...order, items });
});

/**
 * PATCH /api/admin/orders/:id
 * Admin/Worker: update order status and set delivery date when delivered.
 * Body: { status: string }
 */
app.patch('/api/admin/orders/:id', authenticate(['admin', 'worker']), async (req, res) => {
  const orderId = Number(req.params.id);
  const { status } = req.body;
  if (!status) {
    return res.status(400).json({ error: 'Missing status' });
  }
  const update = { status };
  if (status === 'fulfilled') {
    update.deliveryDate = new Date();
  } else {
    update.deliveryDate = null;
  }
  const [updated] = await db
    .update(orders)
    .set(update)
    .where(eq(orders.id, orderId))
    .returning({ id: orders.id, status: orders.status, deliveryDate: orders.deliveryDate });
  if (!updated) {
    return res.status(404).json({ error: 'Order not found' });
  }
  res.json(updated);
});

/**
 * GET /api/worker/orders
 * Worker dashboard orders (assigned and unassigned)
 */
app.get('/api/worker/orders', authenticate(['worker']), async (req, res) => {
  const assigned = await db
    .select({ id: orders.id, status: orders.status, firstName: orders.firstName, lastName: orders.lastName })
    .from(orders)
    .where(eq(orders.workerId, req.user.id));
  const unassigned = await db
    .select({ id: orders.id, status: orders.status, firstName: orders.firstName, lastName: orders.lastName })
    .from(orders)
    .where(and(isNull(orders.workerId), eq(orders.status, 'pending')));
  res.json({ assigned, unassigned });
});

/**
 * POST /api/worker/orders/:id/assign
 * Assign an order to current worker
 */
app.post('/api/worker/orders/:id/assign', authenticate(['worker']), async (req, res) => {
  const orderId = Number(req.params.id);
  const [updated] = await db
    .update(orders)
    .set({ workerId: req.user.id, status: 'processing' })
    .where(and(eq(orders.id, orderId), isNull(orders.workerId)))
    .returning({ id: orders.id, workerId: orders.workerId });
  if (!updated) return res.status(404).json({ error: 'Order not available' });
  res.json(updated);
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
