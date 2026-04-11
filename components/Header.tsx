import Link from 'next/link'

export default function Header() {
  return (
    <header className="border-b bg-white">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="text-lg font-semibold">MistryApp</Link>
        <nav className="space-x-4">
          <Link href="/inventory" className="text-sm text-gray-700">Inventory</Link>
          <Link href="/orders" className="text-sm text-gray-700">Orders</Link>
          <Link href="/suppliers" className="text-sm text-gray-700">Suppliers</Link>
        </nav>
      </div>
    </header>
  )
}
