export const kpiMetrics = [
  {
    title: "Inventory Availability",
    value: "92%",
    note: "Core stock levels remain stable across warehouses.",
    icon: "📦",
  },
  {
    title: "On-time Shipments",
    value: "87%",
    note: "Most shipments are arriving within the expected window.",
    icon: "🚚",
  },
  {
    title: "Order Fulfillment",
    value: "78%",
    note: "Orders are being processed quickly with optimized flow.",
    icon: "🧾",
  },
  {
    title: "Supplier Reliability",
    value: "95%",
    note: "Trusted suppliers are delivering with strong consistency.",
    icon: "🤝",
  },
];

export const inventorySummary = [
  { label: "SKUs in stock", value: "3,420", detail: "Up 8% from last week." },
  { label: "Replenishment needed", value: "190", detail: "Items that require reorder soon." },
  { label: "Warehouse capacity", value: "74%", detail: "Utilization is within safe range." },
];

export const orderSummary = [
  { label: "Open orders", value: "136", detail: "Awaiting packing or fulfillment." },
  { label: "Priority shipments", value: "23", detail: "Orders flagged for expedited delivery." },
  { label: "Returned items", value: "8", detail: "Return requests processed today." },
];

export const supplierSummary = [
  { label: "Preferred suppliers", value: "12", detail: "High-performance partners active now." },
  { label: "Delivery windows", value: "98%", detail: "Supplier deadlines met on time." },
];

export const inventoryData = [
  { product: "Warehouse Widget", sku: "WH-4312", stock: 1820, status: "Healthy", reorder: "No" },
  { product: "Transit Harness", sku: "TR-2201", stock: 360, status: "Low", reorder: "Soon" },
  { product: "Packaging Roll", sku: "PK-1125", stock: 5400, status: "Surplus", reorder: "No" },
  { product: "Control Valve", sku: "CV-9981", stock: 125, status: "Critical", reorder: "Yes" },
  { product: "Power Adapter", sku: "PA-7763", stock: 710, status: "Healthy", reorder: "No" },
];

export const ordersData = [
  { order: "ORD-10284", customer: "Global Retail", status: "Confirmed", due: "2 days", amount: "$18,200" },
  { order: "ORD-10291", customer: "Apex Logistics", status: "Ready", due: "Today", amount: "$9,450" },
  { order: "ORD-10307", customer: "Marketpoint", status: "Picking", due: "1 day", amount: "$6,980" },
  { order: "ORD-10325", customer: "Tera Foods", status: "Delayed", due: "3 days", amount: "$12,350" },
  { order: "ORD-10348", customer: "Vertex Supply", status: "Confirmed", due: "4 days", amount: "$22,710" },
];

export const shipmentsData = [
  { id: "SHP-3081", route: "Shanghai → Rotterdam", eta: "18h", status: "On track" },
  { id: "SHP-3110", route: "Los Angeles → Chicago", eta: "12h", status: "Delayed" },
  { id: "SHP-3153", route: "Munich → Barcelona", eta: "7h", status: "On track" },
  { id: "SHP-3178", route: "Buenos Aires → Miami", eta: "26h", status: "At risk" },
];

export const suppliersData = [
  { name: "Nordic Components", rating: "4.9", category: "Hardware", leadTime: "3-4 days" },
  { name: "Blue Ribbon Logistics", rating: "4.8", category: "Transport", leadTime: "1-2 days" },
  { name: "Cascade Packaging", rating: "4.7", category: "Packaging", leadTime: "2-3 days" },
  { name: "Skyline Electronics", rating: "4.6", category: "Electronics", leadTime: "5-6 days" },
];

export const topProducts = [
  { name: "Distribution Panel", units: 1_420 },
  { name: "Rapid Seal Kit", units: 1_080 },
  { name: "Motion Sensor", units: 840 },
];

export const topOrders = [
  { order: "ORD-10291", status: "Ready" },
  { order: "ORD-10307", status: "Picking" },
  { order: "ORD-10348", status: "Confirmed" },
];

export const analyticsSeries = [16, 24, 34, 29, 42, 37, 53, 48, 60, 65, 57, 68];
