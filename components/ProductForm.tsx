'use client'
import { useState, FormEvent } from 'react'
import { Product } from '@/types/product'

type Values = {
  name: string
  slug: string
  description: string
  price: string
  category: string
  inventory: string
}

export default function ProductForm({ initialValues, onSubmit, loading }: { initialValues?: Partial<Product>; onSubmit: (values: Omit<Product, 'id' | 'lastUpdated'>) => Promise<void>; loading?: boolean }) {
  const [values, setValues] = useState<Values>({
    name: initialValues?.name || '',
    slug: initialValues?.slug || '',
    description: initialValues?.description || '',
    price: initialValues?.price !== undefined ? String(initialValues.price) : '',
    category: initialValues?.category || '',
    inventory: initialValues?.inventory !== undefined ? String(initialValues.inventory) : ''
  })
  const [error, setError] = useState('')

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = e.target
    setValues(v => ({ ...v, [name]: value }))
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError('')
    const price = Number(values.price)
    const inventory = Number(values.inventory)
    if (!values.name || !values.slug || !values.description || !values.category || Number.isNaN(price) || Number.isNaN(inventory)) {
      setError('All fields are required and must be valid')
      return
    }
    await onSubmit({ name: values.name, slug: values.slug, description: values.description, price, category: values.category, inventory })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error ? <div className="rounded-md bg-red-50 p-2 text-sm text-red-700">{error}</div> : null}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="space-y-1">
          <label className="text-sm">Name</label>
          <input name="name" value={values.name} onChange={handleChange} className="w-full rounded-md border px-3 py-2" />
        </div>
        <div className="space-y-1">
          <label className="text-sm">Slug</label>
          <input name="slug" value={values.slug} onChange={handleChange} className="w-full rounded-md border px-3 py-2" />
        </div>
        <div className="space-y-1 md:col-span-2">
          <label className="text-sm">Description</label>
          <textarea name="description" value={values.description} onChange={handleChange} className="w-full rounded-md border px-3 py-2" rows={3} />
        </div>
        <div className="space-y-1">
          <label className="text-sm">Price</label>
          <input name="price" value={values.price} onChange={handleChange} className="w-full rounded-md border px-3 py-2" />
        </div>
        <div className="space-y-1">
          <label className="text-sm">Category</label>
          <input name="category" value={values.category} onChange={handleChange} className="w-full rounded-md border px-3 py-2" />
        </div>
        <div className="space-y-1">
          <label className="text-sm">Inventory</label>
          <input name="inventory" value={values.inventory} onChange={handleChange} className="w-full rounded-md border px-3 py-2" />
        </div>
      </div>
      <button disabled={loading} className="rounded-md bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700">{loading ? 'Saving...' : 'Save'}</button>
    </form>
  )
}

