import Link from 'next/link'
import { Product } from '@/types/product'
import { formatInr } from '@/lib/currency'

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="rounded-lg border bg-white p-4 hover:shadow-md transition-shadow">
      <div className="aspect-square w-full rounded-md bg-slate-100 mb-4" />
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="text-sm font-medium text-slate-800">{product.name}</h3>
          <p className="text-xs text-slate-500">{product.category}</p>
        </div>
        <span className="text-sm font-semibold text-primary-700">{formatInr(product.price)}</span>
      </div>
      <Link href={`/products/${product.slug}`} className="mt-4 inline-flex w-full items-center justify-center rounded-md bg-primary-600 px-3 py-2 text-sm font-medium text-white hover:bg-primary-700">
        View
      </Link>
    </div>
  )
}

