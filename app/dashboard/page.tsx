import { getAllProducts } from '@/lib/products'
import { formatInr } from '@/lib/currency'

export const dynamic = 'force-dynamic'

export default async function Page() {
  const products = await getAllProducts()
  const totalProducts = products.length
  const lowStock = products.filter(p => p.inventory < 10).length
  const totalValue = products.reduce((sum, p) => sum + p.price * p.inventory, 0)
  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-semibold">Inventory Dashboard</h1>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-lg border bg-white p-4"><div className="text-sm text-slate-500">Total Products</div><div className="text-2xl font-semibold">{totalProducts}</div></div>
        <div className="rounded-lg border bg-white p-4"><div className="text-sm text-slate-500">Low Stock</div><div className="text-2xl font-semibold">{lowStock}</div></div>
        <div className="rounded-lg border bg-white p-4"><div className="text-sm text-slate-500">Total Value</div><div className="text-2xl font-semibold">{formatInr(totalValue)}</div></div>
      </div>
      <div className="rounded-lg border bg-white">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-slate-600">
              <tr>
                <th className="px-4 py-2 text-left">Name</th>
                <th className="px-4 py-2 text-left">Category</th>
                <th className="px-4 py-2 text-right">Price</th>
                <th className="px-4 py-2 text-right">Inventory</th>
                <th className="px-4 py-2 text-left">Last Updated</th>
              </tr>
            </thead>
            <tbody>
              {products.map(p => (
                <tr key={p.id} className="border-t">
                  <td className="px-4 py-2">{p.name}</td>
                  <td className="px-4 py-2">{p.category}</td>
                  <td className="px-4 py-2 text-right">{formatInr(p.price)}</td>
                  <td className="px-4 py-2 text-right">{p.inventory}</td>
                  <td className="px-4 py-2">{new Date(p.lastUpdated).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

