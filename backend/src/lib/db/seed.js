import bcrypt from 'bcryptjs';
import { sql } from 'drizzle-orm';
import { db } from './client.js';
import { users, products, donations, orders, orderItems } from './schema.js';

async function seed() {
  // Clear existing data
  await db.execute(sql`TRUNCATE TABLE order_items, orders, donations, products, users RESTART IDENTITY CASCADE`);

  const password = await bcrypt.hash('password123', 10);

  await db.insert(users).values([
    { firstName: 'Admin', lastName: 'User', email: 'admin@example.com', passwordHash: password, role: 'admin' },
    { firstName: 'Worker', lastName: 'User', email: 'worker@example.com', passwordHash: password, role: 'worker' },
    { firstName: 'Regular', lastName: 'User', email: 'user@example.com', passwordHash: password, role: 'user' },
  ]);

  await db.insert(products).values([
    {
      name: 'Justice T-Shirt',
      description: 'Support the cause with this comfy tee',
      price: 20,
      imageUrl: 'https://images.unsplash.com/photo-1520975698519-59cfb6fb6e32',
      category: 'apparel',
      stock: 25,
    },
    {
      name: 'Freedom Hoodie',
      description: 'Stay warm and stand for justice',
      price: 35,
      imageUrl: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f',
      category: 'apparel',
      stock: 15,
    },
    {
      name: 'Freedom Mug',
      description: 'Start your day with justice',
      price: 12,
      imageUrl: 'https://images.unsplash.com/photo-1602320348337-1a5a096d3cf0',
      category: 'accessories',
      stock: 40,
    },
    {
      name: 'Justice Sticker Pack',
      description: 'Spread the message everywhere',
      price: 5,
      imageUrl: 'https://images.unsplash.com/photo-1585386959984-a415522247d7',
      category: 'accessories',
      stock: 100,
    },
    {
      name: 'Solidarity Poster',
      description: 'Decorate your space with solidarity',
      price: 18,
      imageUrl: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d',
      category: 'home',
      stock: 30,
    },
    {
      name: 'Freedom Flag',
      description: 'Show your support at home or office',
      price: 25,
      imageUrl: 'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d',
      category: 'home',
      stock: 10,
    },
  ]);

  await db.insert(donations).values([
    { donorName: 'Test Donor', amount: 50 },
  ]);

  const [order] = await db
    .insert(orders)
    .values({
      total: 52,
      status: 'pending',
      userId: 3,
      email: 'user@example.com',
      firstName: 'Seed',
      lastName: 'User',
      address: '123 Seed St',
      city: 'Seed City',
      country: 'Pakistan',
      postalCode: '00000',
      paymentMethod: 'cod',
    })
    .returning({ id: orders.id });

  await db.insert(orderItems).values([
    { orderId: order.id, productId: 1, quantity: 2 },
    { orderId: order.id, productId: 3, quantity: 1 },
  ]);

  console.log('Seed data inserted');
  process.exit();
}

seed().catch((e) => { console.error(e);});
