"use client";

import dynamic from "next/dynamic";
import { 
  SiGithub, 
  SiReact, 
  SiNextdotjs, 
  SiTailwindcss, 
  SiNodedotjs,
  SiVercel
} from "react-icons/si";
import { FaSolarPanel, FaBolt, FaGlobe } from "react-icons/fa";

// Dynamic imports for components
const Iridescence = dynamic(() => import("../components/Iridescence"), { 
  ssr: false,
  loading: () => <div className="fixed inset-0 bg-black z-0" />
});
const CardNav = dynamic(() => import("../components/CardNav"), { ssr: false });
const LogoLoop = dynamic(() => import("../components/LogoLoop").then(mod => ({ default: mod.LogoLoop })), { ssr: false });
const TextType = dynamic(() => import("../components/TextType"), { ssr: false });
const GradualBlur = dynamic(() => import("../components/GradualBlur"), { ssr: false });

// Navigation items for ImpactRWA
const navItems = [
  { label: "Invest", href: "/invest", bgColor: "#0D0716", textColor: "#fff" },
  { label: "Marketplace", href: "/marketplace", bgColor: "#170D27", textColor: "#fff" },
  { label: "RWA Tokens", href: "/tokens", bgColor: "#271E37", textColor: "#fff" },
];

// Partner & Tech logos for the LogoLoop
const techLogos = [
  { node: <FaSolarPanel />, title: "Solar Energy", href: "#invest" },
  { node: <FaBolt />, title: "Clean Energy", href: "#invest" },
  { node: <FaGlobe />, title: "Global Reach", href: "#invest" },
  { node: <SiGithub />, title: "GitHub", href: "https://github.com" },
  { node: <SiReact />, title: "React", href: "https://react.dev" },
  { node: <SiNextdotjs />, title: "Next.js", href: "https://nextjs.org" },
  { node: <SiTailwindcss />, title: "Tailwind CSS", href: "https://tailwindcss.com" },
  { node: <SiNodedotjs />, title: "Node.js", href: "https://nodejs.org" },
  { node: <SiVercel />, title: "Vercel", href: "https://vercel.com" },
];

export default function Home() {
  return (
    <div className="min-h-screen relative">
      {/* Iridescence background - full page */}
      <div className="fixed inset-0 z-0">
        <Iridescence
          color={[0.5, 0.6, 0.8]}
          speed={0.8}
          amplitude={0.1}
          mouseReact={true}
        />
        {/* Gradual Blur effect on background - bottom of page */}
        <GradualBlur
          position="bottom"
          target="parent"
          exponential={true}
          strength={3.5}
          divCount={5}
          opacity={1}
          height="10rem"
          zIndex={1}
        />
      </div>

      {/* CardNav */}
      <CardNav
        items={navItems}
        ease="power3.out"
        className="z-50"
      />

      <main className="relative z-10 container mx-auto px-4 pb-16 pt-24">
        {/* Hero Section - Centered */}
        <section id="hero" className="relative mb-20 text-slate-50 text-center max-w-4xl mx-auto pt-16">
          <div className="space-y-8">
            <div className="h-32 flex items-center justify-center">
              <h1 className="text-3xl md:text-4xl font-bold text-slate-50 leading-relaxed">
                <TextType
                  text="Tokenize real-world energy assets and receive RWA tokens representing your impact on XRPL."
                  typingSpeed={30}
                  pauseDuration={3000}
                  deletingSpeed={20}
                  loop={false}
                  showCursor={true}
                  cursorCharacter="|"
                  cursorBlinkDuration={0.5}
                  className="text-3xl md:text-4xl font-bold text-slate-50"
                />
              </h1>
            </div>
            <div className="h-24 flex items-center justify-center">
              <p className="text-lg md:text-xl font-semibold leading-relaxed pt-4 bg-gradient-to-r from-cyan-300 via-blue-300 to-purple-400 bg-clip-text text-transparent">
                Invest in solar panels, batteries, wind turbines. Track your energy production and compete to accelerate the clean energy transition.
              </p>
            </div>
          </div>
        </section>

        {/* How It Works Section - Centered */}
        <section id="invest" className="mb-20 max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-slate-50 mb-12">
            How It Works
          </h2>
          
          <div className="space-y-16">
            <div>
              <h3 className="text-2xl md:text-3xl font-semibold text-purple-300">
                Invest in Real Assets
              </h3>
              <p className="text-lg md:text-xl text-slate-300 mt-4">
                Use XRP to invest in tokenized energy infrastructure like solar panels, batteries, and wind turbines. Your investment directly funds real renewable energy projects around the world.
              </p>
            </div>

            <div>
              <h3 className="text-2xl md:text-3xl font-semibold text-purple-300">
                Receive RWA Tokens
              </h3>
              <p className="text-lg md:text-xl text-slate-300 mt-4">
                Get tokens representing real ownership of physical assets, secured and verified on XRPL. Each token is backed by actual energy-producing equipment.
              </p>
            </div>

            <div>
              <h3 className="text-2xl md:text-3xl font-semibold text-purple-300">
                Track and Trade
              </h3>
              <p className="text-lg md:text-xl text-slate-300 mt-4">
                Monitor the real-time energy output of your assets. Buy, sell, or trade your RWA tokens with other investors on our decentralized marketplace.
              </p>
            </div>

            <div>
              <h3 className="text-2xl md:text-3xl font-semibold text-purple-300">
                Earn Yield and Impact
              </h3>
              <p className="text-lg md:text-xl text-slate-300 mt-4">
                Receive passive income from the energy production of your tokenized assets. Every investment accelerates the global clean energy transition.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="mt-16 relative z-10">
        <div className="container mx-auto px-4 py-8">
          <p className="text-center text-sm text-slate-400 mb-4">Built for XRPL</p>
          <LogoLoop
            logos={techLogos}
            speed={60}
            direction="left"
            logoHeight={24}
            gap={40}
            hoverSpeed={0}
            scaleOnHover
            ariaLabel="Technologies and partners"
            className="text-slate-400"
          />
        </div>
      </footer>
    </div>
  );
}
