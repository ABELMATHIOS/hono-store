import { Hono } from 'hono'
import categoriesRoute from './routes/categories'
import usersRoute from './routes/users'
import productsRoute from './routes/products'
import ordersRoute from './routes/orders'

const app = new Hono()

app.route('/categories', categoriesRoute)
app.route('/users', usersRoute)
app.route('/products', productsRoute)
app.route('/orders', ordersRoute)

app.get('/', (c) => {
  return c.text('Welcome to Hono Store!')
})

export default app