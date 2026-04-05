import { analyticsSeries, orderSummary, supplierSummary, topOrders, topProducts } from "../lib/mock-data";

function ChartBar({ value }: { value: number }) {
  return (
    <div className="flex h-2 w-full overflow-hidden rounded-full bg-slate-800">
      <div className="h-full bg-sky-400 transition-all duration-500" style={{ width: `${value}%` }} />
    </div>
  );
}

export default function AnalyticsPage() {
  return (
    <main className="space-y-8">
      <section className="rounded-[2rem] border border-slate-800/90 bg-slate-900/80 p-6 shadow-[0_28px_80px_-34px_rgba(15,23,42,0.95)]">
        <p className="text-sm uppercase tracking-[0.2em] text-sky-300">Analytics</p>
        <h1 className="mt-3 text-3xl font-semibold text-white">Data insights and performance charts</h1>
        <p className="mt-4 max-w-2xl text-slate-400">
          Visualize core supply chain trends and identify the strongest opportunities from your operations.
        </p>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1fr_0.9fr]">
        <div className="rounded-[2rem] border border-slate-800/90 bg-slate-900/80 p-6 shadow-[0_28px_80px_-34px_rgba(15,23,42,0.95)]">
          <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Stock trend</p>
          <h2 className="mt-3 text-2xl font-semibold text-white">Weekly availability growth</h2>
          <p className="mt-4 text-slate-400">A simple chart showing relative stock readiness over the past two weeks.</p>
          <div className="mt-8 grid gap-2">
            {analyticsSeries.map((value, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between text-sm text-slate-300">
                  <span>Day {index + 1}</span>
                  <span>{value}%</span>
                </div>
                <ChartBar value={value} />
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-[2rem] border border-slate-800/90 bg-slate-900/80 p-6 shadow-[0_28px_80px_-34px_rgba(15,23,42,0.95)]">
            <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Top products</p>
            <h2 className="mt-3 text-2xl font-semibold text-white">Most active SKUs</h2>
            <ul className="mt-6 space-y-4 text-sm text-slate-200">
              {topProducts.map((product) => (
                <li key={product.name} className="rounded-3xl bg-slate-950/70 p-4">
                  <div className="flex items-center justify-between gap-4">
                    <span>{product.name}</span>
                    <span className="font-semibold text-white">{product.units}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[2rem] border border-slate-800/90 bg-slate-900/80 p-6 shadow-[0_28px_80px_-34px_rgba(15,23,42,0.95)]">
            <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Order pulse</p>
            <h2 className="mt-3 text-2xl font-semibold text-white">Priority orders</h2>
            <ul className="mt-6 space-y-4 text-sm text-slate-200">
              {topOrders.map((order) => (
                <li key={order.order} className="rounded-3xl bg-slate-950/70 p-4">
                  <div className="flex items-center justify-between gap-4">
                    <span>{order.order}</span>
                    <span className="text-sky-300">{order.status}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}
