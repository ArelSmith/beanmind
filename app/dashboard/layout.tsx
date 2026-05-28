"use client";

import { useState } from "react";
import Navbar from "./components/navbar_dashboard";
import Sidebar from "./components/sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      {/* Shared Navbar */}
      <Navbar
        isSidebarOpen={isSidebarOpen}
        setIsSidebarOpen={setIsSidebarOpen}
      />

      <div className="flex flex-1 pt-16 h-screen overflow-hidden">
        {/* Shared Sidebar */}
        <Sidebar isOpen={isSidebarOpen} />

        {/* Dynamic Page Content Inside Subfolders */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-8 bg-slate-950 content-scrollbar">
          {children}
        </main>
      </div>
    </div>
  );
}
