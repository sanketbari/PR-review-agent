import type { InventoryItem } from '../../../types/supply'
import inventoryData from '../../../data/inventory.json'

type Props = { params: { id: string } }

export default function InventoryItemPage({ params }: Props) {
  const items: InventoryItem[] = inventoryData as InventoryItem[]
  const item = items.find((i) => i.id === params.id)

  if (!item) {
    return <div>Item not found</div>
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-2">{item.name}</h2>
      <dl className="grid grid-cols-2 gap-4 bg-white rounded-md p-4">
        <div>
          <dt className="text-xs text-gray-500">SKU</dt>
          <dd className="text-sm">{item.sku}</dd>
        </div>
        <div>
          <dt className="text-xs text-gray-500">Quantity</dt>
          <dd className="text-sm">{item.quantity}</dd>
        </div>
        <div>
          <dt className="text-xs text-gray-500">Warehouse</dt>
          <dd className="text-sm">{item.warehouse ?? '-'}</dd>
        </div>
        <div>
          <dt className="text-xs text-gray-500">Supplier</dt>
          <dd className="text-sm">{item.supplier ?? '-'}</dd>
        </div>
        <div>
          <dt className="text-xs text-gray-500">Reorder Point</dt>
          <dd className="text-sm">{item.reorderPoint ?? '-'}</dd>
        </div>
        <div>
          <dt className="text-xs text-gray-500">Unit Price</dt>
          <dd className="text-sm">{item.unitPrice ? `$${item.unitPrice}` : '-'}</dd>
        </div>
      </dl>
    </div>
  )
}
