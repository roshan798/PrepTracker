import Link from 'next/link';

const FEATURES = [
  {
    icon: '🗺️',
    title: 'Structured learning roadmaps',
    description:
      'Follow focused paths for DSA, LeetCode patterns, System Design, and GenAI + Agentic AI, or create a roadmap that fits your goals.',
  },
  {
    icon: '🧭',
    title: 'See what to learn next',
    description:
      'Explore prerequisite graphs for System Design and GenAI to understand how concepts connect before you move on.',
  },
  {
    icon: '💻',
    title: 'Practice with context',
    description:
      'Track problem status, keep notes beside your work, and record solution code and complexity where you need them.',
  },
  {
    icon: '🔁',
    title: 'Review at the right time',
    description:
      'Revisit completed problems through a spaced-repetition queue and rate how well you recalled each solution.',
  },
  {
    icon: '📈',
    title: 'Make progress visible',
    description:
      'Focus sessions, completed problems, notes, and review recall feed your metrics, with optional manual corrections.',
  },
  {
    icon: '📝',
    title: 'Keep useful study notes',
    description:
      'Capture quick notes, organize them with tags, and turn your notes into flashcards for another way to review.',
  },
];

const WORKFLOW = [
  {
    title: 'Choose a learning path',
    description: 'Pick a roadmap that matches the role or skill you are preparing for.',
  },
  {
    title: 'Work through topics and problems',
    description: 'Track progress as you study, and keep notes and solutions with your work.',
  },
  {
    title: 'Return for focused review',
    description: 'Use the review queue to revisit completed problems and strengthen recall.',
  },
  {
    title: 'Adjust using your progress',
    description: 'Use your metrics to see what is moving forward and decide what to focus on next.',
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-14 px-5 py-10 md:px-8 md:py-14">
      <header className="max-w-3xl space-y-5">
        <p className="page-kicker">A calmer way to prepare</p>
        <h1 className="page-title">
          Make your software interview prep clear, focused, and measurable.
        </h1>
        <p className="page-description">
          PrepTracker is a study planner for developers preparing for technical
          interviews. Organize DSA, LeetCode, System Design, and GenAI learning
          into practical roadmaps, then keep your practice, reviews, notes, and
          progress together.
        </p>
        <div className="flex flex-wrap gap-3 pt-1">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center rounded-xl px-5 py-2.5 text-sm font-semibold transition hover:-translate-y-0.5"
            style={{ background: 'var(--accent-cyan)', color: 'var(--bg-primary)' }}
          >
            Explore PrepTracker
          </Link>
          <a
            href="https://github.com/roshan798/PrepTracker"
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center rounded-xl border px-5 py-2.5 text-sm font-semibold transition hover:-translate-y-0.5"
            style={{ borderColor: 'var(--border)', color: 'var(--text-primary)' }}
          >
            View the source
          </a>
        </div>
      </header>

      <section aria-labelledby="features-heading" className="space-y-5">
        <div className="max-w-2xl space-y-2">
          <h2 id="features-heading" className="section-title">
            Everything in one study workflow
          </h2>
          <p className="page-description">
            Move from deciding what to learn to practicing, reviewing, and
            understanding your progress without scattering your prep across tools.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => (
            <article key={feature.title} className="surface-card h-full p-5">
              <span className="mb-3 block text-2xl" aria-hidden="true">
                {feature.icon}
              </span>
              <h3 className="mb-2 font-semibold text-[var(--text-primary)]">
                {feature.title}
              </h3>
              <p className="text-sm leading-6 text-[var(--text-secondary)]">
                {feature.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="workflow-heading" className="space-y-5">
        <div className="max-w-2xl space-y-2">
          <h2 id="workflow-heading" className="section-title">
            A simple loop for consistent preparation
          </h2>
          <p className="page-description">
            PrepTracker is designed to help turn a large interview goal into
            small, repeatable study sessions.
          </p>
        </div>
        <ol className="grid gap-4 sm:grid-cols-2">
          {WORKFLOW.map((step, index) => (
            <li key={step.title} className="surface-card flex gap-4 p-5">
              <span
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold"
                style={{
                  background: 'var(--accent-cyan)',
                  color: 'var(--bg-primary)',
                }}
                aria-hidden="true"
              >
                {index + 1}
              </span>
              <div>
                <h3 className="mb-1 font-semibold text-[var(--text-primary)]">
                  {step.title}
                </h3>
                <p className="text-sm leading-6 text-[var(--text-secondary)]">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
        <p className="text-sm leading-6 text-[var(--text-secondary)]">
          For extra practice, PrepTracker also includes flashcards, weekly
          reports, and timed interview simulations.
        </p>
      </section>

      <section aria-labelledby="privacy-heading" className="space-y-5">
        <div className="max-w-2xl space-y-2">
          <h2 id="privacy-heading" className="section-title">
            Your study data, in your browser
          </h2>
          <p className="page-description">
            PrepTracker does not require an account. Your roadmaps, notes, and
            study progress are saved in this browser rather than synced to an
            app database.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <article className="surface-card p-5">
            <h3 className="mb-2 font-semibold text-[var(--text-primary)]">
              Portable progress
            </h3>
            <p className="text-sm leading-6 text-[var(--text-secondary)]">
              Export your data as a JSON backup and import it later. Browser
              storage is not automatically shared across devices, so keep an
              export if you need a separate backup.
            </p>
          </article>
          <article className="surface-card p-5">
            <h3 className="mb-2 font-semibold text-[var(--text-primary)]">
              Clear about analytics
            </h3>
            <p className="text-sm leading-6 text-[var(--text-secondary)]">
              The hosted site uses Vercel Analytics for site-usage measurements.
              This is separate from your study content, which remains in local
              browser storage.
            </p>
          </article>
        </div>
      </section>

      <footer className="flex flex-wrap items-center justify-between gap-4 border-t pt-6 text-sm text-[var(--text-secondary)]" style={{ borderColor: 'var(--border)' }}>
        <p>Prepare with a plan. Keep your progress visible.</p>
        <Link
          href="/"
          className="font-semibold transition hover:opacity-80"
          style={{ color: 'var(--accent-cyan)' }}
        >
          Start planning your prep
        </Link>
      </footer>
    </div>
  );
}
