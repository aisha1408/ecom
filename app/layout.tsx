import Link from 'next/link'
import './globals.css'
import { ReactNode } from 'react'

export const metadata = {
  title: 'allways',
  description: 'Modern minimal e-commerce for India'
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-slate-900">
        <header className="border-b bg-white">
          <div className="mx-auto max-w-7xl px-4 py-4 flex items-center justify-between">
            <Link href="/" className="text-3xl font-bold text-primary-700">allways</Link>
            <nav className="flex items-center gap-6 text-sm">
              <Link href="/" className="hover:text-primary-700">Home</Link>
              <Link href="/recommendations" className="hover:text-primary-700">Recommendations</Link>
              <Link href="/dashboard" className="hover:text-primary-700">Dashboard</Link>
              <Link href="/admin" className="hover:text-primary-700">Admin</Link>
            </nav>
          </div>
        </header>
        <main className="mx-auto max-w-7xl px-4 py-8">{children}</main>
      </body>
    </html>
  )
}

