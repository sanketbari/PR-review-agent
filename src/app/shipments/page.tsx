import { shipmentsData } from "../lib/mock-data";

function statusClass(status: string) {
  if (status === "On track") return "bg-emerald-500/15 text-emerald-300";
  if (status === "Delayed") return "bg-amber-500/15 text-amber-300";
  if (status === "At risk") return "bg-rose-500/15 text-rose-300";
  return "bg-slate-700/70 text-slate-200";
}

export default function ShipmentsPage() {
  return (
    <main className="space-y-8">
      <section className="rounded-[2rem] border border-slate-800/90 bg-slate-900/80 p-6 shadow-[0_28px_80px_-34px_rgba(15,23,42,0.95)]">
        <p className="text-sm uppercase tracking-[0.2em] text-sky-300">Shipments</p>
        <h1 className="mt-3 text-3xl font-semibold text-white">Current logistics and route health</h1>
        <p className="mt-4 max-w-2xl text-slate-400">
          Keep an eye on shipment progress, ETA performance, and exceptions in transit.
        </p>
      </section>

      <section className="overflow-hidden rounded-[2rem] border border-slate-800/90 bg-slate-900/80 shadow-[0_28px_80px_-34px_rgba(15,23,42,0.95)]">
        <div className="overflow-x-auto">
          <table className="min-w-full border-separate border-spacing-0 text-left text-sm">
            <thead className="bg-slate-950/80 text-slate-400">
              <tr>
                <th className="px-6 py-4 font-semibold">Shipment</th>
                <th className="px-6 py-4 font-semibold">Route</th>
                <th className="px-6 py-4 font-semibold">ETA</th>
                <th className="px-6 py-4 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              {shipmentsData.map((shipment) => (
                <tr key={shipment.id} className="border-t border-slate-800/80">
                  <td className="px-6 py-5 text-slate-100">{shipment.id}</td>
                  <td className="px-6 py-5 text-slate-400">{shipment.route}</td>
                  <td className="px-6 py-5 text-slate-100">{shipment.eta}</td>
                  <td className="px-6 py-5">
                    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${statusClass(shipment.status)}`}>
                      {shipment.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
