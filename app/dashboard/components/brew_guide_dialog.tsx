"use client";

import { Clock, Droplet, Layers, X } from "lucide-react";

interface RecipePhase {
  phase: string;
  brew_time: string;
  add: string;
  total_water: string;
}

interface BrewGuideDialogProps {
  isOpen: boolean;
  onClose: () => void;
  beanName: string;
  grinderName: string;
  clicks: number;
}

export default function BrewGuideDialog({
  isOpen,
  onClose,
  beanName,
  grinderName,
  clicks,
}: BrewGuideDialogProps) {
  if (!isOpen) return null;

  const recipeData: RecipePhase[] = [
    {
      phase: "Blooming",
      brew_time: "00:00 - 00:30",
      add: "30gr",
      total_water: "30gr",
    },
    {
      phase: "Interval 2 (Sweetness)",
      brew_time: "00:30 - 01:10",
      add: "80gr",
      total_water: "110gr",
    },
    {
      phase: "Interval 3 (Acidity & Body)",
      brew_time: "01:10 - 01:50",
      add: "60gr",
      total_water: "170gr",
    },
    {
      phase: "Final Pour (Balance)",
      brew_time: "01:50 - 02:30",
      add: "55gr",
      total_water: "225gr",
    },
  ];

  return (
    <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden flex flex-col max-h-[90vh] animate-in slide-in-from-bottom-4 duration-300">
        {/* Header Modal */}
        <div className="p-5 border-b border-slate-800 flex justify-between items-center bg-slate-900/50">
          <div>
            <h3 className="text-base font-bold text-amber-500 flex items-center gap-2">
              ✨ AI Guided Pour Recipe
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Follow these intervals using {grinderName} @ {clicks} Clicks
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Info Box */}
        <div className="px-5 py-3 bg-amber-500/5 border-b border-slate-800/60 flex items-center justify-between text-xs text-amber-400/90">
          <span>
            Target Beans:{" "}
            <strong className="text-white">{beanName || "House Blend"}</strong>
          </span>
          <span className="flex items-center gap-1">
            <Clock className="h-3 w-3" /> 4-Pour Structure
          </span>
        </div>

        {/* List Tahapan Resep (Array Processing) */}
        <div className="p-5 overflow-y-auto space-y-3 flex-1 content-scrollbar bg-slate-950/40">
          {recipeData.map((step, idx) => (
            <div
              key={idx}
              className="flex flex-col sm:flex-row sm:items-center justify-between p-3.5 bg-slate-900 border border-slate-800/80 rounded-xl gap-3 hover:border-slate-700 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="h-6 w-6 rounded-md bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-300 flex items-center justify-center shrink-0">
                  {idx + 1}
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-200 tracking-wide uppercase">
                    {step.phase}
                  </div>
                  <div className="text-[11px] text-slate-500 flex items-center gap-1 mt-0.5">
                    <Clock className="h-3 w-3 text-slate-500" />{" "}
                    {step.brew_time}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4 sm:text-right justify-between sm:justify-end border-t sm:border-t-0 border-slate-800/60 pt-2 sm:pt-0">
                <div>
                  <span className="block text-[10px] text-slate-500 uppercase font-medium">
                    Pour Amount
                  </span>
                  <span className="text-xs font-bold text-amber-400 flex items-center gap-1 sm:justify-end">
                    <Droplet className="h-3 w-3 text-amber-500" /> +{step.add}
                  </span>
                </div>
                <div className="sm:min-w-17.5">
                  <span className="block text-[10px] text-slate-500 uppercase font-medium">
                    Total Water
                  </span>
                  <span className="text-xs font-extrabold text-white flex items-center gap-1 sm:justify-end">
                    <Layers className="h-3 w-3 text-slate-400" />{" "}
                    {step.total_water}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer Modal */}
        <div className="p-4 border-t border-slate-800 bg-slate-900/50 flex justify-end">
          <button
            onClick={onClose}
            className="w-full sm:w-auto bg-slate-800 hover:bg-slate-700 text-white font-medium text-xs py-2 px-5 rounded-lg transition-colors border border-slate-700"
          >
            Got it, Let&apos;s Brew!
          </button>
        </div>
      </div>
    </div>
  );
}
