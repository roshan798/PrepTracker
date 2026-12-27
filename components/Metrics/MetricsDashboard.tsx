'use client';

import { useState, useMemo } from 'react';
import {
  AreaChart, Area,
  PieChart, Pie, Cell, XAxis, YAxis, Tooltip,
  ResponsiveContainer, CartesianGrid
} from 'recharts';
import { useMetrics } from './metricsStore';
import { formatMinutes, getDateRange, computeSummary, getTrackedActivityCount, localDateStr, todayStr } from './helpers';
import { DailyMetric } from './types';
import DailyLogModal from './DailyLogModal';
import styles from "../shared/metrics.module.css";

// ─── Constants ────────────────────────────────────────────────────────────────

type Period = 'today' | 'week' | 'month' | 'quarter';

const TOPIC_COLORS = ['#06b6d4', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444', '#ec4899'];

// ─── Stat Card ────────────────────────────────────────────────────────────────

function StatCard({ icon, label, value, sub, accent = '#06b6d4', delay = 0 }:
  { icon: string; label: string; value: string; sub?: string; accent?: string; delay?: number }) {
  return (
    <div className={styles['metrics-stat-card']} style={{ animationDelay: `${delay}ms` }}>
      <div className={styles['metrics-stat-icon']} style={{ color: accent, background: `${accent}18`, borderColor: `${accent}30` }}>
        {icon}
      </div>
      <div className={styles['metrics-stat-value']} style={{ color: 'var(--text-primary)' }}>{value}</div>
      <div className={styles['metrics-stat-label']} style={{ color: 'var(--text-secondary)' }}>{label}</div>
      {sub && <div className={styles['metrics-stat-sub']} style={{ color: accent }}>{sub}</div>}
    </div>
  );
}

// ─── Heatmap ─────────────────────────────────────────────────────────────────

function StudyHeatmap({ logs }: { logs: DailyMetric[] }) {
  const today = new Date();
  const cells = [];
  for (let i = 89; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const dateStr = localDateStr(d);
    const log = logs.find(l => l.date === dateStr);
    const activities = log ? getTrackedActivityCount(log) : 0;
    const intensity = activities === 0 ? 0 : activities === 1 ? 1 : activities === 2 ? 2 : activities === 3 ? 3 : 4;
    cells.push({ dateStr, activities, intensity });
  }

  const intensityColor = (n: number) => {
    if (n === 0) return 'rgba(255,255,255,0.05)';
    if (n === 1) return 'rgba(6,182,212,0.2)';
    if (n === 2) return 'rgba(6,182,212,0.45)';
    if (n === 3) return 'rgba(6,182,212,0.7)';
    return '#06b6d4';
  };

  return (
    <div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '3px' }}>
        {cells.map((c, i) => (
          <div key={i} title={`${c.dateStr}: ${c.activities} tracked activit${c.activities === 1 ? 'y' : 'ies'}`}
            style={{
              width: 12, height: 12, borderRadius: 3,
              background: intensityColor(c.intensity),
              border: c.dateStr === todayStr() ? '1px solid #06b6d4' : 'none',
              cursor: 'default',
            }}
          />
        ))}
      </div>
      <div className="flex gap-2 mt-2 items-center">
        <span className="text-xs" style={{ color: 'var(--text-secondary)', fontFamily: 'ui-monospace, monospace' }}>Less</span>
        {[0, 1, 2, 3, 4].map(n => (
          <div key={n} style={{ width: 10, height: 10, borderRadius: 2, background: intensityColor(n) }} />
        ))}
        <span className="text-xs" style={{ color: 'var(--text-secondary)', fontFamily: 'ui-monospace, monospace' }}>More</span>
      </div>
    </div>
  );
}

// ─── Custom Tooltip ───────────────────────────────────────────────────────────

function ChartTooltip({ active, payload, label, unit = '' }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)', borderRadius: 8, padding: '8px 12px', fontFamily: 'ui-monospace, monospace', fontSize: 11 }}>
      <div style={{ color: 'var(--text-secondary)', marginBottom: 4 }}>{label}</div>
      {payload.map((p: any, i: number) => (
        <div key={i} style={{ color: p.color }}>{p.value}{unit}</div>
      ))}
    </div>
  );
}

// ─── Main Dashboard ───────────────────────────────────────────────────────────

export default function MetricsDashboard() {
  const {
    hydrated,
    logs,
    getTodayLog,
    getLogForDate,
    saveLog,
    activeSessionStart,
    startSession,
    stopSession,
    exportCSV,
  } = useMetrics();
  const [period, setPeriod] = useState<Period>('week');
  const [showModal, setShowModal] = useState(false);

  const dates = useMemo(() => getDateRange(period), [period]);
  const summary = useMemo(() => computeSummary(logs, dates), [logs, dates]);
  const hasTrackedActivity = logs.some(log => getTrackedActivityCount(log) > 0);

  // Build chart data for the selected period
  const chartData = useMemo(() => {
    return dates.map(date => {
      const log = logs.find(l => l.date === date);
      return {
        date: date.slice(5), // MM-DD
        studyTime: log?.totalStudyTime ?? 0,
      };
    });
  }, [logs, dates]);

  const hasTopicFocusTime = summary.topTopics.some(topic => topic.minutes > 0);

  // Show measured focus time when available, otherwise show automatically recorded topic activity.
  const topicPieData = useMemo(() => {
    const total = summary.topTopics.reduce(
      (sum, topic) => sum + (hasTopicFocusTime ? topic.minutes : topic.count),
      0
    );
    return summary.topTopics.map(t => ({
      name: t.name,
      value: total
        ? Math.round(((hasTopicFocusTime ? t.minutes : t.count) / total) * 100)
        : 0,
      count: t.count,
      minutes: t.minutes,
    }));
  }, [hasTopicFocusTime, summary.topTopics]);

  const todayLog = getTodayLog();
  const isStudying = !!activeSessionStart;
  const recentSessions = useMemo(() => logs
    .flatMap(log => log.sessions.map(session => ({ ...session, date: log.date })))
    .sort((a, b) => b.startTime.localeCompare(a.startTime))
    .slice(0, 7), [logs]);

  if (!hydrated) {
    return (
      <div className="flex items-center justify-center h-64">
        <div style={{ color: 'var(--text-secondary)', fontFamily: 'ui-monospace, monospace', fontSize: 13 }}>
          Loading metrics...
        </div>
      </div>
    );
  }

  return (
    <>
      <div className={`${styles['metrics-root']} p-5 md:p-8 max-w-7xl mx-auto`}
      >
        {/* ── Header ── */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <div className="page-kicker mb-2">Your habits, measured</div>
            <h1 className="page-title">
              Prep Metrics<span className="text-cyan-400">.</span>
            </h1>
            <p className="mt-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
              {summary.studySessions} focus session{summary.studySessions !== 1 ? 's' : ''} in this period · {summary.streak} day streak 🔥
            </p>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            {/* Period selector */}
            <div className="flex gap-1 p-1 rounded-xl" style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border)' }}>
              {(['today', 'week', 'month', 'quarter'] as Period[]).map(p => (
                <button key={p} onClick={() => setPeriod(p)} className={`${styles['period-btn']} ${period === p ? styles.active : ''}`}>
                  {p === 'quarter' ? '90 days' : p}
                </button>
              ))}
            </div>
            <button onClick={() => setShowModal(true)}
              className="px-4 py-2 rounded-xl text-xs font-bold transition-all"
              style={{
                background: isStudying
                  ? 'rgba(239,68,68,0.15)' : 'linear-gradient(135deg, #06b6d4, #0891b2)',
                border: isStudying ? '1px solid rgba(239,68,68,0.4)' : 'none',
                color: isStudying ? '#f87171' : '#fff',
                fontFamily: 'ui-monospace, monospace',
                boxShadow: isStudying ? 'none' : '0 4px 14px rgba(6,182,212,0.3)',
                letterSpacing: '0.04em',
              }}>
              {isStudying ? '⏱ Session Active' : '+ Edit Metrics'}
            </button>
            <button onClick={exportCSV}
              className="px-3 py-2 rounded-xl border text-xs font-semibold transition-all hover:opacity-70"
              style={{ borderColor: 'var(--border)', color: 'var(--text-secondary)', fontFamily: 'ui-monospace, monospace' }}>
              ↓ CSV
            </button>
          </div>
        </div>

        {!hasTrackedActivity ? (
          /* ── Empty State ── */
          <div className={styles['metrics-card']}>
            <div className={styles['empty-state']}>
              <span className={styles['empty-state-icon']}>📈</span>
              <p className={styles['empty-state-title']}>No activity tracked yet</p>
              <p className={styles['empty-state-sub']}>Focus timers record study time. Problem completions, new notes, and review ratings are counted automatically as you use the app.</p>
              <button onClick={() => setShowModal(true)}
                className="px-6 py-3 rounded-xl text-sm font-bold mt-2 transition-all"
                style={{ background: 'linear-gradient(135deg, #06b6d4, #0891b2)', color: '#fff', fontFamily: 'ui-monospace, monospace', boxShadow: '0 4px 14px rgba(6,182,212,0.3)' }}>
                Add or correct daily details →
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-5">
            {/* ── Stat Cards ── */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5">
              <StatCard icon="⏱" label="Study Time" value={formatMinutes(summary.totalStudyMinutes)}
                sub={period === 'today' ? 'today' : period === 'week' ? 'last 7 days' : period === 'month' ? 'last 30 days' : 'last 90 days'}
                accent="#06b6d4" delay={0} />
              <StatCard icon="✅" label="Tasks Completed" value={String(summary.tasksCompleted)}
                sub="tracked automatically"
                accent="#10b981" delay={40} />
              <StatCard icon="⏲" label="Focus Sessions" value={String(summary.studySessions)}
                sub={summary.studySessions ? `${formatMinutes(summary.averageSessionMinutes)} average` : 'from timers'}
                accent="#0ea5e9" delay={80} />
              <StatCard icon="🧠" label="Review Recall" value={summary.recallRate === null ? '—' : `${summary.recallRate}%`}
                sub={`${summary.reviewCount} review${summary.reviewCount === 1 ? '' : 's'} · Good/Easy`}
                accent="#f59e0b" delay={120} />
              <StatCard icon="📝" label="Notes" value={String(summary.notesCreated)}
                accent="#8b5cf6" delay={160} />
            </div>

            {/* ── Study Time Chart ── */}
            <div className={styles['metrics-card']} style={{ animationDelay: '200ms' }}>
              <div className={styles['metrics-card-title']}>⏱ Study Time Trend</div>
              <p className="mb-2 text-xs" style={{ color: 'var(--text-secondary)' }}>
                Study time is measured by the focus and study timers.
              </p>
              <ResponsiveContainer width="100%" height={180}>
                <AreaChart data={chartData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="studyGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="date" interval={period === 'quarter' ? 13 : 'preserveStartEnd'} tick={{ fontSize: 10, fill: 'var(--text-secondary)', fontFamily: 'ui-monospace, monospace' }} tickLine={false} axisLine={false} />
                  <YAxis tick={{ fontSize: 10, fill: 'var(--text-secondary)', fontFamily: 'ui-monospace, monospace' }} tickLine={false} axisLine={false} />
                  <Tooltip content={<ChartTooltip unit=" min" />} />
                  <Area type="monotone" dataKey="studyTime" stroke="#06b6d4" strokeWidth={2} fill="url(#studyGrad)" dot={{ fill: '#06b6d4', r: 3 }} connectNulls />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* ── Topic activity ── */}
            <div className="grid grid-cols-1 gap-5">
              {/* Topics pie */}
              <div className={styles['metrics-card']} style={{ animationDelay: '340ms' }}>
                <div className={styles['metrics-card-title']}>{hasTopicFocusTime ? '📚 Focus Time by Topic' : '📚 Topic Activity'}</div>
                {topicPieData.length === 0 ? (
                  <div style={{ color: 'var(--text-secondary)', fontSize: 12, fontFamily: 'ui-monospace, monospace', padding: '20px 0', textAlign: 'center' }}>
                    Complete roadmap problems or study with a topic open to see topic insights.
                  </div>
                ) : (
                  <div className="flex min-w-0 flex-col gap-4 sm:flex-row sm:items-center">
                    <div className="mx-auto h-[120px] w-[120px] shrink-0 sm:mx-0">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie data={topicPieData} cx="50%" cy="50%" innerRadius={28} outerRadius={52}
                            dataKey="value" paddingAngle={3}>
                            {topicPieData.map((_, i) => (
                              <Cell key={i} fill={TOPIC_COLORS[i % TOPIC_COLORS.length]} />
                            ))}
                          </Pie>
                          <Tooltip formatter={(v: any) => [`${v}%`]} contentStyle={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)', borderRadius: 8, fontFamily: 'ui-monospace, monospace', fontSize: 11 }} />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col gap-2">
                      {topicPieData.map((t, i) => (
                        <div key={t.name} className="flex min-w-0 items-center justify-between gap-3">
                          <div className="flex min-w-0 flex-1 items-center gap-2">
                            <div style={{ width: 8, height: 8, borderRadius: '50%', background: TOPIC_COLORS[i % TOPIC_COLORS.length], flexShrink: 0 }} />
                            <span
                              className="min-w-0 flex-1 truncate text-xs"
                              title={t.name}
                              aria-label={t.name}
                              style={{ color: 'var(--text-primary)', fontFamily: 'ui-monospace, monospace' }}>
                              {t.name}
                            </span>
                          </div>
                          <span className="shrink-0 text-xs" style={{ color: TOPIC_COLORS[i % TOPIC_COLORS.length], fontFamily: 'ui-monospace, monospace', fontWeight: 700 }}>
                            {hasTopicFocusTime ? formatMinutes(t.minutes) : `${t.count} day${t.count === 1 ? '' : 's'}`}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

            </div>

            {/* ── Activity Heatmap ── */}
            <div className={styles['metrics-card']} style={{ animationDelay: '420ms' }}>
              <div className={styles['metrics-card-title']}>📅 90-Day Activity Heatmap</div>
              <StudyHeatmap logs={logs} />
            </div>

            {/* ── Recent Sessions ── */}
            <div className={styles['metrics-card']} style={{ animationDelay: '460ms' }}>
              <div className={styles['metrics-card-title']}>🕐 Recent Focus Sessions</div>
              {recentSessions.length === 0 ? (
                <div style={{ color: 'var(--text-secondary)', fontSize: 12, fontFamily: 'ui-monospace, monospace', textAlign: 'center', padding: '20px 0' }}>No timed focus sessions yet. Problem completions, notes, and reviews are tracked separately.</div>
              ) : (
                <div className="space-y-2">
                  {recentSessions.map(session => (
                    <div key={session.id} className="flex items-center gap-3 px-3 py-2.5 rounded-xl"
                      style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border)' }}>
                      <div className="flex-1 min-w-0">
                        <div style={{ fontSize: 12, color: 'var(--text-primary)', fontFamily: 'ui-monospace, monospace', fontWeight: 700 }}>
                          {session.topic ?? 'Focus session'}
                        </div>
                        <div style={{ fontSize: 10, color: 'var(--text-secondary)', fontFamily: 'ui-monospace, monospace', marginTop: 2 }}>
                          {session.date} · {new Date(session.startTime).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}
                        </div>
                      </div>
                      <div className="text-right">
                        <div style={{ fontSize: 13, fontWeight: 700, color: '#06b6d4', fontFamily: 'ui-monospace, monospace' }}>{formatMinutes(session.durationMinutes)}</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      <DailyLogModal
        open={showModal}
        onClose={() => setShowModal(false)}
        initial={todayLog}
        getLogForDate={getLogForDate}
        onSave={saveLog}
        activeSessionStart={activeSessionStart}
        onStartSession={startSession}
        onStopSession={stopSession}
      />
    </>
  );
}
