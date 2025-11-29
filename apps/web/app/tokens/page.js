"use client";

import dynamic from "next/dynamic";

const Iridescence = dynamic(() => import("../../components/Iridescence"), { 
  ssr: false,
  loading: () => <div className="fixed inset-0 bg-black z-0" />
});
const CardNav = dynamic(() => import("../../components/CardNav"), { ssr: false });

const navItems = [
  { label: "Invest", href: "/invest", bgColor: "#0D0716", textColor: "#fff" },
  { label: "Marketplace", href: "/marketplace", bgColor: "#170D27", textColor: "#fff" },
  { label: "RWA Tokens", href: "/tokens", bgColor: "#271E37", textColor: "#fff" },
];

export default function TokensPage() {
  return (
    <div className="min-h-screen relative">
      <div className="fixed inset-0 z-0">
        <Iridescence
          color={[0.5, 0.6, 0.8]}
          speed={0.8}
          amplitude={0.1}
          mouseReact={true}
        />
      </div>

      <CardNav items={navItems} ease="power3.out" className="z-50" />

      <main className="relative z-10 container mx-auto px-4 pb-16 pt-32">
        <section className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-50 mb-8">
            My RWA Tokens
          </h1>
          <p className="text-lg text-slate-300 mb-12">
            View and manage your tokenized energy asset portfolio.
            Each token represents real ownership of physical infrastructure.
          </p>

          {/* Portfolio Summary */}
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 mb-8">
            <h2 className="text-xl font-semibold text-slate-50 mb-4">Portfolio Summary</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <p className="text-slate-400 text-sm">Total Value</p>
                <p className="text-2xl font-bold text-slate-50">0 XRP</p>
              </div>
              <div>
                <p className="text-slate-400 text-sm">Total Tokens</p>
                <p className="text-2xl font-bold text-slate-50">0</p>
              </div>
              <div>
                <p className="text-slate-400 text-sm">Energy Generated</p>
                <p className="text-2xl font-bold text-green-400">0 kWh</p>
              </div>
              <div>
                <p className="text-slate-400 text-sm">Earnings</p>
                <p className="text-2xl font-bold text-purple-300">0 XRP</p>
              </div>
            </div>
          </div>

          {/* Empty State */}
          <div className="bg-white/5 backdrop-blur-md rounded-xl p-12 border border-white/10 text-center">
            <div className="text-6xl mb-4">🪙</div>
            <h3 className="text-xl font-semibold text-slate-50 mb-2">No tokens yet</h3>
            <p className="text-slate-400 mb-6">
              Connect your wallet and start investing to receive RWA tokens.
            </p>
            <a 
              href="/invest" 
              className="inline-block bg-purple-500 hover:bg-purple-600 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
            >
              Start Investing
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}
