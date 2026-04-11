export interface InventoryItem {
  id: string
  name: string
  sku: string
  quantity: number
  warehouse?: string
  supplier?: string
  reorderPoint?: number
  unitPrice?: number
}
