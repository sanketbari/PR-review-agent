import Link from 'next/link'

export default function Home() {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-2">Welcome to MistryApp — Supply Chain</h2>
      <p className="text-sm text-gray-600">A small demo app with dummy data for inventory and orders.</p>
      <div className="mt-6">
        <Link href="/inventory" className="inline-block px-4 py-2 rounded bg-indigo-600 text-white">View Inventory</Link>
      </div>
    </div>
  )
}
