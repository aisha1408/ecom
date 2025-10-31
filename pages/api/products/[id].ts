import type { NextApiRequest, NextApiResponse } from 'next'
import { updateProductById, getProductBySlug } from '@/lib/products'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'GET') {
    try {
      const slug = req.query.id as string
      const product = await getProductBySlug(slug)
      if (!product) {
        res.status(404).json({ error: 'Not found' })
        return
      }
      res.status(200).json(product)
    } catch (e) {
      res.status(500).json({ error: 'Failed to fetch product' })
    }
    return
  }
  if (req.method === 'PUT') {
    try {
      const apiKey = req.headers['admin_api_key'] || req.headers['admin-api-key']
      if (apiKey !== process.env.ADMIN_API_KEY) {
        res.status(401).json({ error: 'Unauthorized' })
        return
      }
      const id = req.query.id as string
      const updates = req.body || {}
      const updated = await updateProductById(id, updates)
      if (!updated) {
        res.status(404).json({ error: 'Not found' })
        return
      }
      res.status(200).json(updated)
    } catch (e) {
      res.status(500).json({ error: 'Failed to update product' })
    }
    return
  }
  res.setHeader('Allow', ['GET', 'PUT'])
  res.status(405).end('Method Not Allowed')
}

