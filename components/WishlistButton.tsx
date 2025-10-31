'use client'
import { useState } from 'react'

export default function WishlistButton({ productId }: { productId: string }) {
  const [added, setAdded] = useState(false)
  return (
    <button onClick={() => setAdded(true)} disabled={added} className="rounded-md bg-indigo-600 px-3 py-2 text-sm font-medium text-white hover:bg-indigo-700">
      {added ? 'Added' : 'Add to Wishlist'}
    </button>
  )
}

