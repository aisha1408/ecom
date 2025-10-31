import { getAllProducts } from '@/lib/products'
import ProductCard from '@/components/ProductCard'
import WishlistButton from '@/components/WishlistButton'

export default async function Page() {
  const products = await getAllProducts()
  const recs = products.filter(p => p.inventory > 20)
  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-semibold">Recommendations</h1>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {recs.map(p => (
          <div key={p.id} className="space-y-3">
            <ProductCard product={p} />
            <WishlistButton productId={p.id} />
          </div>
        ))}
      </div>
    </div>
  )
}

