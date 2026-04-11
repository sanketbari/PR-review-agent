import type { InventoryItem } from '../../types/supply'
import inventoryData from '../../data/inventory.json'
import Link from 'next/link'

const items: InventoryItem[] = inventoryData as InventoryItem[]

export default function InventoryPage() {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Inventory</h2>
      <div className="overflow-hidden rounded-md border bg-white">
        <table className="min-w-full divide-y">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500">SKU</th>
              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500">Name</th>
              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500">Qty</th>
              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500">Warehouse</th>
              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500">Supplier</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {items.map((it) => (
              <tr key={it.id} className="hover:bg-gray-50">
                <td className="px-4 py-3 text-sm text-gray-700"><Link href={`/inventory/${it.id}`}>{it.sku}</Link></td>
                <td className="px-4 py-3 text-sm text-gray-700">{it.name}</td>
                <td className="px-4 py-3 text-sm text-gray-700">{it.quantity}</td>
                <td className="px-4 py-3 text-sm text-gray-700">{it.warehouse ?? '-'}</td>
                <td className="px-4 py-3 text-sm text-gray-700">{it.supplier ?? '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
