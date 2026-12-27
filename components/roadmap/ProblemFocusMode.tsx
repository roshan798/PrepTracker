'use client';

import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { createPortal } from 'react-dom';
import dynamic from 'next/dynamic';
import { ArrowLeft, ArrowRight, Check, ExternalLink, X } from 'lucide-react';
import { useAppDispatch } from '@/lib/store';
import { Problem, Roadmap } from '@/lib/types';
import { getInitialReviewSchedule } from '@/lib/spaced-repetition';
import styles from './ProblemFocusMode.module.css';

const ProblemWorkspace = dynamic(() => import('./ProblemWorkspace'), {
  loading: () => <p className={styles.loading}>Loading workspace...</p>,
});

interface ProblemFocusModeProps {
  roadmap: Roadmap;
  problemId: string;
  onClose: () => void;
}

export default function ProblemFocusMode({ roadmap, problemId, onClose }: ProblemFocusModeProps) {
  const dispatch = useAppDispatch();
  const [activeProblemId, setActiveProblemId] = useState(problemId);
  const [showDescriptionEditor, setShowDescriptionEditor] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const problems = useMemo(
    () => roadmap.topics.flatMap(topic =>
      topic.subtopics.flatMap(subtopic =>
        subtopic.problems.map(problem => ({ topic, subtopic, problem }))
      )
    ),
    [roadmap],
  );
  const activeIndex = problems.findIndex(item => item.problem.id === activeProblemId);
  const current = problems[activeIndex];

  useEffect(() => {
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, []);

  useEffect(() => {
    if (!current) onClose();
  }, [current, onClose]);

  if (!current) return null;

  const { problem, topic, subtopic } = current;
  const hasDescription = Boolean(problem.description?.trim());
  const updateProblem = (updates: Partial<Problem>) => {
    dispatch({
      type: 'UPDATE_PROBLEM',
      payload: {
        roadmapId: roadmap.id,
        topicId: topic.id,
        subtopicId: subtopic.id,
        problemId: problem.id,
        updates,
      },
    });
  };

  const toggleComplete = () => {
    if (problem.status === 'completed') {
      updateProblem({ status: 'not-started' });
      return;
    }

    updateProblem({
      status: 'completed',
      ...(problem.reviewDueAt ? {} : getInitialReviewSchedule()),
    });
  };

  const navigateTo = (nextProblemId: string) => {
    setShowDescriptionEditor(false);
    setActiveProblemId(nextProblemId);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') {
      event.stopPropagation();
      onClose();
      return;
    }

    if (event.key !== 'Tab') return;

    const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), textarea:not([disabled]), select:not([disabled]), input:not([disabled])',
    );
    if (!focusable?.length) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  return createPortal(
    <div className={styles.backdrop}>
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="problem-focus-title"
        className={styles.dialog}
        onKeyDown={handleKeyDown}>
        <header className={styles.header}>
          <div className={styles.headerContext}>
            <p className={styles.breadcrumb}>
              <span>{roadmap.name}</span>
              <span aria-hidden="true">/</span>
              <span>{topic.name}</span>
              <span aria-hidden="true">/</span>
              <span>{subtopic.name}</span>
            </p>
            <div className={styles.titleRow}>
              <div>
                <p className={styles.eyebrow}>Focused study</p>
                <h1 id="problem-focus-title" className={styles.title}>{problem.name}</h1>
              </div>
              <span className={`${styles.difficulty} ${styles[problem.difficulty]}`}>
                {problem.difficulty}
              </span>
            </div>
          </div>
          <div className={styles.headerActions}>
            {!hasDescription && !showDescriptionEditor && (
              <button
                type="button"
                onClick={() => setShowDescriptionEditor(true)}
                className={styles.addDescriptionButton}>
                Add description
              </button>
            )}
            {problem.url && (
              <a
                href={problem.url}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.iconButton}
                aria-label={`Open ${problem.name} link in a new tab`}
                title="Open question link">
                <ExternalLink size={18} />
              </a>
            )}
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              className={styles.iconButton}
              aria-label="Exit focus mode"
              title="Exit focus mode">
              <X size={19} />
            </button>
          </div>
        </header>

        <main className={styles.content}>
          {(hasDescription || showDescriptionEditor) && (
            <section className={styles.descriptionSection} aria-labelledby="problem-description-label">
              <label id="problem-description-label" htmlFor="problem-focus-description" className={styles.sectionLabel}>
                Question description
              </label>
              <textarea
                id="problem-focus-description"
                className={styles.descriptionInput}
                value={problem.description ?? ''}
                onChange={event => updateProblem({ description: event.target.value })}
                placeholder="Add the question description, requirements, or examples..."
                rows={5}
              />
            </section>
          )}

          <ProblemWorkspace problem={problem} onChange={updateProblem} layout="accordion" />
        </main>

        <footer className={styles.footer}>
          <div className={styles.navigation}>
            <button
              type="button"
              className={styles.navigationButton}
              onClick={() => navigateTo(problems[activeIndex - 1].problem.id)}
              disabled={activeIndex === 0}
              aria-label="Previous question">
              <ArrowLeft size={17} />
              <span>Previous</span>
            </button>
            <span className={styles.position} aria-live="polite">
              {activeIndex + 1} of {problems.length}
            </span>
            <button
              type="button"
              className={styles.navigationButton}
              onClick={() => navigateTo(problems[activeIndex + 1].problem.id)}
              disabled={activeIndex === problems.length - 1}
              aria-label="Next question">
              <span>Next</span>
              <ArrowRight size={17} />
            </button>
          </div>
          <button
            type="button"
            className={`${styles.completeButton} ${problem.status === 'completed' ? styles.completed : ''}`}
            onClick={toggleComplete}
            aria-pressed={problem.status === 'completed'}>
            <Check size={17} />
            {problem.status === 'completed' ? 'Completed · Undo' : 'Mark complete'}
          </button>
        </footer>
      </div>
    </div>,
    document.body,
  );
}
