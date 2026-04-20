import { Hono } from 'hono'
import { db } from '../db'
import { categories } from '../db/schema'
import { eq } from 'drizzle-orm'

const categoriesRoute = new Hono()

// CREATE - POST /categories
categoriesRoute.post('/', async (c) => {
  const body = await c.req.json()
  const newCategory = await db.insert(categories).values({
    name: body.name
  }).returning()
  return c.json(newCategory[0], 201)
})

// READ ALL - GET /categories
categoriesRoute.get('/', async (c) => {
  const allCategories = await db.select().from(categories)
  return c.json(allCategories)
})

// READ ONE - GET /categories/:id
categoriesRoute.get('/:id', async (c) => {
  const id = Number(c.req.param('id'))
  const category = await db.select().from(categories).where(eq(categories.id, id))
  if (category.length === 0) {
    return c.json({ message: 'Category not found' }, 404)
  }
  return c.json(category[0])
})

// UPDATE - PUT /categories/:id
categoriesRoute.put('/:id', async (c) => {
  const id = Number(c.req.param('id'))
  const body = await c.req.json()
  const updated = await db.update(categories).set({
    name: body.name
  }).where(eq(categories.id, id)).returning()
  if (updated.length === 0) {
    return c.json({ message: 'Category not found' }, 404)
  }
  return c.json(updated[0])
})

// DELETE - DELETE /categories/:id
categoriesRoute.delete('/:id', async (c) => {
  const id = Number(c.req.param('id'))
  const deleted = await db.delete(categories).where(eq(categories.id, id)).returning()
  if (deleted.length === 0) {
    return c.json({ message: 'Category not found' }, 404)
  }
  return c.json({ message: 'Category deleted successfully' })
})

export default categoriesRoute