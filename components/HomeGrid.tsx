'use client'
import { useState } from 'react'
import { Product } from '@/types/product'
import ProductCard from '@/components/ProductCard'
import SearchFilter from '@/components/SearchFilter'

export default function HomeGrid({ products }: { products: Product[] }) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const categories = products.map(p => p.category)
  const filtered = products.filter(p => {
    const m1 = p.name.toLowerCase().includes(query.toLowerCase()) || p.description.toLowerCase().includes(query.toLowerCase())
    const m2 = category === 'All' || p.category === category
    return m1 && m2
  })
  return (
    <div className="space-y-6">
      <SearchFilter query={query} setQuery={setQuery} category={category} setCategory={setCategory} categories={categories} />
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filtered.map(p => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  )
}

