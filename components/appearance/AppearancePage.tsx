'use client';

import { Check, Palette, Sparkles } from 'lucide-react';
import { AccentPalette } from '@/lib/types';
import { useAppDispatch, useAppState } from '@/lib/store';

const palettes: {
  id: AccentPalette;
  name: string;
  description: string;
  colors: [string, string, string, string, string];
}[] = [
  {
    id: 'electric',
    name: 'Electric',
    description: 'Bright teal and violet for focused momentum.',
    colors: ['#83e6d5', '#b6a1ed', '#ff8290', '#f3bb6a', '#74d6a5'],
  },
  {
    id: 'sunrise',
    name: 'Sunrise',
    description: 'Warm, energetic tones to start strong.',
    colors: ['#fdba74', '#f9a8d4', '#fda4af', '#fcd34d', '#86efac'],
  },
  {
    id: 'aurora',
    name: 'Aurora',
    description: 'Dreamy purples with a fresh mint lift.',
    colors: ['#c4b5fd', '#a78bfa', '#f0abfc', '#fcd34d', '#6ee7b7'],
  },
  {
    id: 'ocean',
    name: 'Ocean',
    description: 'Cool blues and turquoise for a calm flow.',
    colors: ['#7dd3fc', '#93c5fd', '#f9a8d4', '#fcd34d', '#5eead4'],
  },
  {
    id: 'citrus',
    name: 'Citrus',
    description: 'A crisp lime accent for a lively workspace.',
    colors: ['#bef264', '#c4b5fd', '#f9a8d4', '#fcd34d', '#86efac'],
  },
  {
    id: 'berry',
    name: 'Berry',
    description: 'Vibrant berry tones with a polished edge.',
    colors: ['#f9a8d4', '#d8b4fe', '#fda4af', '#fcd34d', '#6ee7b7'],
  },
  {
    id: 'forest',
    name: 'Forest',
    description: 'Grounded greens for steady, clear progress.',
    colors: ['#86efac', '#c4b5fd', '#fda4af', '#fcd34d', '#6ee7b7'],
  },
  {
    id: 'ember',
    name: 'Ember',
    description: 'Confident reds and warm orange highlights.',
    colors: ['#fca5a5', '#fdba74', '#fda4af', '#fcd34d', '#86efac'],
  },
  {
    id: 'midnight',
    name: 'Midnight',
    description: 'Deep indigo accents with a cool glow.',
    colors: ['#a5b4fc', '#c4b5fd', '#f9a8d4', '#fcd34d', '#6ee7b7'],
  },
  {
    id: 'blossom',
    name: 'Blossom',
    description: 'Playful pinks and purples for fresh ideas.',
    colors: ['#f0abfc', '#c4b5fd', '#f9a8d4', '#fcd34d', '#6ee7b7'],
  },
  {
    id: 'graphite',
    name: 'Graphite',
    description: 'A refined monochrome palette with quiet contrast.',
    colors: ['#cbd5e1', '#94a3b8', '#fda4af', '#fcd34d', '#86efac'],
  },
  {
    id: 'terra',
    name: 'Terra',
    description: 'Desert clay, warm sand, and sunlit accents.',
    colors: ['#fdba74', '#d8b4fe', '#fda4af', '#fde68a', '#86efac'],
  },
  {
    id: 'cyberpop',
    name: 'Cyberpop',
    description: 'Neon cyan, ultraviolet, and electric pink.',
    colors: ['#22d3ee', '#c084fc', '#fb7185', '#fde047', '#4ade80'],
  },
  {
    id: 'arctic',
    name: 'Arctic',
    description: 'Glacial blues and crisp, cool highlights.',
    colors: ['#7dd3fc', '#a5b4fc', '#f9a8d4', '#fcd34d', '#5eead4'],
  },
  {
    id: 'botanical',
    name: 'Botanical',
    description: 'Fresh leaf greens with gentle garden tones.',
    colors: ['#bef264', '#c4b5fd', '#f9a8d4', '#fcd34d', '#86efac'],
  },
  {
    id: 'arcade',
    name: 'Retro Arcade',
    description: 'Pixel-era cyan, magenta, and high-score lime.',
    colors: ['#5eead4', '#d8b4fe', '#fb7185', '#facc15', '#a3e635'],
  },
  {
    id: 'champagne',
    name: 'Champagne',
    description: 'Soft gold and rose with a polished finish.',
    colors: ['#f6d58a', '#e7b5c8', '#ff9a9e', '#f7c873', '#bbd49b'],
  },
  {
    id: 'alpine',
    name: 'Alpine',
    description: 'Clear mountain blues balanced by evergreen.',
    colors: ['#93c5fd', '#c4b5fd', '#fda4af', '#fcd34d', '#6ee7b7'],
  },
  {
    id: 'sakura',
    name: 'Sakura',
    description: 'Cherry blossom pink with a calm spring glow.',
    colors: ['#f9a8d4', '#c4b5fd', '#fda4af', '#fde68a', '#86efac'],
  },
  {
    id: 'cosmic',
    name: 'Cosmic',
    description: 'Deep-space indigo, nebula violet, and starlight.',
    colors: ['#a5b4fc', '#c084fc', '#f0abfc', '#fcd34d', '#5eead4'],
  },
  {
    id: 'lowglow',
    name: 'Low Glow',
    description: 'Soft cool light or deep slate tones designed to save power on OLED screens.',
    colors: ['#80d5c7', '#b6a4e8', '#ed9bb0', '#e7c779', '#8dc7a8'],
  },
];

export default function AppearancePage() {
  const { accentPalette, glassmorphism } = useAppState();
  const dispatch = useAppDispatch();

  return (
    <div className="mx-auto max-w-6xl space-y-8 p-5 sm:p-8">
      <header className="space-y-4">
        <div className="page-kicker flex items-center gap-2">
          <Sparkles size={14} />
          Make it yours
        </div>
        <div className="space-y-3">
          <h1 className="page-title">Your space, your energy.</h1>
          <p className="page-description">
            Choose a coordinated palette for your accents, backgrounds, and text.
            Your choice is saved automatically and works in both light and dark mode.
          </p>
        </div>
      </header>

      <section aria-labelledby="palette-heading" className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 id="palette-heading" className="section-title">Color palettes</h2>
            <p className="mt-1 text-sm" style={{ color: 'var(--text-secondary)' }}>
              Each palette coordinates interface colors while preserving your light or dark mode.
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs" style={{ color: 'var(--text-secondary)' }}>
            <Palette size={14} />
            <span>{palettes.length} palettes</span>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {palettes.map(palette => {
            const selected = accentPalette === palette.id;

            return (
              <button
                key={palette.id}
                type="button"
                aria-pressed={selected}
                onClick={() => dispatch({ type: 'SET_ACCENT_PALETTE', payload: palette.id })}
                className="surface-card group relative overflow-hidden p-4 text-left transition duration-200 hover:-translate-y-1"
                style={{
                  borderColor: selected ? palette.colors[0] : 'var(--glass-border)',
                  boxShadow: selected
                    ? `0 0 0 1px ${palette.colors[0]}, var(--surface-shadow), var(--glass-highlight)`
                    : undefined,
                }}>
                <div className="mb-4 flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
                      {palette.name}
                    </h3>
                    <p className="mt-1 text-sm" style={{ color: 'var(--text-secondary)' }}>
                      {palette.description}
                    </p>
                  </div>
                  <span
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border"
                    aria-hidden="true"
                    style={{
                      color: selected ? 'var(--bg-primary)' : 'transparent',
                      backgroundColor: selected ? palette.colors[0] : 'transparent',
                      borderColor: selected ? palette.colors[0] : 'var(--border)',
                    }}>
                    <Check size={15} />
                  </span>
                </div>

                <div
                  className="rounded-xl border p-3"
                  style={{
                    backgroundColor: `color-mix(in srgb, ${palette.colors[0]} 8%, var(--bg-primary))`,
                    borderColor: `color-mix(in srgb, ${palette.colors[0]} 24%, var(--border))`,
                  }}>
                  <div className="mb-3 flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      {palette.colors.slice(0, 3).map((color, index) => (
                        <span
                          key={color}
                          className="h-2.5 w-2.5 rounded-full"
                          aria-hidden="true"
                          style={{ backgroundColor: color, opacity: 1 - index * 0.12 }}
                        />
                      ))}
                    </div>
                    <span className="mono text-[10px]" style={{ color: 'var(--text-secondary)' }}>
                      TODAY
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-sm font-bold"
                      style={{
                        color: 'var(--bg-primary)',
                        background: `linear-gradient(135deg, ${palette.colors[0]}, ${palette.colors[1]})`,
                      }}>
                      72
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="mb-1.5 h-2 w-2/3 rounded-full" style={{ backgroundColor: 'var(--text-primary)', opacity: 0.8 }} />
                      <div className="h-1.5 w-full overflow-hidden rounded-full" style={{ backgroundColor: 'var(--bg-tertiary)' }}>
                        <div className="h-full w-3/4 rounded-full" style={{ backgroundColor: palette.colors[0] }} />
                      </div>
                    </div>
                    <span className="text-xs font-semibold" style={{ color: selected ? 'var(--accent-cyan)' : 'var(--text-secondary)' }}>+12%</span>
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-2" aria-label="Palette accent colors">
                  {palette.colors.map(color => (
                    <span
                      key={color}
                      className="h-5 flex-1 rounded-full"
                      aria-hidden="true"
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
                {selected && (
                  <span className="sr-only" aria-live="polite">
                    {palette.name} palette selected
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="glassmorphism-heading" className="space-y-4">
        <div>
          <h2 id="glassmorphism-heading" className="section-title">Glassmorphism</h2>
          <p id="glassmorphism-description" className="mt-1 text-sm" style={{ color: 'var(--text-secondary)' }}>
            Use translucent, softly blurred surfaces throughout the app. The effect follows your selected palette and light or dark mode.
          </p>
        </div>
        <div className="surface-card flex items-center justify-between gap-5 p-4 sm:p-5">
          <div>
            <h3 className="font-semibold" style={{ color: 'var(--text-primary)' }}>
              Glass effect
            </h3>
            <p className="mt-1 text-sm" style={{ color: 'var(--text-secondary)' }}>
              {glassmorphism
                ? 'On — panels have a translucent finish.'
                : 'Off — panels use solid surfaces.'}
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={glassmorphism}
            aria-labelledby="glassmorphism-heading"
            aria-describedby="glassmorphism-description"
            onClick={() => dispatch({ type: 'SET_GLASSMORPHISM', payload: !glassmorphism })}
            className="relative inline-flex h-7 w-12 shrink-0 items-center rounded-full border transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{
              backgroundColor: glassmorphism ? 'var(--accent-cyan)' : 'var(--bg-tertiary)',
              borderColor: glassmorphism ? 'var(--accent-cyan)' : 'var(--border)',
              color: glassmorphism ? 'var(--accent-contrast)' : 'var(--text-secondary)',
            }}
          >
            <span
              className={`h-5 w-5 rounded-full bg-white shadow-sm transition-transform ${glassmorphism ? 'translate-x-5' : 'translate-x-0'}`}
              aria-hidden="true"
            />
          </button>
        </div>
      </section>

      <aside className="surface-card flex items-start gap-3 p-4 sm:p-5">
        <div
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl"
          style={{ color: 'var(--accent-cyan)', backgroundColor: 'color-mix(in srgb, var(--accent-cyan) 14%, transparent)' }}>
          <Sparkles size={17} />
        </div>
        <div>
          <h2 className="font-semibold" style={{ color: 'var(--text-primary)' }}>Keep your preferred contrast</h2>
          <p className="mt-1 text-sm" style={{ color: 'var(--text-secondary)' }}>
            Palettes coordinate accent, surface, and text colors. Use the light/dark control in the header to switch contrast modes.
          </p>
        </div>
      </aside>
    </div>
  );
}
