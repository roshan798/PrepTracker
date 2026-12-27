'use client';

import { useMemo, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import hljs from 'highlight.js';
import 'highlight.js/styles/github-dark.min.css';
import { Problem, ProblemCodeLanguage } from '@/lib/types';
import Notes from '@/components/Notes/Notes';
import styles from './ProblemWorkspace.module.css';

const languages: { value: ProblemCodeLanguage; label: string }[] = [
  { value: 'plaintext', label: 'Pseudocode' },
  { value: 'javascript', label: 'JavaScript' },
  { value: 'python', label: 'Python' },
  { value: 'java', label: 'Java' },
  { value: 'cpp', label: 'C++' },
];

const complexities = [
  '',
  'O(1)',
  'O(log n)',
  'O(n)',
  'O(n log n)',
  'O(n²)',
  'O(n³)',
  'O(2ⁿ)',
  'O(n!)',
];

function isProblemCodeLanguage(value: string): value is ProblemCodeLanguage {
  return languages.some(language => language.value === value);
}

interface ProblemWorkspaceProps {
  problem: Problem;
  onChange: (updates: Partial<Problem>) => void;
  layout?: 'columns' | 'accordion';
}

export default function ProblemWorkspace({ problem, onChange, layout = 'columns' }: ProblemWorkspaceProps) {
  const [expandedPanel, setExpandedPanel] = useState<'solution' | 'notes' | null>('solution');
  const language = problem.solutionLanguage ?? 'javascript';
  const code = problem.solutionCode ?? '';
  const highlightedCode = useMemo(() => {
    if (!code) return '';
    return hljs.highlight(code, { language }).value;
  }, [code, language]);

  const languageSelect = (
    <select aria-label="Solution language" className={layout === 'accordion' ? styles.accordionLanguage : undefined} value={language}
      onChange={event => {
        const value = event.target.value;
        if (isProblemCodeLanguage(value)) onChange({ solutionLanguage: value });
      }}>
      {languages.map(option => <option key={option.value} value={option.value}>{option.label}</option>)}
    </select>
  );

  const solutionBody = (
    <>
      {layout === 'accordion' && languageSelect}
      <textarea
        value={code}
        onChange={event => onChange({ solutionCode: event.target.value })}
        placeholder="Write pseudocode or a solution here..."
        aria-label={`Solution code for ${problem.name}`}
        spellCheck={false}
        rows={10}
        className="problem-code-input"
      />
      <div className={styles.previewLabel}>Syntax preview</div>
      <pre className={styles.preview}>
        {highlightedCode ? (
          <code className={`hljs language-${language} ${styles.previewCode}`} dangerouslySetInnerHTML={{ __html: highlightedCode }} />
        ) : (
          <span className={styles.previewPlaceholder}>Code preview will appear here.</span>
        )}
      </pre>
    </>
  );

  const notesBody = (
    <>
      <div className="problem-complexity-grid">
        <label>
          <span>Time</span>
          <select aria-label="Time complexity" value={problem.timeComplexity ?? ''}
            onChange={event => onChange({ timeComplexity: event.target.value })}>
            {complexities.map(value => <option key={value || 'unset'} value={value}>{value || 'Select'}</option>)}
          </select>
        </label>
        <label>
          <span>Space</span>
          <select aria-label="Space complexity" value={problem.spaceComplexity ?? ''}
            onChange={event => onChange({ spaceComplexity: event.target.value })}>
            {complexities.map(value => <option key={value || 'unset'} value={value}>{value || 'Select'}</option>)}
          </select>
        </label>
      </div>
      <Notes
        value={problem.notes}
        onChange={event => onChange({ notes: event.target.value })}
        placeholder="Add the key idea, edge cases, and what you learned..."
        rows={8}
        label="Problem notes"
      />
    </>
  );

  const accordionHeader = (
    panel: 'solution' | 'notes',
    title: string,
    description: string,
  ) => {
    const isOpen = expandedPanel === panel;
    const panelId = `focus-${panel}-${problem.id}`;
    return (
      <button
        type="button"
        className={styles.accordionToggle}
        aria-expanded={isOpen}
        aria-controls={isOpen ? panelId : undefined}
        onClick={() => setExpandedPanel(isOpen ? null : panel)}>
        <span>
          <strong>{title}</strong>
          <small>{description}</small>
        </span>
        <ChevronDown size={18} className={isOpen ? styles.chevronOpen : ''} />
      </button>
    );
  };

  if (layout === 'accordion') {
    const solutionPanelId = `focus-solution-${problem.id}`;
    const notesPanelId = `focus-notes-${problem.id}`;

    return (
      <div className={styles.accordionWorkspace}>
        <section className={styles.accordionPanel} aria-label="Solution editor">
          <div className={styles.accordionHeading}>
            {accordionHeader('solution', 'Solution & pseudocode', 'Draft an approach, then compare it with your final code.')}
          </div>
          {expandedPanel === 'solution' && <div id={solutionPanelId} className={styles.accordionBody}>{solutionBody}</div>}
        </section>

        <section className={styles.accordionPanel} aria-label="Notes and complexity">
          <div className={styles.accordionHeading}>
            {accordionHeader('notes', 'Notes & complexity', 'Capture the key insight and verify the cost of your approach.')}
          </div>
          {expandedPanel === 'notes' && <div id={notesPanelId} className={styles.accordionBody}>{notesBody}</div>}
        </section>
      </div>
    );
  }

  return (
    <div className="problem-workspace">
      <section className="problem-workspace-column" aria-label="Solution editor">
        <div className="problem-workspace-heading">
          <div>
            <h4>Solution & pseudocode</h4>
            <p>Draft an approach, then compare it with your final code.</p>
          </div>
          {languageSelect}
        </div>
        {solutionBody}
      </section>

      <section className="problem-workspace-column" aria-label="Notes and complexity">
        <div className="problem-workspace-heading">
          <div>
            <h4>Notes & complexity</h4>
            <p>Capture the key insight and verify the cost of your approach.</p>
          </div>
        </div>
        {notesBody}
      </section>
    </div>
  );
}
