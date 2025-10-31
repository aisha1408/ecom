import { getAllProducts, getProductBySlug } from '@/lib/products'
import { formatInr } from '@/lib/currency'

export const revalidate = 60

export async function generateStaticParams() {
  const products = await getAllProducts()
  return products.map(p => ({ slug: p.slug }))
}

export default async function Page({ params }: { params: { slug: string } }) {
  const product = await getProductBySlug(params.slug)
  if (!product) return null
  return (
    <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
      <div>
        <div className="aspect-square w-full rounded-lg bg-slate-100" />
      </div>
      <div className="space-y-4">
        <h1 className="text-2xl font-semibold">{product.name}</h1>
        <div className="text-primary-700 text-xl font-semibold">{formatInr(product.price)}</div>
        <p className="text-slate-700">{product.description}</p>
        <div className="grid grid-cols-2 gap-2 text-sm">
          <div className="rounded-md border p-3"><span className="text-slate-500">Category</span><div className="font-medium">{product.category}</div></div>
          <div className="rounded-md border p-3"><span className="text-slate-500">Inventory</span><div className="font-medium">{product.inventory}</div></div>
          <div className="rounded-md border p-3 col-span-2"><span className="text-slate-500">Last Updated</span><div className="font-medium">{new Date(product.lastUpdated).toLocaleString()}</div></div>
        </div>
        <button className="rounded-md bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700">Add to Cart</button>
      </div>
    </div>
  )
}

