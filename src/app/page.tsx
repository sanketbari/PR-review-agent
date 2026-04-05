import Link from "next/link";
import { analyticsSeries, inventorySummary, kpiMetrics, orderSummary, supplierSummary, topOrders, topProducts } from "./lib/mock-data";

function MetricCard({ title, value, note, icon }: { title: string; value: string; note: string; icon: string }) {
  return (
    <div className="rounded-[2rem] border border-slate-800/90 bg-slate-900/80 p-6 shadow-[0_24px_80px_-36px_rgba(15,23,42,0.9)] backdrop-blur-xl transition hover:shadow-slate-950/40">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-slate-400">{title}</p>
          <p className="mt-4 text-3xl font-semibold text-white">{value}</p>
        </div>
        <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-sky-500/15 text-xl">{icon}</div>
      </div>
      <p className="mt-4 text-sm leading-6 text-slate-400">{note}</p>
    </div>
  );
}

function SummaryCard({ label, value, detail }: { label: string; value: string; detail: string }) {
  return (
    <div className="rounded-3xl border border-slate-800/90 bg-slate-900/80 p-5 shadow-[0_20px_60px_-24px_rgba(15,23,42,0.9)]">
      <p className="text-sm uppercase tracking-[0.22em] text-slate-500">{label}</p>
      <p className="mt-3 text-3xl font-semibold text-white">{value}</p>
      <p className="mt-2 text-sm text-slate-400">{detail}</p>
    </div>
  );
}

function Sparkline({ values }: { values: number[] }) {
  return (
    <div className="mt-6 flex items-end gap-2">
      {values.map((value, index) => (
        <div
          key={index}
          className="rounded-full bg-sky-400 transition-all duration-300"
          style={{ width: 10, height: `${Math.max(10, value / 2)}px` }}
        />
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <main className="space-y-8">
      <section className="rounded-[2rem] border border-slate-800/90 bg-slate-900/80 p-6 shadow-[0_30px_80px_-30px_rgba(15,23,42,0.95)] backdrop-blur-xl">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="mb-3 text-sm uppercase tracking-[0.28em] text-sky-300">Overview</p>
            <h1 className="text-4xl font-semibold text-white sm:text-5xl">Supply chain snapshot</h1>
            <p className="mt-4 text-slate-400 sm:text-lg">
              Smart operational insights for inventory, orders, shipments, suppliers, and analytics.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:flex lg:items-center lg:justify-end">
            <Link
              href="/inventory"
              className="rounded-3xl bg-sky-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
            >
              View inventory
            </Link>
            <Link
              href="/orders"
              className="rounded-3xl border border-slate-700 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-sky-400"
            >
              Review orders
            </Link>
          </div>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[repeat(4,minmax(0,1fr))]">
        {kpiMetrics.map((metric) => (
          <MetricCard key={metric.title} title={metric.title} value={metric.value} note={metric.note} icon={metric.icon} />
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-[2fr_1fr]">
        <div className="rounded-[2rem] border border-slate-800/90 bg-slate-900/80 p-6 shadow-[0_30px_80px_-30px_rgba(15,23,42,0.95)]">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Strength indicators</p>
              <h2 className="mt-4 text-2xl font-semibold text-white">Performance overview</h2>
            </div>
            <span className="rounded-full bg-slate-800/70 px-4 py-2 text-sm text-slate-200">Live mock data</span>
          </div>

          <div className="mt-8 space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              {orderSummary.map((item) => (
                <SummaryCard key={item.label} label={item.label} value={item.value} detail={item.detail} />
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-[2rem] border border-slate-800/90 bg-slate-900/80 p-6 shadow-[0_30px_80px_-30px_rgba(15,23,42,0.95)]">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Inventory health</p>
              <h2 className="mt-3 text-2xl font-semibold text-white">Stock readiness</h2>
            </div>
          </div>
          <div className="mt-6 space-y-4">
            {inventorySummary.map((item) => (
              <div key={item.label} className="rounded-3xl bg-slate-950/70 px-4 py-4">
                <div className="flex items-center justify-between gap-4">
                  <p className="font-medium text-slate-100">{item.label}</p>
                  <span className="text-sm text-slate-400">{item.value}</span>
                </div>
                <p className="mt-2 text-sm text-slate-500">{item.detail}</p>
              </div>
            ))}
          </div>
          <Sparkline values={analyticsSeries} />
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-[2rem] border border-slate-800/90 bg-slate-900/80 p-6 shadow-[0_30px_80px_-30px_rgba(15,23,42,0.95)]">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Fast insights</p>
              <h2 className="mt-3 text-2xl font-semibold text-white">Top orders & products</h2>
            </div>
            <Link
              href="/analytics"
              className="rounded-full border border-slate-700 px-4 py-2 text-sm text-slate-200 transition hover:border-sky-400"
            >
              Explore analytics
            </Link>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl bg-slate-950/70 p-4">
              <p className="text-sm text-slate-400">Highest volume SKUs</p>
              <ul className="mt-4 space-y-3 text-sm text-slate-200">
                {topProducts.map((product) => (
                  <li key={product.name} className="flex items-center justify-between">
                    <span>{product.name}</span>
                    <span className="font-semibold text-white">{product.units} units</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl bg-slate-950/70 p-4">
              <p className="text-sm text-slate-400">Urgent orders</p>
              <ul className="mt-4 space-y-3 text-sm text-slate-200">
                {topOrders.map((order) => (
                  <li key={order.order} className="flex items-center justify-between">
                    <span>{order.order}</span>
                    <span className="text-sky-300">{order.status}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="rounded-[2rem] border border-slate-800/90 bg-slate-900/80 p-6 shadow-[0_30px_80px_-30px_rgba(15,23,42,0.95)]">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Supplier view</p>
              <h2 className="mt-3 text-2xl font-semibold text-white">Team readiness</h2>
            </div>
          </div>
          <div className="mt-6 space-y-4">
            {supplierSummary.map((item) => (
              <div key={item.label} className="rounded-3xl bg-slate-950/70 px-4 py-4">
                <div className="flex items-center justify-between gap-4">
                  <p className="font-medium text-slate-100">{item.label}</p>
                  <span className="text-sm text-slate-400">{item.value}</span>
                </div>
                <p className="mt-2 text-sm text-slate-500">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
