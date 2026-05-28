"use client";

import { Home, Sparkles, LogOut } from "lucide-react";
import { usePathname } from "next/navigation";

interface SidebarProps {
  isOpen: boolean;
}

export default function Sidebar({ isOpen }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside
      className={`${isOpen ? "w-64" : "w-0 -translate-x-full"} lg:translate-x-0 lg:relative fixed bottom-0 top-16 left-0 bg-slate-900 border-r border-slate-800 flex flex-col justify-between transition-all duration-300 z-40 overflow-hidden`}
    >
      <div className="p-4 space-y-6">
        <div className="space-y-1">
          <p className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-500">
            Menu
          </p>

          <a
            href="/dashboard"
            className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-lg transition-colors group ${
              pathname === "/dashboard"
                ? "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                : "text-slate-400 hover:bg-slate-800/60 hover:text-slate-200"
            }`}
          >
            <Home className="h-4 w-4 text-slate-500 group-hover:text-amber-500 transition-colors" />
            <span>Home (Stats)</span>
          </a>

          <a
            href="/dashboard/ai-recipe-maker"
            className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-lg transition-colors group ${
              pathname === "/dashboard/ai-recipe-maker"
                ? "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                : "text-slate-400 hover:bg-slate-800/60 hover:text-slate-200"
            }`}
          >
            <Sparkles className="h-4 w-4 text-slate-500 group-hover:text-amber-500 transition-colors" />
            <span>AI Recipe Maker</span>
          </a>
        </div>
      </div>

      <div className="p-4 border-t border-slate-800">
        <button className="w-full flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg text-red-400 hover:bg-red-950/20 transition-colors">
          <LogOut className="h-4 w-4" />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}
