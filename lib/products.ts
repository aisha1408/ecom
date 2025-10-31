import { readFile, writeFile } from 'fs/promises'
import path from 'path'
import { randomUUID } from 'crypto'
import { Product } from '@/types/product'
import { getProductsCollection } from '@/lib/db'

function dataFilePath() {
  return path.join(process.cwd(), 'data', 'products.json')
}

export async function getAllProducts(): Promise<Product[]> {
  const col = await getProductsCollection()
  if (col) {
    const docs = await col.find({}).toArray()
    return docs.map(d => ({ ...d, id: d.id || String(d._id) })) as Product[]
  }
  const file = await readFile(dataFilePath(), 'utf-8')
  return JSON.parse(file) as Product[]
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const col = await getProductsCollection()
  if (col) {
    const doc = await col.findOne({ slug })
    if (!doc) return null
    return { ...doc, id: (doc as any).id || String((doc as any)._id) } as Product
  }
  const all = await getAllProducts()
  return all.find(p => p.slug === slug) || null
}

export async function createProduct(input: Omit<Product, 'id' | 'lastUpdated'>): Promise<Product> {
  const now = new Date().toISOString()
  const product: Product = { ...input, id: randomUUID(), lastUpdated: now }
  const col = await getProductsCollection()
  if (col) {
    const { insertedId } = await col.insertOne({ ...product })
    return { ...product, id: String(insertedId) }
  }
  const all = await getAllProducts()
  const next = [...all, product]
  await writeFile(dataFilePath(), JSON.stringify(next, null, 2))
  return product
}

export async function updateProductById(id: string, updates: Partial<Omit<Product, 'id' | 'lastUpdated'>>): Promise<Product | null> {
  const now = new Date().toISOString()
  const col = await getProductsCollection()
  if (col) {
    const res = await col.findOneAndUpdate({ id }, { $set: { ...updates, lastUpdated: now } }, { returnDocument: 'after' })
    return res.value ? (res.value as Product) : null
  }
  const all = await getAllProducts()
  const idx = all.findIndex(p => p.id === id)
  if (idx === -1) return null
  const updated = { ...all[idx], ...updates, lastUpdated: now }
  const next = [...all]
  next[idx] = updated
  await writeFile(dataFilePath(), JSON.stringify(next, null, 2))
  return updated
}

