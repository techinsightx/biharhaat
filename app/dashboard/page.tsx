import type { Metadata } from "next";
import PageShell from "../../components/PageShell";
import SellerDashboard from "../../components/SellerDashboard";

export const metadata: Metadata = {
  title: "Seller Dashboard | Biharhaat",
  robots: { index: false },
};

export default function DashboardPage() {
  return (
    <PageShell>
      {/* Cinematic Background with Wave Motion */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-purple-950/20 to-slate-950" />
        
        {/* Wave Animation Layers */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-0 left-1/4 h-96 w-96 rounded-full bg-purple-600/20 blur-3xl animate-wave-1" />
          <div className="absolute bottom-0 right-1/4 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl animate-wave-2" />
          <div className="absolute top-1/2 left-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-pink-600/10 blur-3xl animate-wave-3" />
        </div>

        {/* Shimmering Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(139,92,246,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(139,92,246,0.03)_1px,transparent_1px)] bg-[size:64px_64px] animate-shimmer-grid" />
      </div>

      {/* Main Content with Cinematic Entrance */}
      <div className="relative mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        {/* Animated Header Section */}
        <div className="mb-12 animate-fade-in-up">
          <div className="relative overflow-hidden rounded-2xl border border-purple-500/20 bg-gradient-to-r from-purple-900/10 via-blue-900/10 to-pink-900/10 p-8 backdrop-blur-sm">
            {/* Rainbow Shimmer Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/0 via-purple-500/20 to-purple-500/0 animate-shimmer-rainbow" />
            
            <div className="relative z-10">
              <h1 className="mb-2 text-4xl font-bold tracking-tight text-white sm:text-5xl">
                <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent animate-gradient-flow">
                  Seller Dashboard
                </span>
              </h1>
              <p className="text-lg text-slate-400">
                Welcome back! Here's your business overview.
              </p>
            </div>
          </div>
        </div>

        {/* Dashboard Content with Staggered Animation */}
        <div className="space-y-8">
          <div className="animate-fade-in-up animation-delay-200">
            <SellerDashboard />
          </div>
        </div>

        {/* Floating Particles (No Blur) */}
        <div className="pointer-events-none fixed inset-0 -z-5 overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute h-1 w-1 rounded-full bg-purple-400/30 animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${5 + Math.random() * 10}s`,
              }}
            />
          ))}
        </div>
      </div>
    </PageShell>
  );
}