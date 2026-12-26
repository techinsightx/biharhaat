import type { Metadata } from "next";
import { Suspense } from "react";
import PageShell from "../../components/PageShell";
import LoginForm from "../../components/LoginForm";

export const metadata: Metadata = {
  title: "Login | Biharhaat",
  description: "Secure access to your creator dashboard. Continue your journey.",
};

// Security: Only allow internal relative paths (Original logic preserved)
function safeNext(value?: string) {
  if (value && value.startsWith("/") && !value.startsWith("//")) return value;
  return "/";
}

// 👇 Child Component: Yahan async searchParams handle hoga
async function LoginContent({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next } = await searchParams;

  return (
    <div className="w-full max-w-md space-y-8">
      {/* Header Section with Opposite Shimmer */}
      <div className="text-center">
        <h1
          className="hero-in shimmer-title text-4xl font-black tracking-tight sm:text-5xl"
          style={{ fontFamily: "var(--font-display), serif", "--d": "0.1s" } as React.CSSProperties}
        >
          Welcome Back
        </h1>
        <p
          className="hero-in shimmer-subtitle mt-3 text-lg font-medium text-[#e9e2d4]/80"
          style={{ "--d": "0.2s" } as React.CSSProperties}
        >
          Apni creator journey yahan se aage badhayein.
        </p>
      </div>

      {/* Futuristic Canvas for Login Form (Zero Blur, Sharp Micro-Details) */}
      <div
        className="hero-in relative rounded-2xl border border-[#d9a441]/30 bg-[#0d0f12] p-1 sm:p-2"
        style={{ "--d": "0.3s" } as React.CSSProperties}
      >
        {/* Inner sharp accent line (Teal glow micro-detail) */}
        <div className="absolute inset-0 rounded-2xl border border-[#00e5ff]/20 pointer-events-none" />
        
        {/* Actual Form Area */}
        <div className="relative z-10 rounded-xl bg-[#040506] p-6 sm:p-8">
          <LoginForm next={safeNext(next)} />
        </div>
      </div>

      {/* Micro-optimization: Subtle bottom text */}
      <p 
        className="hero-in text-center text-xs tracking-widest text-[#e9e2d4]/40 uppercase"
        style={{ "--d": "0.5s" } as React.CSSProperties}
      >
        Secured by Createra Infrastructure
      </p>
    </div>
  );
}

// 👇 Main Page Component: Static shell + Suspense boundary
export default function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  return (
    <PageShell>
      <div className="relative flex min-h-[85vh] w-full items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
        
        {/* Cinematic Background Glow (Strictly NO blur, pure radial gradient) */}
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#d9a441]/10 via-[#040506] to-[#040506]" />
        
        {/* Suspense Fallback: Cinematic loading skeleton */}
        <Suspense fallback={
          <div className="w-full max-w-md space-y-8 text-center">
            <div className="h-10 w-48 mx-auto bg-[#141717] rounded animate-pulse" />
            <div className="h-32 w-full bg-[#0d0f12] rounded-2xl border border-[#d9a441]/30 animate-pulse" />
          </div>
        }>
          <LoginContent searchParams={searchParams} />
        </Suspense>
        
      </div>
    </PageShell>
  );
}