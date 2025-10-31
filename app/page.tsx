import { getAllProducts } from '@/lib/products'
import HomeGrid from '@/components/HomeGrid'

export const revalidate = false

export default async function Page() {
  const products = await getAllProducts()
  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-semibold">Products</h1>
      <HomeGrid products={products} />
    </div>
  )
}

