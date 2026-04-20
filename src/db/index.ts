import { drizzle } from 'drizzle-orm/bun-sqlite'
import { Database } from 'bun:sqlite'
import * as schema from './schema'

// Create/connect to the SQLite database file
const sqlite = new Database('store.db')

// Create the Drizzle instance
export const db = drizzle(sqlite, { schema })