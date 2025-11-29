"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { 
  FaSolarPanel, 
  FaBatteryFull, 
  FaWind, 
  FaPlug,
  FaSearch,
  FaFilter,
  FaExchangeAlt,
  FaChartLine,
  FaMapMarkerAlt,
  FaBolt
} from "react-icons/fa";
import { useWallet } from "../../components/providers/WalletProvider";

const Iridescence = dynamic(() => import("../../components/Iridescence"), { 
  ssr: false,
  loading: () => <div className="fixed inset-0 bg-black z-0" />
});
const CardNav = dynamic(() => import("../../components/CardNav"), { ssr: false });
const PixelCard = dynamic(() => import("../../components/PixelCard"), { ssr: false });

// Navigation items
const navItems = [
  { label: "Invest", href: "/invest", bgColor: "#0D0716", textColor: "#fff" },
  { label: "Marketplace", href: "/marketplace", bgColor: "#170D27", textColor: "#fff" },
  { label: "RWA Tokens", href: "/tokens", bgColor: "#271E37", textColor: "#fff" },
];

// Mock marketplace listings
const MOCK_LISTINGS = [
  {
    id: "listing-001",
    type: "solar",
    name: "Solar Farm Token #247",
    symbol: "SOLAR",
    seller: "rSolarKing...x7K",
    price: 125,
    originalPrice: 100,
    quantity: 10,
    icon: FaSolarPanel,
    color: "yellow",
    location: "California, USA",
    yield: "8.5%",
    energyOutput: "1,500 kWh/year",
    verified: true,
    trending: true,
  },
  {
    id: "listing-002",
    type: "battery",
    name: "Grid Battery Share #89",
    symbol: "BATT",
    seller: "rEnergyPro...m3P",
    price: 85,
    originalPrice: 75,
    quantity: 5,
    icon: FaBatteryFull,
    color: "blue",
    location: "Texas, USA",
    yield: "6.2%",
    capacity: "10 kWh",
    verified: true,
    trending: false,
  },
  {
    id: "listing-003",
    type: "wind",
    name: "Wind Turbine Token #12",
    symbol: "WIND",
    seller: "rWindRider...j9L",
    price: 320,
    originalPrice: 250,
    quantity: 2,
    icon: FaWind,
    color: "cyan",
    location: "Denmark",
    yield: "12.3%",
    energyOutput: "5,000 kWh/year",
    verified: true,
    trending: true,
  },
  {
    id: "listing-004",
    type: "solar",
    name: "Rooftop Solar #156",
    symbol: "SOLAR",
    seller: "rCleanTech...h5Q",
    price: 45,
    originalPrice: 50,
    quantity: 25,
    icon: FaSolarPanel,
    color: "yellow",
    location: "Germany",
    yield: "5.8%",
    energyOutput: "450 kWh/year",
    verified: false,
    trending: false,
  },
  {
    id: "listing-005",
    type: "grid",
    name: "Smart Grid Node #33",
    symbol: "GRID",
    seller: "rGridMaster...k2N",
    price: 200,
    originalPrice: 180,
    quantity: 3,
    icon: FaPlug,
    color: "purple",
    location: "Japan",
    yield: "9.1%",
    capacity: "Infrastructure",
    verified: true,
    trending: false,
  },
  {
    id: "listing-006",
    type: "battery",
    name: "EV Charging Station #7",
    symbol: "CHRG",
    seller: "rEVPower...n4M",
    price: 150,
    originalPrice: 140,
    quantity: 8,
    icon: FaBolt,
    color: "green",
    location: "Netherlands",
    yield: "7.5%",
    capacity: "50 kW charging",
    verified: true,
    trending: true,
  },
];

const FILTER_OPTIONS = [
  { id: "all", label: "All Assets", icon: null },
  { id: "solar", label: "Solar", icon: FaSolarPanel },
  { id: "battery", label: "Battery", icon: FaBatteryFull },
  { id: "wind", label: "Wind", icon: FaWind },
  { id: "grid", label: "Grid", icon: FaPlug },
];

export default function Marketplace() {
  const { isConnected, showStatus } = useWallet();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");
  const [sortBy, setSortBy] = useState("trending");
  const [selectedListing, setSelectedListing] = useState(null);

  const getColorClasses = (color) => {
    const colors = {
      yellow: { bg: "bg-yellow-500/10", border: "border-yellow-500/30", text: "text-yellow-400" },
      blue: { bg: "bg-blue-500/10", border: "border-blue-500/30", text: "text-blue-400" },
      cyan: { bg: "bg-cyan-500/10", border: "border-cyan-500/30", text: "text-cyan-400" },
      purple: { bg: "bg-purple-500/10", border: "border-purple-500/30", text: "text-purple-400" },
      green: { bg: "bg-green-500/10", border: "border-green-500/30", text: "text-green-400" },
    };
    return colors[color] || colors.purple;
  };

  const filteredListings = MOCK_LISTINGS
    .filter(listing => {
      if (activeFilter !== "all" && listing.type !== activeFilter) return false;
      if (searchQuery && !listing.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
      return true;
    })
    .sort((a, b) => {
      if (sortBy === "trending") return b.trending - a.trending;
      if (sortBy === "price-low") return a.price - b.price;
      if (sortBy === "price-high") return b.price - a.price;
      if (sortBy === "yield") return parseFloat(b.yield) - parseFloat(a.yield);
      return 0;
    });

  const handleBuy = (listing) => {
    if (!isConnected) {
      showStatus("Please connect your wallet first", "error");
      return;
    }
    setSelectedListing(listing);
    showStatus(`Preparing to buy ${listing.name}...`, "info");
  };

  const stats = {
    totalListings: MOCK_LISTINGS.length,
    totalVolume: MOCK_LISTINGS.reduce((acc, l) => acc + l.price * l.quantity, 0),
    avgYield: (MOCK_LISTINGS.reduce((acc, l) => acc + parseFloat(l.yield), 0) / MOCK_LISTINGS.length).toFixed(1),
  };

  return (
    <div className="min-h-screen relative">
      {/* Iridescence background */}
      <div className="fixed inset-0 z-0">
        <Iridescence
          color={[0.5, 0.6, 0.8]}
          speed={0.8}
          amplitude={0.1}
          mouseReact={true}
        />
      </div>

      {/* CardNav */}
      <CardNav
        items={navItems}
        ease="power3.out"
        className="z-50"
      />

      <main className="relative z-10 container mx-auto px-4 pb-16 pt-24">
        {/* Header */}
        <section className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-slate-50 flex items-center gap-3">
                <FaExchangeAlt className="text-purple-400" />
                RWA Marketplace
              </h1>
              <p className="text-slate-400 mt-2">
                Trade tokenized energy assets on the XRPL DEX
              </p>
            </div>
            
            {/* Stats */}
            <div className="flex gap-4">
              <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl px-4 py-3 border border-slate-700/50">
                <div className="text-2xl font-bold text-purple-400">{stats.totalListings}</div>
                <div className="text-xs text-slate-500">Active Listings</div>
              </div>
              <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl px-4 py-3 border border-slate-700/50">
                <div className="text-2xl font-bold text-yellow-400">{stats.totalVolume.toLocaleString()} XRP</div>
                <div className="text-xs text-slate-500">Total Volume</div>
              </div>
              <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl px-4 py-3 border border-slate-700/50 hidden md:block">
                <div className="text-2xl font-bold text-green-400">{stats.avgYield}%</div>
                <div className="text-xs text-slate-500">Avg. Yield</div>
              </div>
            </div>
          </div>
        </section>

        {/* Search & Filters */}
        <section className="mb-8">
          <div className="bg-slate-900/70 backdrop-blur-sm border border-slate-700/50 rounded-xl p-4">
            <div className="flex flex-col md:flex-row gap-4">
              {/* Search */}
              <div className="relative flex-1">
                <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                <input
                  type="text"
                  placeholder="Search assets..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-slate-800/50 border border-slate-600/50 rounded-lg text-slate-50 placeholder-slate-500 focus:outline-none focus:border-purple-500/50"
                />
              </div>

              {/* Filter Buttons */}
              <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0">
                {FILTER_OPTIONS.map((filter) => {
                  const Icon = filter.icon;
                  return (
                    <button
                      key={filter.id}
                      onClick={() => setActiveFilter(filter.id)}
                      className={`flex items-center gap-2 px-4 py-2 rounded-lg whitespace-nowrap transition-all ${
                        activeFilter === filter.id
                          ? "bg-purple-500 text-white"
                          : "bg-slate-800/50 text-slate-400 hover:bg-slate-700/50"
                      }`}
                    >
                      {Icon && <Icon className="text-sm" />}
                      {filter.label}
                    </button>
                  );
                })}
              </div>

              {/* Sort */}
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-3 bg-slate-800/50 border border-slate-600/50 rounded-lg text-slate-50 focus:outline-none focus:border-purple-500/50"
              >
                <option value="trending">🔥 Trending</option>
                <option value="price-low">💰 Price: Low to High</option>
                <option value="price-high">💰 Price: High to Low</option>
                <option value="yield">📈 Highest Yield</option>
              </select>
            </div>
          </div>
        </section>

        {/* Listings Grid */}
        <section className="mb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredListings.map((listing) => {
              const Icon = listing.icon;
              const colors = getColorClasses(listing.color);
              const priceChange = ((listing.price - listing.originalPrice) / listing.originalPrice * 100).toFixed(1);
              const isPositive = listing.price >= listing.originalPrice;

              return (
                <PixelCard key={listing.id} variant="blue" className="h-auto">
                  <div className="relative z-10 p-5">
                    {/* Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className={`p-3 rounded-xl ${colors.bg}`}>
                          <Icon className={`text-2xl ${colors.text}`} />
                        </div>
                        <div>
                          <h3 className="font-semibold text-slate-50">{listing.name}</h3>
                          <div className="text-xs text-slate-500">{listing.symbol}</div>
                        </div>
                      </div>
                      {listing.trending && (
                        <span className="px-2 py-1 bg-orange-500/20 text-orange-400 text-xs rounded-full">
                          🔥 Hot
                        </span>
                      )}
                    </div>

                    {/* Details */}
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center gap-2 text-sm">
                        <FaMapMarkerAlt className="text-slate-500" />
                        <span className="text-slate-400">{listing.location}</span>
                        {listing.verified && (
                          <span className="text-purple-400 text-xs">✓ Verified</span>
                        )}
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <FaChartLine className="text-slate-500" />
                        <span className="text-green-400 font-medium">{listing.yield} APY</span>
                      </div>
                      <div className="text-xs text-slate-500">
                        {listing.energyOutput || listing.capacity}
                      </div>
                    </div>

                    {/* Price & Action */}
                    <div className="flex items-end justify-between pt-4 border-t border-slate-700/50">
                      <div>
                        <div className="text-2xl font-bold text-purple-400">
                          {listing.price} XRP
                        </div>
                        <div className={`text-xs ${isPositive ? "text-green-400" : "text-red-400"}`}>
                          {isPositive ? "+" : ""}{priceChange}% from mint
                        </div>
                        <div className="text-xs text-slate-500 mt-1">
                          {listing.quantity} available
                        </div>
                      </div>
                      <button
                        onClick={() => handleBuy(listing)}
                        className="px-4 py-2 bg-purple-500 hover:bg-purple-600 text-white font-semibold rounded-lg transition-all"
                      >
                        Buy Now
                      </button>
                    </div>

                    {/* Seller */}
                    <div className="mt-3 pt-3 border-t border-slate-700/30 flex items-center justify-between">
                      <span className="text-xs text-slate-500">Seller: {listing.seller}</span>
                      <button className="text-xs text-purple-400 hover:text-purple-300">
                        View History
                      </button>
                    </div>
                  </div>
                </PixelCard>
              );
            })}
          </div>

          {filteredListings.length === 0 && (
            <div className="text-center py-16">
              <div className="text-4xl mb-4">🔍</div>
              <h3 className="text-xl font-semibold text-slate-300 mb-2">No listings found</h3>
              <p className="text-slate-500">Try adjusting your search or filters</p>
            </div>
          )}
        </section>

        {/* Create Listing CTA */}
        <section className="bg-gradient-to-r from-purple-500/10 to-blue-500/10 border border-purple-500/20 rounded-2xl p-8 text-center">
          <h2 className="text-2xl font-bold text-slate-50 mb-3">
            Have RWA tokens to sell?
          </h2>
          <p className="text-slate-400 mb-6 max-w-lg mx-auto">
            List your tokenized energy assets on the marketplace and earn XRP from your clean energy investments.
          </p>
          <button 
            className="px-8 py-3 bg-purple-500 hover:bg-purple-600 text-white font-semibold rounded-xl transition-all shadow-lg shadow-purple-500/25"
            onClick={() => !isConnected ? showStatus("Connect wallet to create a listing", "error") : showStatus("Listing creation coming soon!", "info")}
          >
            + Create Listing
          </button>
        </section>
      </main>

      {/* Buy Modal */}
      {selectedListing && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl p-6 max-w-md w-full">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-xl font-bold text-slate-50">Confirm Purchase</h3>
              <button 
                onClick={() => setSelectedListing(null)}
                className="text-slate-500 hover:text-slate-300"
              >
                ✕
              </button>
            </div>
            
            <div className="bg-slate-800/50 rounded-xl p-4 mb-4">
              <div className="flex items-center gap-3 mb-3">
                <selectedListing.icon className={`text-2xl ${getColorClasses(selectedListing.color).text}`} />
                <div>
                  <div className="font-semibold text-slate-50">{selectedListing.name}</div>
                  <div className="text-sm text-slate-400">{selectedListing.symbol}</div>
                </div>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Price per token</span>
                <span className="text-purple-400 font-bold">{selectedListing.price} XRP</span>
              </div>
            </div>

            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Quantity</span>
                <span className="text-slate-200">1</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Network Fee</span>
                <span className="text-slate-200">~0.00001 XRP</span>
              </div>
              <div className="flex justify-between font-semibold border-t border-slate-700 pt-3">
                <span className="text-slate-200">Total</span>
                <span className="text-purple-400">{selectedListing.price} XRP</span>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setSelectedListing(null)}
                className="flex-1 py-3 bg-slate-700 hover:bg-slate-600 text-slate-200 font-semibold rounded-xl transition-all"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  showStatus("Transaction submitted! Check your wallet.", "success");
                  setSelectedListing(null);
                }}
                className="flex-1 py-3 bg-purple-500 hover:bg-purple-600 text-white font-semibold rounded-xl transition-all"
              >
                Confirm Buy
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
