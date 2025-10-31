'use client'
import { useEffect, useMemo, useState } from 'react'
import ProductForm from '@/components/ProductForm'
import { Product } from '@/types/product'
import { formatInr } from '@/lib/currency'

export default function Page() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(false)
  const [apiKey, setApiKey] = useState('')
  const [editing, setEditing] = useState<Product | null>(null)
  const [error, setError] = useState('')

  async function load() {
    setError('')
    try {
      const res = await fetch('/api/products')
      const data = await res.json()
      setProducts(data)
    } catch (e) {
      setError('Failed to load products')
    }
  }

  useEffect(() => {
    load()
  }, [])

  async function create(values: Omit<Product, 'id' | 'lastUpdated'>) {
    setLoading(true)
    setError('')
    try {
      const res = await fetch('/api/products', { method: 'POST', headers: { 'Content-Type': 'application/json', 'ADMIN_API_KEY': apiKey }, body: JSON.stringify(values) })
      if (!res.ok) throw new Error('')
      await load()
    } catch (e) {
      setError('Failed to create product')
    } finally {
      setLoading(false)
    }
  }

  async function update(values: Omit<Product, 'id' | 'lastUpdated'>) {
    if (!editing) return
    setLoading(true)
    setError('')
    try {
      const res = await fetch(`/api/products/${editing.id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json', 'ADMIN_API_KEY': apiKey }, body: JSON.stringify(values) })
      if (!res.ok) throw new Error('')
      setEditing(null)
      await load()
    } catch (e) {
      setError('Failed to update product')
    } finally {
      setLoading(false)
    }
  }

  const list = useMemo(() => products.sort((a, b) => a.name.localeCompare(b.name)), [products])

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-semibold">Admin</h1>
      <div className="rounded-lg border p-4 space-y-3">
        <div className="space-y-1">
          <label className="text-sm">Admin API Key</label>
          <input value={apiKey} onChange={e => setApiKey(e.target.value)} className="w-full rounded-md border px-3 py-2" placeholder="Enter ADMIN_API_KEY" />
        </div>
      </div>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <div className="space-y-4">
          <h2 className="text-lg font-semibold">{editing ? 'Edit Product' : 'Add Product'}</h2>
          <ProductForm initialValues={editing || undefined} onSubmit={editing ? update : create} loading={loading} />
          {error ? <div className="rounded-md bg-red-50 p-2 text-sm text-red-700">{error}</div> : null}
        </div>
        <div className="space-y-4">
          <h2 className="text-lg font-semibold">Products</h2>
          <div className="grid grid-cols-1 gap-3">
            {list.map(p => (
              <div key={p.id} className="flex items-center justify-between rounded-lg border p-3">
                <div>
                  <div className="font-medium">{p.name}</div>
                  <div className="text-xs text-slate-500">{p.category} • {formatInr(p.price)} • {p.inventory}</div>
                </div>
                <button onClick={() => setEditing(p)} className="rounded-md bg-slate-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-slate-700">Edit</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

