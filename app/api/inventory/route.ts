import { NextResponse } from 'next/server'
import inventoryData from '../../../data/inventory.json'

export async function GET() {
  return NextResponse.json(inventoryData)
}
