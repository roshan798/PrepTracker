# PrepTracker 🚀

A personal interview-preparation tracker for developers, with focused paths for DSA, system design, Java Spring Boot backend, GenAI, and HR or behavioral rounds.

## Features
- ✅ Five interview-focused built-in paths for DSA, System Design, Java Spring Boot backend, GenAI, and HR/behavioral preparation
- ✅ HR screening questions with answer frameworks and practical guidance notes
- ✅ Custom roadmap creation
- ✅ Pin roadmaps and manually reorder them from the dashboard; order is saved locally
- ✅ Leaf-level status tracking with automatic topic and subtopic progress
- ✅ Resume the last page and scroll position when reopening from the dashboard; explicit links are honored
- ✅ Notes editor per topic/subtopic
- ✅ Split problem workspace with syntax-highlighted solutions, notes, and complexity selectors
- ✅ Interactive prerequisite graphs for System Design and GenAI roadmaps
- ✅ Spaced-repetition queue for completed problems with recall-based review intervals
- ✅ Pomodoro focus timer that logs completed 25-minute sessions to Metrics
- ✅ Metrics automatically track focus time, completed problems, notes, and review recall, with optional manual corrections
- ✅ Quick notes with a floating Markdown capture editor, tags, and roadmap links
- ✅ Searchable Notes page with tag and study-item filters
- ✅ Problem checklist with difficulty badges
- ✅ Progress bars everywhere
- ✅ Dark/Light mode toggle
- ✅ localStorage persistence for roadmap data and last location
- ✅ Import/Export JSON backup
- ✅ Filter by status + search
- ✅ Theme-aware gradient route loading indicator
- ✅ Compact, mobile-optimized roadmap layouts
- ✅ Thumb-friendly mobile bottom navigation with quick access to roadmaps
- ✅ Study streaks and XP leveling (10 XP per completed problem, 25 per topic, and 1 per 10 study minutes)
- ✅ Confetti on 100% completion 🎉
- ✅ PWA-ready (installable on mobile)
- ✅ Mobile responsive

## Metrics and automatic tracking

Metrics are collected from normal study activity: completed focus timers record study time and topic when available, roadmap problem completions are counted once on their completion date, new notes are counted, and review ratings contribute to recall statistics. Confidence and mood are only included after you explicitly rate them.

Use **Edit Metrics** on the Metrics page to correct study time or completed-problem counts, set an optional daily target, add topics, and enter or revise mood, confidence, and distractions for today or a past date. Metrics remain in local browser storage and can be exported as CSV.

## Setup

```bash
# 1. Create a new Next.js app
npx create-next-app@latest preptracker --typescript --tailwind --eslint --app --src-dir=false --import-alias='@/*'

# 2. Copy all files from this package into the project root

# 3. Install dependencies
npm install lucide-react

# 4. Run the development server
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## File Structure

```
preptracker/
├── app/
│   ├── layout.tsx          # Root layout with AppProvider
│   ├── page.tsx            # Dashboard home
│   ├── globals.css         # Global styles + animations
│   └── roadmaps/[id]/
│       └── page.tsx        # Roadmap detail page
├── components/
│   ├── AppShell.tsx        # Layout wrapper (sidebar + header)
│   ├── layout/
│   │   ├── Sidebar.tsx     # Navigation sidebar
│   │   └── Header.tsx      # Top header (theme, import/export)
│   ├── dashboard/
│   │   ├── Dashboard.tsx   # Dashboard with stats
│   │   └── RoadmapCard.tsx # Roadmap card component
│   ├── roadmap/
│   │   ├── RoadmapView.tsx # Full roadmap detail view
│   │   ├── TopicItem.tsx   # Collapsible topic row
│   │   └── SubtopicItem.tsx# Subtopic with problem checklist
│   ├── modals/
│   │   ├── AddRoadmapModal.tsx
│   │   └── AddTopicModal.tsx
│   └── ui/
│       ├── ProgressBar.tsx
│       ├── StatusSelect.tsx
│       ├── Toast.tsx
│       └── Confetti.tsx
├── lib/
│   ├── types.ts            # TypeScript interfaces
│   ├── data.ts             # Hardcoded roadmap data (200+ problems)
│   ├── store.tsx           # Context + useReducer state
│   └── utils.ts            # Helpers
└── public/
    └── manifest.json       # PWA manifest
```

## Creating Your Own Roadmap

Want a fully custom roadmap? Edit the predefined data directly.

### Steps

**1. Clone the repo**
```bash
git clone <your-fork>
cd preptracker
```

**2. Open `data/interviewRoadmaps.ts`**

Built-in paths are defined in `INTERVIEW_ROADMAPS`. Each path is assembled from topics, sections, and interview questions; question seeds can include optional `notes` and `difficulty`.

**3. Add a roadmap entry**
```ts
createRoadmap('my-interview-prep', 'My Interview Prep', 'Short description', '🎯', 'cyan', '3 stages', [
  {
    id: 'topic-1',
    name: 'Core concepts',
    description: 'What this stage covers',
    sections: [
      {
        id: 'section-1',
        name: 'Interview questions',
        questions: [
          { id: 'question-1', name: 'Add a question here', notes: 'Optional answer guidance.' },
        ],
      },
    ],
  },
]);
```

**4. Let AI generate it for you**

Paste this prompt into ChatGPT / Claude:

> "Generate an interview-focused roadmap using the topic, section, and question seed shapes in `data/interviewRoadmaps.ts`. Include concise answer guidance in `notes` where useful."

Then add the result to `INTERVIEW_ROADMAPS`.

**5. Restart the dev server**
```bash
npm run dev
```

Your roadmap will appear in the sidebar automatically.

> **Tip:** After customizing, use the **Export** button to back up your progress as JSON — it captures your statuses, notes, and problem completions.

## Tech Stack
- **Next.js 16** (App Router)
- **TypeScript** (strict)
- **Tailwind CSS**
- **React Context + useReducer** (state)
- **localStorage** (persistence, auto-save)
- **Lucide React** (icons)
- **Custom CSS** (animations, fonts from Google Fonts)

## Data Persistence
All data is stored in `localStorage` under the key `prepTrackerData`. Use the Export button to download a JSON backup, and Import to restore.
