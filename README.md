# ☕ BeanMind
An AI-powered manual coffee brewing co-pilot and dynamic recipe generator built for global slow bar enthusiasts. BeanMind eliminates the guesswork from manual extractions by mapping particle consistency across hundreds of manual grinders and generating real-time, multi-phase pouring guides based on sensory feedback loops.

## 🚀 Key Features
AI-Guided Multi-Phase Recipes: Generates real-time, step-by-step pouring intervals (Blooming, Sweetness, and Acidity phases) with exact timing and water weight metrics.

Intelligent Grinder Profiling: Automatically triggers safe-zone click recommendations based on relational master database ranges (e.g., Timemore C2S, steel vs. ceramic burrs) to prevent micro-adjustment failure.

Sensory Evaluation Feedback Loop: Evaluates user-submitted extraction notes (bitterness, acidity, sweetness, body) to mathematically calibrate click adjustments for subsequent batches.

Modern SaaS Analytics Dashboard: Tracks brewing frequency, extraction consistency, and equipment usage distributions on a clean, production-ready UI layout.

## 🛠️ Tech Stack
### 📂 Project Architecture
The system utilizes a modular, highly scalable file structure leveraging Next.js Shared Layouts to isolate global navigation elements from independent feature routing:

```text
app/
├── dashboard/
│   ├── components/
│   │   ├── navbar.tsx              # Global header with profile menu dropdowns
│   │   ├── sidebar.tsx             # Active state router tracking current paths
│   │   └── brew_guide_dialog.tsx   # Loop-rendered array processor for multi-pour guides
│   ├── ai-recipe-maker/
│   │   └── page.tsx                # Context-aware configuration form with automated math tools
│   ├── layout.tsx                  # Root wrapper injecting persistent viewport boundaries
│   └── page.tsx                    # System overview tracking batch metric summaries
├── page.tsx                        # Global production-ready landing page
```

## 🔧 Installation & Local Setup
Follow these steps to run the development server locally on your machine:

Clone the repository:
```bash
git clone https://github.com/yourusername/beanmind.git
cd beanmind
```

Install dependencies:
```bash
npm install
```

Configure Environment Variables:
Create a .env.local file in the root directory and inject your Supabase credentials:
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_public_key
```

Initialize Database Presets:
Execute the structural relational data queries inside your Supabase SQL editor to scaffold the required relational columns:
```sql
ALTER TABLE grinders ADD COLUMN is_ceramic_burr BOOLEAN DEFAULT FALSE;
```

Fire up the engine:
```bash
npm run dev
```
Open http://localhost:3000 inside your browser to view the running platform.

## 🎯 Production Engineering Principles Followed
- Zero-Overhead Maintainability: Decoupled input modules ensure that expanding the global database to support thousands of manual grinders requires zero frontend code modifications.

- Asynchronous State Integrity: Form operations are hard-isolated from asynchronous rendering cycles to avoid undefined reference leaks.

- Optimized Responsiveness: Viewports are fully responsive, keeping desktop configurations side-by-side while stacking cleanly on mobile screen boundaries.
