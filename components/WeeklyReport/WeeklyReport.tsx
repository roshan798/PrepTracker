'use client';

import { useState, useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { useMetrics } from '@/components/Metrics/metricsStore';
import { formatMinutes, getTasksCompleted, getTrackedActivityCount, todayStr } from '@/components/Metrics/helpers';
import { DailyMetric } from '@/components/Metrics/types';
import styles from "../shared/metrics.module.css";
import { getWeekDates } from '@/lib/utils';
import WeekSelector from './WeekSelector';
import StatRow from './StatRow';
import Delta from './Delta';
import ChartTooltip from './ChartTooltip';

// ─── Constants ────────────────────────────────────────────────────────────────

const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];


interface WeekSummary {
    dates: string[];
    logs: DailyMetric[];
    totalStudyMins: number;
    totalNotes: number;
    totalTasks: number;
    totalSessions: number;
    totalReviews: number;
    reviewRecallRate: number | null;
    activeDays: number;
    bestDay: { date: string; mins: number } | null;
    topTopics: { name: string; count: number }[];
    dailyData: { day: string; date: string; studyTime: number; tasks: number; notes: number; reviews: number }[];
}

function computeWeek(allLogs: DailyMetric[], weeksAgo: number): WeekSummary {
    const dates = getWeekDates(weeksAgo);
    const logs = allLogs.filter(l => dates.includes(l.date));

    const totalStudyMins = logs.reduce((s, l) => s + l.totalStudyTime, 0);
    const totalNotes = logs.reduce((s, l) => s + l.notesCreated, 0);
    const totalTasks = logs.reduce((total, log) => total + getTasksCompleted(log), 0);
    const totalSessions = logs.reduce((total, log) => total + log.sessions.length, 0);
    const reviews = logs.flatMap(log => log.reviewEvents ?? []);
    const successfulReviews = reviews.filter(review =>
        review.rating === 'good' || review.rating === 'easy'
    ).length;
    const reviewRecallRate = reviews.length
        ? Math.round((successfulReviews / reviews.length) * 100)
        : null;
    const totalReviews = reviews.length;
    const activeDays = new Set(
        logs.filter(log => getTrackedActivityCount(log) > 0).map(log => log.date)
    ).size;

    const activeLogs = logs.filter(l => l.totalStudyTime > 0);
    const bestDayLog = activeLogs.length
        ? activeLogs.reduce((best, l) => l.totalStudyTime > best.totalStudyTime ? l : best)
        : null;
    const bestDay = bestDayLog ? { date: bestDayLog.date, mins: bestDayLog.totalStudyTime } : null;

    // Topics are recorded from completed problems, reviews, and focus sessions.
    const topicMap: Record<string, number> = {};
    logs.forEach(log => new Set([
        ...log.topicsCovered,
        ...(log.activityTopics ?? []),
    ]).forEach(topic => { topicMap[topic] = (topicMap[topic] ?? 0) + 1; }));
    const topTopics = Object.entries(topicMap)
        .sort((a, b) => b[1] - a[1]).slice(0, 5)
        .map(([name, count]) => ({ name, count }));

    // daily chart data
    const dailyData = dates.map(date => {
        const log = logs.find(l => l.date === date);
        const d = new Date(date);
        return {
            day: DAY_NAMES[d.getDay()],
            date,
            studyTime: log?.totalStudyTime ?? 0,
            tasks: log ? getTasksCompleted(log) : 0,
            notes: log?.notesCreated ?? 0,
            reviews: log?.reviewEvents?.length ?? 0,
        };
    });

    return {
        dates, logs, totalStudyMins, totalNotes, totalTasks, totalSessions, totalReviews,
        reviewRecallRate, activeDays, bestDay, topTopics, dailyData,
    };
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function WeeklyReport() {
    const { hydrated, logs } = useMetrics();
    const [weeksAgo, setWeeksAgo] = useState(0);

    const current = useMemo(() => computeWeek(logs, weeksAgo), [logs, weeksAgo]);
    const prev = useMemo(() => computeWeek(logs, weeksAgo + 1), [logs, weeksAgo]);

    if (!hydrated) {
        return (
            <div className="flex items-center justify-center h-64">
                <div style={{ color: 'var(--text-secondary)', fontFamily: 'JetBrains Mono, monospace', fontSize: 13 }}>Loading...</div>
            </div>
        );
    }

    const hasData = current.logs.some(log => getTrackedActivityCount(log) > 0);

    return (
        <div className={`${styles['metrics-root']} p-5 md:p-8 max-w-5xl mx-auto`}>

            {/* ── Header ── */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div>
                    <div className="page-kicker mb-2">Your week in review</div>
                    <h1 className="page-title">
                        Weekly Report<span className="text-cyan-400">.</span>
                    </h1>
                    <p className="mt-2 text-sm mono" style={{ color: 'var(--text-secondary)' }}>
                        {current.dates[0]} → {current.dates[6]}
                    </p>
                </div>
                <WeekSelector weeksAgo={weeksAgo} onChange={setWeeksAgo} />
            </div>

            {!hasData ? (
                /* ── Empty State ── */
                <div className={styles['metrics-card']}>
                    <div className={styles['empty-state']}>
                        <span className={styles['empty-state-icon']}>📋</span>
                        <p className={styles['empty-state-title']}>No data for this week</p>
                        <p className={styles['empty-state-sub']}>Complete a focus timer, roadmap problem, review, or note to start building your weekly report.</p>
                    </div>
                </div>
            ) : (
                <div className="space-y-5">

                    {/* ── Weekly activity summary ── */}
                    <div style={{
                        background: 'linear-gradient(135deg, color-mix(in srgb, var(--accent-cyan) 9%, transparent), color-mix(in srgb, var(--accent-violet) 7%, transparent))',
                        border: '1px solid var(--border)', borderRadius: 20, padding: 28,
                        display: 'flex', flexWrap: 'wrap', gap: 24, alignItems: 'center',
                    }}>
                        {/* Active days */}
                        <div style={{ textAlign: 'center', minWidth: 80 }}>
                            <div style={{
                                fontSize: 48, fontWeight: 900, fontFamily: 'var(--font-syne), sans-serif', lineHeight: 1,
                                color: '#06b6d4',
                            }}>
                                {current.activeDays}/7
                            </div>
                            <div style={{ fontSize: 10, color: 'var(--text-secondary)', fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.06em', marginTop: 4 }}>
                                active days
                            </div>
                        </div>

                        <div style={{ flex: 1, minWidth: 200 }}>
                            <div style={{ fontSize: 16, fontWeight: 700, fontFamily: 'var(--font-syne), sans-serif', color: 'var(--text-primary)', marginBottom: 6 }}>
                                This week&apos;s study activity
                            </div>
                            <div style={{ fontSize: 12, color: 'var(--text-secondary)', fontFamily: 'JetBrains Mono, monospace', lineHeight: 1.6 }}>
                                {formatMinutes(current.totalStudyMins)} studied · {current.totalTasks} tasks · {current.totalNotes} notes
                            </div>
                            {current.bestDay && (
                                <div style={{ fontSize: 11, color: '#10b981', fontFamily: 'JetBrains Mono, monospace', marginTop: 6 }}>
                                    🏆 Best day: {new Date(current.bestDay.date).toLocaleDateString('en-US', { weekday: 'long' })} ({formatMinutes(current.bestDay.mins)})
                                </div>
                            )}
                        </div>

                        {/* vs last week */}
                        {prev.logs.some(log => getTrackedActivityCount(log) > 0) && (
                            <div style={{
                                padding: '12px 16px', borderRadius: 12,
                                background: 'var(--bg-secondary)', border: '1px solid var(--border)',
                                minWidth: 140,
                            }}>
                                <div style={{ fontSize: 10, color: 'var(--text-secondary)', fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 8 }}>
                                    vs {weeksAgo === 0 ? 'last' : 'prev'} week
                                </div>
                                <div className="space-y-1">
                                    {[
                                        { label: 'Study time', cur: current.totalStudyMins, pre: prev.totalStudyMins },
                                        { label: 'Tasks', cur: current.totalTasks, pre: prev.totalTasks },
                                        { label: 'Notes', cur: current.totalNotes, pre: prev.totalNotes },
                                    ].map(row => (
                                        <div key={row.label} className="flex items-center justify-between gap-3">
                                            <span style={{ fontSize: 10, color: 'var(--text-secondary)', fontFamily: 'JetBrains Mono, monospace' }}>{row.label}</span>
                                            <Delta current={row.cur} prev={row.pre} />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* ── Stat Grid ── */}
                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                        <StatRow icon="⏱" label="Study Time" value={formatMinutes(current.totalStudyMins)} accent="#06b6d4" />
                        <StatRow icon="✅" label="Tasks Completed" value={String(current.totalTasks)} accent="#10b981" />
                        <StatRow icon="⏲" label="Focus Sessions" value={String(current.totalSessions)} accent="#0ea5e9" />
                        <StatRow icon="📝" label="Notes Created" value={String(current.totalNotes)} accent="#8b5cf6" />
                        <StatRow icon="🧠" label="Reviews" value={current.reviewRecallRate === null ? '0' : `${current.totalReviews} (${current.reviewRecallRate}%)`} accent="#f59e0b" />
                    </div>

                    {/* ── Daily Study Time Bar Chart ── */}
                    <div className={styles['metrics-card']}>
                        <div className={styles['metrics-card-title']}>⏱ Daily Study Time</div>
                        <ResponsiveContainer width="100%" height={180}>
                            <BarChart data={current.dailyData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                                <XAxis dataKey="day" tick={{ fontSize: 11, fill: 'var(--text-secondary)', fontFamily: 'JetBrains Mono, monospace' }} tickLine={false} axisLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: 'var(--text-secondary)', fontFamily: 'JetBrains Mono, monospace' }} tickLine={false} axisLine={false} />
                                <Tooltip content={<ChartTooltip unit=" min" />} />
                                <Bar dataKey="studyTime" radius={[6, 6, 0, 0]}
                                    fill="#06b6d4"
                                    label={false}
                                >
                                    {current.dailyData.map((entry, i) => (
                                        <rect key={i} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>

                    {/* ── Completed tasks and topics ── */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div className={styles['metrics-card']}>
                            <div className={styles['metrics-card-title']}>✅ Completed Tasks</div>
                            <ResponsiveContainer width="100%" height={150}>
                                <BarChart data={current.dailyData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                                    <XAxis dataKey="day" tick={{ fontSize: 11, fill: 'var(--text-secondary)', fontFamily: 'JetBrains Mono, monospace' }} tickLine={false} axisLine={false} />
                                    <YAxis allowDecimals={false} tick={{ fontSize: 10, fill: 'var(--text-secondary)', fontFamily: 'JetBrains Mono, monospace' }} tickLine={false} axisLine={false} />
                                    <Tooltip content={<ChartTooltip />} />
                                    <Bar dataKey="tasks" fill="#10b981" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>

                        {/* ── Topics Covered ── */}
                        <div className={styles['metrics-card']}>
                            <div className={styles['metrics-card-title']}>📚 Topics This Week</div>
                            {current.topTopics.length === 0 ? (
                                <div style={{ color: 'var(--text-secondary)', fontSize: 12, fontFamily: 'JetBrains Mono, monospace', padding: '20px 0', textAlign: 'center' }}>
                                    No topics logged
                                </div>
                            ) : (
                                <div className="space-y-2">
                                    {current.topTopics.map((t, i) => {
                                        const colors = ['#06b6d4', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444'];
                                        const color = colors[i % colors.length];
                                        const max = current.topTopics[0].count;
                                        return (
                                            <div key={t.name} className="flex items-center gap-2">
                                                <span style={{ fontSize: 11, color: 'var(--text-secondary)', fontFamily: 'JetBrains Mono, monospace', width: 80, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{t.name}</span>
                                                <div className="flex-1 rounded-full overflow-hidden" style={{ height: 8, background: 'rgba(255,255,255,0.06)' }}>
                                                    <div style={{ width: `${(t.count / max) * 100}%`, height: '100%', background: color, borderRadius: 4, transition: 'width 0.6s ease' }} />
                                                </div>
                                                <span style={{ fontSize: 10, color, fontFamily: 'JetBrains Mono, monospace', fontWeight: 700, width: 12 }}>{t.count}</span>
                                            </div>
                                        );
                                    })}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* ── Daily Breakdown Table ── */}
                    <div className={styles['metrics-card']}>
                        <div className={styles['metrics-card-title']}>📅 Day by Day Breakdown</div>
                        <div className="space-y-2">
                            {current.dailyData.map(d => {
                                const log = current.logs.find(l => l.date === d.date);
                                const isToday = d.date === todayStr();
                                return (
                                    <div key={d.date} style={{
                                        display: 'flex', alignItems: 'center', gap: 12,
                                        padding: '10px 14px', borderRadius: 10,
                                        background: isToday ? 'rgba(6,182,212,0.06)' : 'var(--bg-tertiary)',
                                        border: `1px solid ${isToday ? 'rgba(6,182,212,0.3)' : 'var(--border)'}`,
                                        opacity: (!log || getTrackedActivityCount(log) === 0) && !isToday ? 0.5 : 1,
                                    }}>
                                        <div style={{ width: 36, fontFamily: 'JetBrains Mono, monospace', fontSize: 11, color: isToday ? '#06b6d4' : 'var(--text-secondary)', fontWeight: isToday ? 700 : 400 }}>
                                            {d.day}{isToday ? ' ·' : ''}
                                        </div>
                                        <div className="flex-1">
                                            {d.studyTime > 0 ? (
                                                <div style={{ height: 4, background: 'rgba(255,255,255,0.06)', borderRadius: 2 }}>
                                                    <div style={{
                                                        height: '100%', borderRadius: 2, background: '#06b6d4',
                                                        width: `${Math.min(100, (d.studyTime / 180) * 100)}%`,
                                                    }} />
                                                </div>
                                            ) : (
                                                <div style={{ fontSize: 10, color: 'var(--text-secondary)', fontFamily: 'JetBrains Mono, monospace' }}>no focus time</div>
                                            )}
                                        </div>
                                        <div style={{ fontSize: 12, color: '#06b6d4', fontFamily: 'JetBrains Mono, monospace', fontWeight: 700, width: 44, textAlign: 'right' }}>
                                            {d.studyTime > 0 ? formatMinutes(d.studyTime) : '—'}
                                        </div>
                                        <div className="text-right" style={{ fontSize: 10, color: 'var(--text-secondary)', fontFamily: 'JetBrains Mono, monospace', minWidth: 118 }}>
                                            {d.tasks} tasks · {d.notes} notes · {d.reviews} reviews
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                </div>
            )}
        </div>
    );
}
