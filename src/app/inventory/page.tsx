import { inventoryData } from "../lib/mock-data";

function statusClass(status: string) {
  if (status === "Healthy") return "bg-emerald-500/15 text-emerald-300";
  if (status === "Surplus") return "bg-cyan-500/15 text-cyan-300";
  if (status === "Low") return "bg-amber-500/15 text-amber-300";
  if (status === "Critical") return "bg-rose-500/15 text-rose-300";
  return "bg-slate-700/70 text-slate-200";
}

export default function InventoryPage() {
  return (
    <main className="space-y-8">
      <section className="rounded-[2rem] border border-slate-800/90 bg-slate-900/80 p-6 shadow-[0_28px_80px_-34px_rgba(15,23,42,0.95)]">
        <p className="text-sm uppercase tracking-[0.2em] text-sky-300">Inventory</p>
        <h1 className="mt-3 text-3xl font-semibold text-white">Stock and replenishment</h1>
        <p className="mt-4 max-w-2xl text-slate-400">
          Track SKU status, stock levels, and reorder recommendations across the supply network.
        </p>
      </section>

      <section className="overflow-hidden rounded-[2rem] border border-slate-800/90 bg-slate-900/80 shadow-[0_28px_80px_-34px_rgba(15,23,42,0.95)]">
        <div className="overflow-x-auto">
          <table className="min-w-full border-separate border-spacing-0 text-left text-sm">
            <thead className="bg-slate-950/80 text-slate-400">
              <tr>
                <th className="px-6 py-4 font-semibold">Product</th>
                <th className="px-6 py-4 font-semibold">SKU</th>
                <th className="px-6 py-4 font-semibold">Stock</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 font-semibold">Reorder</th>
              </tr>
            </thead>
            <tbody>
              {inventoryData.map((item) => (
                <tr key={item.sku} className="border-t border-slate-800/80">
                  <td className="px-6 py-5 text-slate-100">{item.product}</td>
                  <td className="px-6 py-5 text-slate-400">{item.sku}</td>
                  <td className="px-6 py-5 text-slate-100">{item.stock}</td>
                  <td className="px-6 py-5">
                    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${statusClass(item.status)}`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="px-6 py-5 text-slate-100">{item.reorder}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
