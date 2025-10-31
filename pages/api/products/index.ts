import type { NextApiRequest, NextApiResponse } from 'next'
import { createProduct, getAllProducts } from '@/lib/products'
import { Product } from '@/types/product'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'GET') {
    try {
      const products = await getAllProducts()
      res.status(200).json(products)
    } catch (e) {
      res.status(500).json({ error: 'Failed to fetch products' })
    }
    return
  }
  if (req.method === 'POST') {
    try {
      const apiKey = req.headers['admin_api_key'] || req.headers['admin-api-key']
      if (apiKey !== process.env.ADMIN_API_KEY) {
        res.status(401).json({ error: 'Unauthorized' })
        return
      }
      const { name, slug, description, price, category, inventory } = req.body || {}
      if (!name || !slug || !description || typeof price !== 'number' || !category || typeof inventory !== 'number') {
        res.status(400).json({ error: 'Invalid payload' })
        return
      }
      const created = await createProduct({ name, slug, description, price, category, inventory })
      res.status(201).json(created as Product)
    } catch (e) {
      res.status(500).json({ error: 'Failed to create product' })
    }
    return
  }
  res.setHeader('Allow', ['GET', 'POST'])
  res.status(405).end('Method Not Allowed')
}

