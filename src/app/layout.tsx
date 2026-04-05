import type { Metadata } from "next";
import Link from "next/link";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Mistry Supply Chain",
  description: "Supply chain management dashboard",
};

const navItems = [
  { href: "/", label: "Overview", icon: "🏠" },
  { href: "/inventory", label: "Inventory", icon: "📦" },
  { href: "/orders", label: "Orders", icon: "🧾" },
  { href: "/shipments", label: "Shipments", icon: "🚚" },
  { href: "/suppliers", label: "Suppliers", icon: "🤝" },
  { href: "/analytics", label: "Analytics", icon: "📊" },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-slate-950 text-slate-100`}>
        <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.16),transparent_30%),linear-gradient(180deg,#020617_0%,#0f172a_100%)]">
          <div className="mx-auto flex min-h-screen max-w-[1600px] flex-col md:flex-row">
            <aside className="hidden shrink-0 basis-[280px] flex-col border-r border-slate-800/70 bg-slate-950/95 px-6 py-8 backdrop-blur-xl md:flex">
              <div className="mb-10">
                <div className="mb-1 inline-flex rounded-2xl bg-sky-500/15 px-3 py-1 text-sm font-semibold uppercase tracking-[0.18em] text-sky-300">
                  Supply Chain
                </div>
                <h1 className="mt-4 text-3xl font-semibold text-white">Mistry Dashboard</h1>
                <p className="mt-3 text-sm leading-6 text-slate-400">
                  A fresh, user-friendly view of inventory, orders, shipments, suppliers, and analytics.
                </p>
              </div>

              <div className="space-y-2">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="group flex items-center gap-3 rounded-3xl border border-slate-800/90 bg-slate-900/80 px-4 py-3 text-sm font-medium text-slate-200 transition hover:border-sky-400/30 hover:bg-slate-900 hover:text-white"
                  >
                    <span className="text-base">{item.icon}</span>
                    <span>{item.label}</span>
                  </Link>
                ))}
              </div>

              <div className="mt-auto rounded-[2rem] border border-slate-800/80 bg-slate-900/70 p-5 shadow-[0_30px_80px_-30px_rgba(15,23,42,0.95)]">
                <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Today</p>
                <p className="mt-3 text-2xl font-semibold text-white">Pipeline</p>
                <p className="mt-3 text-sm leading-6 text-slate-400">
                  Monitor status, keep shipments moving, and react quickly to order changes.
                </p>
              </div>
            </aside>

            <main className="flex-1">
              <div className="sticky top-0 z-20 border-b border-slate-800/80 bg-slate-950/95 backdrop-blur-xl md:hidden">
                <div className="flex items-center justify-between px-4 py-4 sm:px-6">
                  <div>
                    <p className="text-xs uppercase tracking-[0.28em] text-sky-300">Mistry</p>
                    <h2 className="text-lg font-semibold text-white">Supply Chain</h2>
                  </div>
                  <div className="rounded-2xl bg-slate-900/85 px-3 py-2 text-sm text-slate-200 shadow-sm shadow-slate-950/20">
                    Multi-page dashboard
                  </div>
                </div>
                <div className="overflow-x-auto px-4 pb-4 sm:px-6">
                  <div className="flex gap-3">
                    {navItems.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="min-w-[110px] rounded-3xl border border-slate-800/90 bg-slate-900/80 px-4 py-3 text-center text-sm font-medium text-slate-200 transition hover:border-sky-400/40 hover:bg-slate-900"
                      >
                        <span className="block text-lg">{item.icon}</span>
                        <span>{item.label}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
              <div className="p-6 sm:p-8">{children}</div>
            </main>
          </div>
        </div>
      </body>
    </html>
  );
}
