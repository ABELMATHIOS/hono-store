import { Hono } from 'hono'
import { db } from '../db'
import { products } from '../db/schema'
import { eq } from 'drizzle-orm'

const productsRoute = new Hono()

// CREATE - POST /products
productsRoute.post('/', async (c) => {
  const body = await c.req.json()
  const newProduct = await db.insert(products).values({
    name: body.name,
    price: body.price,
    categoryId: body.categoryId
  }).returning()
  return c.json(newProduct[0], 201)
})

// READ ALL - GET /products
productsRoute.get('/', async (c) => {
  const allProducts = await db.select().from(products)
  return c.json(allProducts)
})

// READ ONE - GET /products/:id
productsRoute.get('/:id', async (c) => {
  const id = Number(c.req.param('id'))
  const product = await db.select().from(products).where(eq(products.id, id))
  if (product.length === 0) {
    return c.json({ message: 'Product not found' }, 404)
  }
  return c.json(product[0])
})

// UPDATE - PUT /products/:id
productsRoute.put('/:id', async (c) => {
  const id = Number(c.req.param('id'))
  const body = await c.req.json()
  const updated = await db.update(products).set({
    name: body.name,
    price: body.price,
    categoryId: body.categoryId
  }).where(eq(products.id, id)).returning()
  if (updated.length === 0) {
    return c.json({ message: 'Product not found' }, 404)
  }
  return c.json(updated[0])
})

// DELETE - DELETE /products/:id
productsRoute.delete('/:id', async (c) => {
  const id = Number(c.req.param('id'))
  const deleted = await db.delete(products).where(eq(products.id, id)).returning()
  if (deleted.length === 0) {
    return c.json({ message: 'Product not found' }, 404)
  }
  return c.json({ message: 'Product deleted successfully' })
})

export default productsRoute