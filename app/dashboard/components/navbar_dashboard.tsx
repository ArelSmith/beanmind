"use client";

import { useState } from "react";
import { User, Menu, ChevronDown, LogOut, Home } from "lucide-react";
import Link from "next/link";

interface NavbarProps {
  isSidebarOpen: boolean;
  setIsSidebarOpen: (open: boolean) => void;
}

export default function NavbarDashboard({
  isSidebarOpen,
  setIsSidebarOpen,
}: NavbarProps) {
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  return (
    <nav className="h-16 bg-slate-900 border-b border-slate-800 flex items-center justify-between px-4 fixed top-0 left-0 right-0 z-50">
      <div className="flex items-center gap-3">
        <button
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="p-1.5 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white transition-colors"
        >
          <Menu className="h-5 w-5" />
        </button>
        <div className="flex items-center gap-2">
          <span className="text-xl">☕</span>
          <span className="font-bold tracking-tight bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">
            BeanMind
          </span>
        </div>
      </div>

      <div className="flex items-center gap-4 relative">
        <div className="hidden sm:flex text-xs bg-slate-950 border border-slate-800/80 px-3 py-1.5 rounded-md text-slate-400 items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          Supabase Connected
        </div>

        <button
          onClick={() => setIsProfileOpen(!isProfileOpen)}
          className="flex items-center gap-1.5 p-1 px-2 rounded-lg bg-slate-950 border border-slate-800 hover:bg-slate-800 transition-colors group"
        >
          <div className="h-7 w-7 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-300">
            <User className="h-3.5 w-3.5" />
          </div>
          <ChevronDown className="h-3.5 w-3.5 text-slate-500 group-hover:text-slate-300 transition-colors" />
        </button>

        {isProfileOpen && (
          <div className="absolute right-0 top-12 w-48 bg-slate-900 border border-slate-800 rounded-xl shadow-xl py-1 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
            <Link
              href="/"
              className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
            >
              <Home className="h-4 w-4 text-slate-500" />
              <span>Home Page</span>
            </Link>
            <hr className="border-slate-800 my-1" />
            <button
              onClick={() => alert("Logging out...")}
              className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-red-400 hover:bg-red-950/20 transition-colors text-left"
            >
              <LogOut className="h-4 w-4" />
              <span>Logout</span>
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
