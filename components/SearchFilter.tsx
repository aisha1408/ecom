'use client'
import { useMemo } from 'react'

export default function SearchFilter({ query, setQuery, category, setCategory, categories }: { query: string; setQuery: (v: string) => void; category: string; setCategory: (v: string) => void; categories: string[] }) {
  const uniqueCategories = useMemo(() => ['All', ...Array.from(new Set(categories))], [categories])
  return (
    <div className="flex flex-col gap-3 md:flex-row md:items-center">
      <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search products" className="w-full rounded-md border px-3 py-2 md:max-w-sm" />
      <select value={category} onChange={e => setCategory(e.target.value)} className="w-full rounded-md border px-3 py-2 md:w-48">
        {uniqueCategories.map(c => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>
    </div>
  )
}

