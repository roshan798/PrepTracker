'use client';

import Link from 'next/link';
import dynamic from 'next/dynamic';
import { useMemo, useState } from 'react';
import { ArrowLeft, BookOpen, CalendarDays, FileText, Pencil, Search, Tag, Trash2 } from 'lucide-react';
import { useAppDispatch, useAppState } from '@/lib/store';
import { QuickNote, StudyReference } from '@/lib/types';
import ConfirmDialog from '@/components/ui/ConfirmDialog';

const QuickNoteEditor = dynamic(() => import('./QuickNoteEditor'));
const MarkdownPreview = dynamic(() => import('@/components/Notes/MarkdownPreview'), {
  loading: () => <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>Loading preview…</p>,
});

function referenceKey(reference?: StudyReference): string {
  if (!reference) return '';
  return [reference.roadmapId, reference.topicId, reference.subtopicId, reference.problemId]
    .filter(Boolean)
    .join('|');
}

function getReferenceDetails(reference: StudyReference | undefined, roadmaps: ReturnType<typeof useAppState>['roadmaps']) {
  if (!reference) return null;
  const roadmap = roadmaps.find(item => item.id === reference.roadmapId);
  if (!roadmap) return { label: 'Study item unavailable', href: undefined };

  const topic = roadmap.topics.find(item => item.id === reference.topicId);
  const subtopic = topic?.subtopics.find(item => item.id === reference.subtopicId);
  const problem = subtopic?.problems.find(item => item.id === reference.problemId);
  const label = [roadmap.name, topic?.name, problem?.name ?? subtopic?.name].filter(Boolean).join(' / ');
  const anchor = problem
    ? `problem-${problem.id}`
    : subtopic
      ? `subtopic-content-${subtopic.id}`
      : topic
        ? `topic-content-${topic.id}`
        : undefined;
  return { label, href: `/roadmaps/${roadmap.id}${anchor ? `#${anchor}` : ''}` };
}

function getDisplayTitle(note: QuickNote): string {
  if (note.title.trim()) return note.title;
  const firstLine = note.content.split('\n').find(line => line.trim())?.replace(/^#+\s*/, '').trim();
  return firstLine || 'Untitled note';
}

function getPreview(note: QuickNote): string {
  return note.content
    .split('\n')
    .map(line => line.replace(/^#+\s*/, '').replace(/[*_~`#[\]]/g, '').trim())
    .find(Boolean) ?? 'No additional text';
}

function formatUpdatedAt(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return 'Recently updated';
  return `Updated ${date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}`;
}

export default function QuickNotesPage() {
  const state = useAppState();
  const dispatch = useAppDispatch();
  const [query, setQuery] = useState('');
  const [tagFilter, setTagFilter] = useState('');
  const [referenceFilter, setReferenceFilter] = useState('');
  const [selectedNoteId, setSelectedNoteId] = useState<string | null>(null);
  const [mobileDetailOpen, setMobileDetailOpen] = useState(false);
  const [editingNote, setEditingNote] = useState<QuickNote | null>(null);
  const [deletingNote, setDeletingNote] = useState<QuickNote | null>(null);

  const allTags = useMemo(
    () => [...new Set(state.quickNotes.flatMap(note => note.tags))].sort((a, b) => a.localeCompare(b)),
    [state.quickNotes],
  );
  const allReferences = useMemo(() => {
    const references = new Map<string, string>();
    state.quickNotes.forEach(note => {
      if (!note.reference) return;
      const key = referenceKey(note.reference);
      const details = getReferenceDetails(note.reference, state.roadmaps);
      if (details) references.set(key, details.label);
    });
    return [...references.entries()].sort((a, b) => a[1].localeCompare(b[1]));
  }, [state.quickNotes, state.roadmaps]);

  const filteredNotes = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase();
    return [...state.quickNotes]
      .filter(note => !tagFilter || note.tags.includes(tagFilter))
      .filter(note => !referenceFilter || referenceKey(note.reference) === referenceFilter)
      .filter(note => {
        if (!normalizedQuery) return true;
        const reference = getReferenceDetails(note.reference, state.roadmaps)?.label ?? '';
        return [note.title, note.content, ...note.tags, reference]
          .some(value => value.toLocaleLowerCase().includes(normalizedQuery));
      })
      .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  }, [query, referenceFilter, state.quickNotes, state.roadmaps, tagFilter]);

  const selectedNote = filteredNotes.find(note => note.id === selectedNoteId) ?? filteredNotes[0] ?? null;
  const selectedReference = selectedNote ? getReferenceDetails(selectedNote.reference, state.roadmaps) : null;
  const fieldClassName = 'min-w-0 w-full rounded-lg border px-2.5 py-2 text-xs outline-none focus:ring-2 focus:ring-cyan-500/30';
  const fieldStyle = { backgroundColor: 'var(--bg-primary)', borderColor: 'var(--border)', color: 'var(--text-primary)' };

  return (
    <div className="mx-auto flex h-[calc(100dvh-4.25rem)] min-h-[30rem] w-full max-w-[1400px] flex-col overflow-hidden p-3 pb-20 md:p-5 md:pb-20">
      <header className="mb-4 flex shrink-0 items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="mb-1 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em]" style={{ color: 'var(--accent-cyan)' }}>
            <FileText size={13} /> Study workspace
          </div>
          <div className="flex items-baseline gap-2">
            <h1 className="truncate text-2xl font-bold md:text-3xl" style={{ fontFamily: 'var(--font-syne), sans-serif', color: 'var(--text-primary)' }}>Quick notes</h1>
            <span className="shrink-0 text-xs" style={{ color: 'var(--text-secondary)' }}>
              {state.quickNotes.length} {state.quickNotes.length === 1 ? 'note' : 'notes'}
            </span>
          </div>
        </div>
        <Link href="/" className="shrink-0 text-xs font-semibold hover:opacity-75" style={{ color: 'var(--accent-cyan)' }}>
          Dashboard
        </Link>
      </header>

      <section
        aria-label="Quick notes"
        className="grid min-h-0 flex-1 overflow-hidden rounded-2xl border md:grid-cols-[minmax(250px,320px)_minmax(0,1fr)]"
        style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border)' }}>
        <aside className={`flex min-h-0 flex-col border-r ${mobileDetailOpen ? 'hidden md:flex' : 'flex'}`} style={{ borderColor: 'var(--border)' }}>
          <div className="space-y-2.5 border-b p-3 md:p-4" style={{ borderColor: 'var(--border)' }}>
            <label className="relative block">
              <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-secondary)' }} />
              <input
                value={query}
                onChange={event => setQuery(event.target.value)}
                placeholder="Search notes..."
                aria-label="Search quick notes"
                className={`${fieldClassName} py-2 pl-8 text-sm`}
                style={fieldStyle}
              />
            </label>
            <div className="grid grid-cols-2 gap-2">
              <label className="flex min-w-0 items-center gap-1.5">
                <Tag size={13} className="shrink-0" style={{ color: 'var(--text-secondary)' }} />
                <select
                  value={tagFilter}
                  onChange={event => setTagFilter(event.target.value)}
                  aria-label="Filter by tag"
                  className={fieldClassName}
                  style={fieldStyle}>
                  <option value="">All tags</option>
                  {allTags.map(tag => <option key={tag} value={tag}>{tag}</option>)}
                </select>
              </label>
              <label className="flex min-w-0 items-center gap-1.5">
                <BookOpen size={13} className="shrink-0" style={{ color: 'var(--text-secondary)' }} />
                <select
                  value={referenceFilter}
                  onChange={event => setReferenceFilter(event.target.value)}
                  aria-label="Filter by linked study item"
                  className={fieldClassName}
                  style={fieldStyle}>
                  <option value="">All links</option>
                  {allReferences.map(([key, label]) => <option key={key} value={key}>{label}</option>)}
                </select>
              </label>
            </div>
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto">
            {filteredNotes.length === 0 ? (
              <div className="px-4 py-10 text-center">
                <FileText size={24} className="mx-auto mb-2 opacity-50" style={{ color: 'var(--text-secondary)' }} />
                <p className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
                  {state.quickNotes.length ? 'No matching notes' : 'No notes yet'}
                </p>
                <p className="mt-1 text-xs" style={{ color: 'var(--text-secondary)' }}>
                  {state.quickNotes.length ? 'Try another search or filter.' : 'Use Quick note to capture an idea.'}
                </p>
              </div>
            ) : (
              <div className="p-2">
                {filteredNotes.map(note => {
                  const reference = getReferenceDetails(note.reference, state.roadmaps);
                  const isSelected = selectedNote?.id === note.id;
                  return (
                    <button
                      key={note.id}
                      type="button"
                      onClick={() => {
                        setSelectedNoteId(note.id);
                        setMobileDetailOpen(true);
                      }}
                      aria-pressed={isSelected}
                      className="mb-1 block w-full min-w-0 rounded-xl border p-3 text-left transition-colors hover:bg-black/[0.03] dark:hover:bg-white/[0.03]"
                      style={{
                        backgroundColor: isSelected ? 'color-mix(in srgb, var(--accent-cyan) 10%, var(--bg-secondary))' : 'transparent',
                        borderColor: isSelected ? 'color-mix(in srgb, var(--accent-cyan) 35%, var(--border))' : 'transparent',
                      }}>
                      <span className="block truncate text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>{getDisplayTitle(note)}</span>
                      <span className="mt-1 block truncate text-xs" style={{ color: 'var(--text-secondary)' }}>{getPreview(note)}</span>
                      <span className="mt-2 flex min-w-0 items-center justify-between gap-2">
                        <span className="truncate text-[10px]" style={{ color: 'var(--text-secondary)' }}>
                          {reference?.label ?? (note.tags.length ? `#${note.tags[0]}` : 'Quick note')}
                        </span>
                        <span className="shrink-0 text-[10px]" style={{ color: 'var(--text-secondary)' }}>{formatUpdatedAt(note.updatedAt).replace('Updated ', '')}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
          <div className="shrink-0 border-t px-4 py-2 text-[10px]" style={{ borderColor: 'var(--border)', color: 'var(--text-secondary)' }}>
            Showing {filteredNotes.length} of {state.quickNotes.length} notes
          </div>
        </aside>

        <section className={`min-h-0 min-w-0 flex-col ${mobileDetailOpen ? 'flex' : 'hidden md:flex'}`} aria-label="Selected note">
          {selectedNote ? (
            <>
              <header className="flex shrink-0 items-start justify-between gap-3 border-b px-4 py-3 md:px-6 md:py-4" style={{ borderColor: 'var(--border)' }}>
                <div className="min-w-0">
                  <button
                    type="button"
                    onClick={() => setMobileDetailOpen(false)}
                    className="mb-2 inline-flex items-center gap-1 text-xs font-medium md:hidden"
                    style={{ color: 'var(--accent-cyan)' }}>
                    <ArrowLeft size={14} /> All notes
                  </button>
                  <h2 className="break-words text-lg font-bold md:text-xl" style={{ fontFamily: 'var(--font-syne), sans-serif', color: 'var(--text-primary)' }}>
                    {getDisplayTitle(selectedNote)}
                  </h2>
                  <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px]" style={{ color: 'var(--text-secondary)' }}>
                    <span className="inline-flex items-center gap-1"><CalendarDays size={12} />{formatUpdatedAt(selectedNote.updatedAt)}</span>
                    {selectedReference && (
                      selectedReference.href
                        ? <Link href={selectedReference.href} className="inline-flex max-w-full items-center gap-1 truncate hover:underline" style={{ color: 'var(--accent-cyan)' }}><BookOpen size={12} />{selectedReference.label}</Link>
                        : <span className="inline-flex items-center gap-1"><BookOpen size={12} />{selectedReference.label}</span>
                    )}
                  </div>
                  {selectedNote.tags.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {selectedNote.tags.map(tag => (
                        <button
                          key={tag}
                          type="button"
                          onClick={() => setTagFilter(current => current === tag ? '' : tag)}
                          className="rounded-full border px-2 py-0.5 text-[10px] hover:border-cyan-500/50"
                          style={{ backgroundColor: 'var(--bg-tertiary)', borderColor: 'var(--border)', color: 'var(--text-secondary)' }}>
                          #{tag}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                <div className="flex shrink-0 gap-1">
                  <button type="button" onClick={() => setEditingNote(selectedNote)} aria-label="Edit note" title="Edit note" className="rounded-lg border p-2 hover:bg-black/5 dark:hover:bg-white/5" style={{ borderColor: 'var(--border)', color: 'var(--text-secondary)' }}><Pencil size={15} /></button>
                  <button type="button" onClick={() => setDeletingNote(selectedNote)} aria-label="Delete note" title="Delete note" className="rounded-lg border p-2 text-rose-500 hover:bg-rose-500/10" style={{ borderColor: 'var(--border)' }}><Trash2 size={15} /></button>
                </div>
              </header>
              <div className="min-h-0 flex-1 overflow-y-auto px-4 py-5 md:px-8 md:py-7">
                <article className="mx-auto w-full max-w-3xl">
                  <MarkdownPreview content={selectedNote.content} />
                </article>
              </div>
            </>
          ) : (
            <div className="flex min-h-0 flex-1 flex-col items-center justify-center px-6 text-center">
              <FileText size={30} className="mb-3 opacity-50" style={{ color: 'var(--text-secondary)' }} />
              <h2 className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                {state.quickNotes.length ? 'No notes match these filters' : 'Your notes will appear here'}
              </h2>
              <p className="mt-2 max-w-sm text-sm" style={{ color: 'var(--text-secondary)' }}>
                {state.quickNotes.length ? 'Try another search or clear a filter.' : 'Capture an idea with the floating Quick note button, then select it here to read.'}
              </p>
            </div>
          )}
        </section>
      </section>

      {editingNote && (
        <QuickNoteEditor
          key={editingNote.id}
          note={editingNote}
          onSave={updated => {
            dispatch({ type: 'UPDATE_QUICK_NOTE', payload: updated });
            setSelectedNoteId(updated.id);
            setEditingNote(null);
          }}
          onClose={() => setEditingNote(null)}
        />
      )}
      {deletingNote && (
        <ConfirmDialog
          title={`Delete ${getDisplayTitle(deletingNote)}?`}
          description="This quick note will be permanently removed."
          onCancel={() => setDeletingNote(null)}
          onConfirm={() => {
            dispatch({ type: 'DELETE_QUICK_NOTE', payload: deletingNote.id });
            setSelectedNoteId(null);
            setMobileDetailOpen(false);
            setDeletingNote(null);
          }}
        />
      )}
    </div>
  );
}
