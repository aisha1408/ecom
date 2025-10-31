import { MongoClient, Db, Collection } from 'mongodb'
import { Product } from '@/types/product'

let client: MongoClient | null = null
let db: Db | null = null

export async function connectToDatabase() {
  if (db && client) return { client, db }
  const uri = process.env.MONGODB_URI
  if (!uri) return { client: null, db: null }
  const c = new MongoClient(uri)
  await c.connect()
  client = c
  db = c.db()
  return { client, db }
}

export async function getProductsCollection(): Promise<Collection<Product> | null> {
  const { db } = await connectToDatabase()
  if (!db) return null
  return db.collection<Product>('products')
}

