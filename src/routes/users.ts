import { Hono } from 'hono'
import { db } from '../db'
import { users } from '../db/schema'
import { eq } from 'drizzle-orm'

const usersRoute = new Hono()

// CREATE - POST /users
usersRoute.post('/', async (c) => {
  const body = await c.req.json()
  const newUser = await db.insert(users).values({
    name: body.name,
    email: body.email,
    password: body.password
  }).returning()
  return c.json(newUser[0], 201)
})

// READ ALL - GET /users
usersRoute.get('/', async (c) => {
  const allUsers = await db.select().from(users)
  return c.json(allUsers)
})

// READ ONE - GET /users/:id
usersRoute.get('/:id', async (c) => {
  const id = Number(c.req.param('id'))
  const user = await db.select().from(users).where(eq(users.id, id))
  if (user.length === 0) {
    return c.json({ message: 'User not found' }, 404)
  }
  return c.json(user[0])
})

// UPDATE - PUT /users/:id
usersRoute.put('/:id', async (c) => {
  const id = Number(c.req.param('id'))
  const body = await c.req.json()
  const updated = await db.update(users).set({
    name: body.name,
    email: body.email,
    password: body.password
  }).where(eq(users.id, id)).returning()
  if (updated.length === 0) {
    return c.json({ message: 'User not found' }, 404)
  }
  return c.json(updated[0])
})

// DELETE - DELETE /users/:id
usersRoute.delete('/:id', async (c) => {
  const id = Number(c.req.param('id'))
  const deleted = await db.delete(users).where(eq(users.id, id)).returning()
  if (deleted.length === 0) {
    return c.json({ message: 'User not found' }, 404)
  }
  return c.json({ message: 'User deleted successfully' })
})

export default usersRoute