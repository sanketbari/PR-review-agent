import { suppliersData } from "../lib/mock-data";

export default function SuppliersPage() {
  return (
    <main className="space-y-8">
      <section className="rounded-[2rem] border border-slate-800/90 bg-slate-900/80 p-6 shadow-[0_28px_80px_-34px_rgba(15,23,42,0.95)]">
        <p className="text-sm uppercase tracking-[0.2em] text-sky-300">Suppliers</p>
        <h1 className="mt-3 text-3xl font-semibold text-white">Partner performance and lead time</h1>
        <p className="mt-4 max-w-2xl text-slate-400">
          Review supplier performance metrics and supplier categories for proactive sourcing decisions.
        </p>
      </section>

      <section className="rounded-[2rem] border border-slate-800/90 bg-slate-900/80 p-6 shadow-[0_28px_80px_-34px_rgba(15,23,42,0.95)]">
        <div className="grid gap-4 md:grid-cols-2">
          {suppliersData.map((supplier) => (
            <div key={supplier.name} className="rounded-3xl border border-slate-800/90 bg-slate-950/75 p-5">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-lg font-semibold text-white">{supplier.name}</p>
                  <p className="mt-1 text-sm text-slate-400">{supplier.category}</p>
                </div>
                <span className="rounded-full bg-slate-900/70 px-3 py-1 text-sm text-slate-200">{supplier.rating} ★</span>
              </div>
              <div className="mt-4 rounded-3xl bg-slate-900/60 px-4 py-4 text-sm text-slate-300">
                <p>Lead time: <span className="font-semibold text-white">{supplier.leadTime}</span></p>
                <p className="mt-2 text-slate-400">Reliable supplies with transparent scheduling.</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
