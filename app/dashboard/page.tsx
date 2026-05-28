"use client";

import { BarChart3, Coffee, Activity, Calendar } from "lucide-react";

export default function DashboardHomePage() {
  // Data dummy buat preview layout statistik lu nanti
  const stats = [
    {
      title: "Total Brew Logs",
      value: "24",
      icon: Coffee,
      desc: "Cups brewed this month",
    },
    {
      title: "Avg. Coffee Ratio",
      value: "1 : 15.2",
      icon: Activity,
      desc: "Your sweet-spot extraction",
    },
    {
      title: "Most Used Grinder",
      value: "Timemore C2S",
      icon: BarChart3,
      desc: "Used in 18 recipes",
    },
  ];

  return (
    <div className="max-w-5xl mx-auto flex flex-col gap-6">
      {/* Page Header */}
      <div>
        <h2 className="text-xl font-bold tracking-tight text-slate-100 flex items-center gap-2">
          <BarChart3 className="h-5 w-5 text-amber-500" /> Dashboard Overview
        </h2>
        <p className="text-xs text-slate-400">
          Track your brewing consistency and look at your sensory insights.
        </p>
      </div>

      {/* Stats Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div
              key={idx}
              className="bg-slate-900 border border-slate-800 p-5 rounded-xl flex flex-col gap-1"
            >
              <div className="flex justify-between items-center text-slate-400">
                <span className="text-xs font-medium uppercase tracking-wider">
                  {stat.title}
                </span>
                <Icon className="h-4 w-4 text-amber-500" />
              </div>
              <div className="text-2xl font-bold text-white mt-1">
                {stat.value}
              </div>
              <span className="text-[11px] text-slate-500 mt-1">
                {stat.desc}
              </span>
            </div>
          );
        })}
      </div>

      {/* Main Content Area: Chart Placeholder */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Box Grafik (Placeholder) */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 p-5 rounded-xl h-80 flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-semibold text-slate-200">
              Brewing Frequency Chart
            </h3>
            <p className="text-xs text-slate-500">
              Your extraction logs over the past 7 days.
            </p>
          </div>

          {/* Mockup visual grafik batang minimalis pake Tailwind */}
          <div className="flex items-end justify-between gap-2 h-44 px-2 pt-4">
            {[40, 65, 30, 85, 50, 75, 90].map((height, idx) => (
              <div
                key={idx}
                className="flex-1 flex flex-col items-center gap-2 h-full justify-end"
              >
                <div
                  style={{ height: `${height}%` }}
                  className="w-full bg-linear-to-t from-orange-600 to-amber-500 rounded-t-md hover:opacity-80 transition-opacity cursor-pointer"
                />
                <span className="text-[10px] text-slate-500">
                  Day {idx + 1}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Box Recent Logs List (Placeholder) */}
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl flex flex-col gap-4">
          <div>
            <h3 className="text-sm font-semibold text-slate-200">
              Recent Batches
            </h3>
            <p className="text-xs text-slate-500">Latest manual brew logs.</p>
          </div>

          <div className="space-y-3">
            {[
              { beans: "Ethiopia Yirgacheffe", method: "V60", date: "Today" },
              {
                beans: "Colombia Supremo",
                method: "Origami",
                date: "Yesterday",
              },
              { beans: "Aceh Gayo", method: "Tubruk", date: "2 days ago" },
            ].map((log, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-2.5 bg-slate-950 rounded-lg border border-slate-800/60"
              >
                <div>
                  <div className="text-xs font-medium text-slate-200">
                    {log.beans}
                  </div>
                  <div className="text-[10px] text-slate-500 mt-0.5">
                    {log.method} Method
                  </div>
                </div>
                <span className="text-[10px] bg-slate-900 border border-slate-800 text-slate-400 px-2 py-0.5 rounded">
                  {log.date}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
