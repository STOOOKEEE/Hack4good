"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { FaSolarPanel, FaBatteryFull, FaWind, FaBolt } from "react-icons/fa";
import { useWallet } from "./providers/WalletProvider";

const PixelCard = dynamic(() => import("./PixelCard"), { ssr: false });

// Simulated production data - in production, fetch from XRPL
const MOCK_IMPACT = {
  totalInvestments: 1250,
  solarPanels: 847,
  energyProduced: 127050, // kWh
  batteries: 156,
  windTurbines: 42,
  co2Avoided: 63525, // kg
};

export function ImpactDashboard() {
  const { isConnected } = useWallet();
  const [impact, setImpact] = useState(MOCK_IMPACT);
  const [animatedValues, setAnimatedValues] = useState({
    solarPanels: 0,
    energyProduced: 0,
    batteries: 0,
  });

  // Animate numbers on mount
  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const interval = duration / steps;

    let step = 0;
    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      setAnimatedValues({
        solarPanels: Math.floor(impact.solarPanels * progress),
        energyProduced: Math.floor(impact.energyProduced * progress),
        batteries: Math.floor(impact.batteries * progress),
      });

      if (step >= steps) {
        clearInterval(timer);
      }
    }, interval);

    return () => clearInterval(timer);
  }, [impact]);

  const stats = [
    {
      icon: FaSolarPanel,
      label: "Solar Panels",
      value: animatedValues.solarPanels,
      suffix: "m²",
      color: "text-yellow-400",
      bgColor: "bg-yellow-500/10",
    },
    {
      icon: FaBolt,
      label: "Energy Produced",
      value: animatedValues.energyProduced,
      suffix: "kWh",
      color: "text-purple-400",
      bgColor: "bg-purple-500/10",
    },
    {
      icon: FaBatteryFull,
      label: "Batteries",
      value: animatedValues.batteries,
      suffix: "kWh",
      color: "text-blue-400",
      bgColor: "bg-blue-500/10",
    },
  ];

  return (
    <PixelCard variant="default" className="h-auto w-full p-6">
      <div className="relative z-10 w-full">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-slate-50">📊 Energy Production</h2>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></span>
            <span className="text-xs text-slate-400">Live on XRPL</span>
          </div>
        </div>

        {/* Main Stats */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className={`${stat.bgColor} rounded-xl p-4 text-center`}
              >
                <Icon className={`${stat.color} text-2xl mx-auto mb-2`} />
                <div className={`text-2xl font-bold ${stat.color}`}>
                  {stat.value.toLocaleString()}
                  <span className="text-sm ml-1">{stat.suffix}</span>
                </div>
                <div className="text-xs text-slate-400 mt-1">{stat.label}</div>
              </div>
            );
          })}
        </div>

        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex justify-between text-sm mb-2">
            <span className="text-slate-400">Monthly Goal Progress</span>
            <span className="text-purple-400 font-medium">78%</span>
          </div>
          <div className="h-3 bg-slate-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-purple-500 to-blue-400 rounded-full transition-all duration-1000"
              style={{ width: "78%" }}
            />
          </div>
          <div className="flex justify-between text-xs text-slate-500 mt-1">
            <span>780 investments</span>
            <span>Goal: 1,000</span>
          </div>
        </div>

        {/* Recent Activity */}
        <div>
          <h3 className="text-sm font-medium text-slate-300 mb-3">Recent Investments</h3>
          <div className="space-y-2">
            {[
              { user: "rXn...3kP", asset: "Solar Panel", amount: 50, time: "2m ago" },
              { user: "rQw...7jL", asset: "Battery Storage", amount: 30, time: "5m ago" },
              { user: "rMn...9xK", asset: "Wind Turbine", amount: 75, time: "12m ago" },
            ].map((activity, i) => (
              <div
                key={i}
                className="flex items-center justify-between py-2 px-3 bg-slate-800/50 rounded-lg"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-400 to-blue-500 flex items-center justify-center text-xs font-bold">
                    ⚡
                  </div>
                  <div>
                    <div className="text-sm text-slate-200">{activity.user}</div>
                    <div className="text-xs text-slate-500">{activity.asset}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-purple-400 font-medium">
                    +{activity.amount} XRP
                  </div>
                  <div className="text-xs text-slate-500">{activity.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {!isConnected && (
          <div className="mt-4 bg-blue-500/10 border border-blue-500/30 rounded-lg p-3 text-sm text-blue-300 text-center">
            Connect wallet to see your personal production stats
          </div>
        )}
      </div>
    </PixelCard>
  );
}

export default ImpactDashboard;
