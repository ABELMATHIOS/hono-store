import { Hono } from 'hono'
import { db } from '../db'
import { orders } from '../db/schema'
import { eq } from 'drizzle-orm'

const ordersRoute = new Hono()

// CREATE - POST /orders
ordersRoute.post('/', async (c) => {
  const body = await c.req.json()
  const newOrder = await db.insert(orders).values({
    userId: body.userId,
    productId: body.productId,
    quantity: body.quantity
  }).returning()
  return c.json(newOrder[0], 201)
})

// READ ALL - GET /orders
ordersRoute.get('/', async (c) => {
  const allOrders = await db.select().from(orders)
  return c.json(allOrders)
})

// READ ONE - GET /orders/:id
ordersRoute.get('/:id', async (c) => {
  const id = Number(c.req.param('id'))
  const order = await db.select().from(orders).where(eq(orders.id, id))
  if (order.length === 0) {
    return c.json({ message: 'Order not found' }, 404)
  }
  return c.json(order[0])
})

// UPDATE - PUT /orders/:id
ordersRoute.put('/:id', async (c) => {
  const id = Number(c.req.param('id'))
  const body = await c.req.json()
  const updated = await db.update(orders).set({
    userId: body.userId,
    productId: body.productId,
    quantity: body.quantity
  }).where(eq(orders.id, id)).returning()
  if (updated.length === 0) {
    return c.json({ message: 'Order not found' }, 404)
  }
  return c.json(updated[0])
})

// DELETE - DELETE /orders/:id
ordersRoute.delete('/:id', async (c) => {
  const id = Number(c.req.param('id'))
  const deleted = await db.delete(orders).where(eq(orders.id, id)).returning()
  if (deleted.length === 0) {
    return c.json({ message: 'Order not found' }, 404)
  }
  return c.json({ message: 'Order deleted successfully' })
})

export default ordersRoute