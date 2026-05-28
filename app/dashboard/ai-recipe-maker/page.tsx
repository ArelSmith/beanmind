"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/utils/supabase/client";
import GeneralAlert from "@/components/general_alert";
import { Sparkles } from "lucide-react";

import BrewGuideDialog from "../components/brew_guide_dialog";

interface GrinderRow {
  id: number;
  brand: string;
  model: string;
  espresso_support: boolean;
  is_ceramic: boolean;
  click_ranges: { espresso: string; pour_over: string; coarse: string };
}

export default function AIRecipePage() {
  const [grinders, setGrinders] = useState<GrinderRow[]>([]);
  const [warningMessage, setWarningMessage] = useState<string>("");
  const [selectedGrinder, setSelectedGrinder] = useState<GrinderRow | null>(
    null,
  );
  const [isGuideOpen, setIsGuideOpen] = useState(false);

  const [formData, setFormData] = useState({
    bean_name: "",
    roast_date: "",
    grind_size_clicks: 0,
    water_temp_celsius: 92,
    coffee_gram: 15,
    water_gram: 225,
    brew_time_seconds: 150,
    bitterness: 3,
    acidity: 3,
    sweetness: 3,
    body: 3,
    user_review: "",
    is_public: false,
  });

  const supabase = createClient();

  useEffect(() => {
    async function fetchGrinders() {
      const { data, error } = await supabase.from("grinders").select("*");
      if (!error && data) setGrinders(data as GrinderRow[]);
    }
    fetchGrinders();
  }, [supabase]);

  const handleGrinderChange = (id: string) => {
    if (!id) {
      setSelectedGrinder(null);
      setWarningMessage("");
      return;
    }
    const grinder = grinders.find((g) => g.id === Number(id));
    if (grinder) {
      setSelectedGrinder(grinder);
      if (!grinder.espresso_support) {
        setWarningMessage(
          grinder.is_ceramic
            ? `${grinder.brand} ${grinder.model} uses a ceramic burr system with lower stability. It's not recommended for espresso due to high particle inconsistency (fines).`
            : `${grinder.brand} ${grinder.model} is not recommended for espresso brewing due to its step distance being too large for precise micro-adjustments.`,
        );
      } else {
        setWarningMessage("");
      }
    }
  };

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "number" ? Number(value) : value,
    }));
  };

  return (
    <div className="max-w-5xl mx-auto flex flex-col gap-6">
      {/* Page Header */}
      <div>
        <h2 className="text-xl font-bold tracking-tight text-slate-100 flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-amber-500" /> AI Recipe Maker
        </h2>
        <p className="text-xs text-slate-400">
          Create, test, and log your manual brew recipes with advanced AI
          evaluation.
        </p>
      </div>

      {/* Grid Layout Form */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Section 1 */}
          <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-4">
            <h3 className="text-xs font-bold text-amber-500 uppercase tracking-wider">
              1. Beans & Equipment
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-slate-400">
                  Bean Name
                </label>
                <input
                  type="text"
                  name="bean_name"
                  placeholder="e.g., Ethiopia Yirgacheffe"
                  onChange={handleInputChange}
                  className="bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-sm outline-none focus:border-amber-500 text-white"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-slate-400">
                  Roast Date
                </label>
                <input
                  type="date"
                  name="roast_date"
                  onChange={handleInputChange}
                  className="bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-sm outline-none focus:border-amber-500 text-white"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-slate-400">
                  Select Grinder
                </label>
                <select
                  onChange={(e) => handleGrinderChange(e.target.value)}
                  className="bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-sm outline-none focus:border-amber-500 text-white"
                >
                  <option value="">-- Choose Your Gear --</option>
                  {grinders.map((grinder) => (
                    <option key={grinder.id} value={grinder.id}>
                      {grinder.brand} - {grinder.model}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-slate-400">
                  Grind Size (Clicks)
                </label>
                <input
                  type="number"
                  name="grind_size_clicks"
                  placeholder="e.g., 18"
                  onChange={handleInputChange}
                  className="bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-sm outline-none focus:border-amber-500 text-white"
                />
              </div>
            </div>
            {selectedGrinder && !selectedGrinder.espresso_support && (
              <GeneralAlert title="Not Recommended" body={warningMessage} />
            )}
          </div>

          {/* Section 2 */}
          <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-4">
            <h3 className="text-xs font-bold text-amber-500 uppercase tracking-wider">
              2. Brew Parameters & Sensory Evaluation
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-slate-400">
                  Coffee (g)
                </label>
                <input
                  type="number"
                  name="coffee_gram"
                  defaultValue={15}
                  onChange={handleInputChange}
                  className="bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-sm outline-none text-white text-center"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-slate-400">
                  Water (g)
                </label>
                <input
                  type="number"
                  name="water_gram"
                  defaultValue={225}
                  onChange={handleInputChange}
                  className="bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-sm outline-none text-white text-center"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-slate-400">
                  Temp (°C)
                </label>
                <input
                  type="number"
                  name="water_temp_celsius"
                  defaultValue={92}
                  onChange={handleInputChange}
                  className="bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-sm outline-none text-white text-center"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-slate-400">
                  Time (s)
                </label>
                <input
                  type="number"
                  name="brew_time_seconds"
                  defaultValue={150}
                  onChange={handleInputChange}
                  className="bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-sm outline-none text-white text-center"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              {["bitterness", "acidity", "sweetness", "body"].map((sensory) => (
                <div
                  key={sensory}
                  className="flex flex-col gap-1.5 bg-slate-950 p-3 rounded-lg border border-slate-800/60"
                >
                  <div className="flex justify-between text-xs font-medium capitalize">
                    <span className="text-slate-400">{sensory}</span>
                    <span className="text-amber-500">
                      {formData[sensory as keyof typeof formData]}/5
                    </span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="5"
                    name={sensory}
                    defaultValue="3"
                    onChange={handleInputChange}
                    className="w-full accent-amber-500 bg-slate-800 h-1 rounded-lg appearance-none cursor-pointer"
                  />
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-slate-400">
                Review Notes
              </label>
              <textarea
                name="user_review"
                rows={3}
                placeholder="Describe flavor notes, aroma, or overall extraction feedback..."
                onChange={handleInputChange}
                className="bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-sm outline-none focus:border-amber-500 text-white resize-none"
              />
            </div>
          </div>
        </div>

        {/* Live Summary */}
        <div className="lg:col-span-1">
          <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl flex flex-col justify-between h-full sticky top-0">
            <div className="space-y-4">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider border-b border-slate-800 pb-2">
                ⚡ Live Summary
              </h3>
              <div className="space-y-2.5 text-sm">
                <div className="flex justify-between border-b border-slate-800/40 py-1">
                  <span className="text-slate-500">Beans</span>
                  <span className="text-slate-300 font-medium">
                    {formData.bean_name || "Not specified"}
                  </span>
                </div>
                <div className="flex justify-between border-b border-slate-800/40 py-1">
                  <span className="text-slate-500">Ratio</span>
                  <span className="text-amber-500 font-semibold">
                    1 :{" "}
                    {(
                      formData.water_gram / (formData.coffee_gram || 1)
                    ).toFixed(1)}
                  </span>
                </div>
                <div className="flex justify-between border-b border-slate-800/40 py-1">
                  <span className="text-slate-500">Target Time</span>
                  <span className="text-slate-300">
                    {Math.floor(formData.brew_time_seconds / 60)}m{" "}
                    {formData.brew_time_seconds % 60}s
                  </span>
                </div>
              </div>
              <div className="bg-amber-500/5 border border-amber-500/20 p-4 rounded-xl space-y-3 mt-4">
                <div className="flex items-center gap-1.5 text-[10px] font-bold text-amber-500 uppercase tracking-wider">
                  ✨ AI Recommendation
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  BeanMind AI has mapped your grinder profile. Click below to
                  view your personalized multi-phase pouring intervals.
                </p>

                {/* TOMBOL TRIGGER MODAL */}
                <button
                  type="button"
                  onClick={() => setIsGuideOpen(true)}
                  className="w-full bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 border border-amber-500/30 text-xs font-semibold py-2 px-3 rounded-lg transition-colors flex items-center justify-center gap-1.5"
                >
                  <span>View AI Brew Guide</span>
                </button>
              </div>
            </div>

            <button className="w-full bg-linear-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-slate-950 font-bold py-3 px-4 rounded-xl shadow-md text-sm transition-all transform active:scale-95 mt-6">
              Save Brew Log 💾
            </button>
          </div>
        </div>
      </div>
      <BrewGuideDialog
        isOpen={isGuideOpen}
        onClose={() => setIsGuideOpen(false)}
        beanName={formData.bean_name}
        grinderName={
          selectedGrinder
            ? `${selectedGrinder.brand} ${selectedGrinder.model}`
            : "Selected Grinder"
        }
        clicks={formData.grind_size_clicks}
      />
    </div>
  );
}
