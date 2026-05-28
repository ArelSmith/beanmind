"use client";

import { useRouter } from "next/navigation";
import { Sparkles } from "lucide-react";

export default function LandingPage() {
  const router = useRouter();

  return (
    <main className="min-h-screen bg-slate-950 text-white font-sans flex flex-col justify-between">
      {/* Navbar Minimalis */}
      <nav className="max-w-6xl w-full mx-auto px-6 py-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <span className="text-2xl">☕</span>
          <span className="font-bold text-xl tracking-tight bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">
            BeanMind
          </span>
        </div>
        <div>
          <button
            onClick={() => router.push("/dashboard")}
            className="text-xs sm:text-sm font-medium text-slate-300 hover:text-white transition-colors bg-slate-900 border border-slate-800 px-4 py-2 rounded-lg hover:bg-slate-800"
          >
            Sign In
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-4xl w-full mx-auto px-6 py-20 flex flex-col items-center text-center my-auto">
        <div className="inline-flex items-center gap-1.5 bg-amber-500/10 border border-amber-500/30 text-amber-400 text-[11px] px-3 py-1 rounded-full font-medium mb-6 animate-pulse">
          <Sparkles className="h-3.5 w-3.5" /> Powered by AI Recipe Generator
        </div>

        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight max-w-2xl leading-tight mb-6">
          Brew Coffee More Precisely With{" "}
          <span className="bg-gradient-to-r from-amber-400 via-orange-400 to-amber-600 bg-clip-text text-transparent">
            AI Co-Pilot
          </span>
        </h1>

        <p className="text-slate-400 text-sm sm:text-base max-w-xl mb-10 leading-relaxed">
          Log your daily manual extraction, automatically map click ranges
          across hundreds of grinders, and unlock smart sensory-based recipe
          adjustments.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 w-full justify-center px-4">
          <button
            onClick={() => router.push("/dashboard")}
            className="bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-slate-950 font-bold px-8 py-3.5 rounded-xl shadow-lg shadow-orange-950/20 transition-all transform hover:-translate-y-0.5 active:translate-y-0 text-sm tracking-wide"
          >
            Enter Dashboard 🚀
          </button>
        </div>
      </section>

      {/* Footer Minimalis */}
      <footer className="w-full text-center py-6 border-t border-slate-900/60 text-[11px] text-slate-600">
        <p>
          &copy; {new Date().getFullYear()} BeanMind. Built for global slow bar
          enthusiasts.
        </p>
      </footer>
    </main>
  );
}
