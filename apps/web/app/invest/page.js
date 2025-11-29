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

export default function InvestPage() {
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
            Invest in Energy Assets
          </h1>
          <p className="text-lg text-slate-300 mb-12">
            Browse and invest in tokenized renewable energy infrastructure. 
            Your investment directly funds real projects around the world.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Solar Panel Card */}
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 hover:bg-white/15 transition-all cursor-pointer">
              <div className="text-4xl mb-4">☀️</div>
              <h3 className="text-xl font-semibold text-slate-50 mb-2">Solar Panels</h3>
              <p className="text-slate-400 text-sm mb-4">High-efficiency photovoltaic systems</p>
              <div className="flex justify-between items-center">
                <span className="text-purple-300 font-semibold">From 50 XRP</span>
                <span className="text-green-400 text-sm">+8.2% APY</span>
              </div>
            </div>

            {/* Battery Storage Card */}
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 hover:bg-white/15 transition-all cursor-pointer">
              <div className="text-4xl mb-4">🔋</div>
              <h3 className="text-xl font-semibold text-slate-50 mb-2">Battery Storage</h3>
              <p className="text-slate-400 text-sm mb-4">Grid-scale energy storage solutions</p>
              <div className="flex justify-between items-center">
                <span className="text-purple-300 font-semibold">From 100 XRP</span>
                <span className="text-green-400 text-sm">+6.5% APY</span>
              </div>
            </div>

            {/* Wind Turbine Card */}
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 hover:bg-white/15 transition-all cursor-pointer">
              <div className="text-4xl mb-4">💨</div>
              <h3 className="text-xl font-semibold text-slate-50 mb-2">Wind Turbines</h3>
              <p className="text-slate-400 text-sm mb-4">Onshore and offshore wind farms</p>
              <div className="flex justify-between items-center">
                <span className="text-purple-300 font-semibold">From 200 XRP</span>
                <span className="text-green-400 text-sm">+7.8% APY</span>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
