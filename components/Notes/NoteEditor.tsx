import { useEffect, useRef, useState } from "react";
import dynamic from 'next/dynamic';
import { patchTodayMetric } from '@/lib/store/metrics';
import styles from './Notes.module.css';

const MarkdownPreview = dynamic(() => import('./MarkdownPreview'), {
    loading: () => <div className={styles['notes-preview-empty']}>Loading preview…</div>,
});

const toolbarButtons = [
    { label: 'B', title: 'Bold (Ctrl+B)', before: '**', after: '**', placeholder: 'bold text' },
    { label: 'I', title: 'Italic (Ctrl+I)', before: '*', after: '*', placeholder: 'italic text' },
    { label: 'S', title: 'Strikethrough (Ctrl+U)', before: '~~', after: '~~', placeholder: 'strikethrough' },
    { label: 'H1', title: 'Heading 1 (Ctrl+Shift+H)', before: '# ', after: '', placeholder: 'Heading' },
    { label: 'H2', title: 'Heading 2', before: '## ', after: '', placeholder: 'Heading' },
    { label: '`', title: 'Inline code (Ctrl+`)', before: '`', after: '`', placeholder: 'code' },
    { label: '```', title: 'Code block (Ctrl+Shift+C)', before: '```\n', after: '\n```', placeholder: 'code here' },
    { label: '>', title: 'Blockquote (Ctrl+Shift+B)', before: '> ', after: '', placeholder: 'quote' },
    { label: '—', title: 'Horizontal rule', before: '\n---\n', after: '' },
    { label: '•', title: 'Bullet list', before: '- ', after: '', placeholder: 'list item' },
    { label: '1.', title: 'Numbered list', before: '1. ', after: '', placeholder: 'list item' },
    { label: '🔗', title: 'Link (Ctrl+K)', before: '[', after: '](url)', placeholder: 'link text' },
];

interface NoteEditorProps {
    initialValue?: string;
    placeholder?: string;
    onSave: (content: string) => void;
    onCancel: () => void;
    onDraftChange?: (content: string) => void;
    isEdit?: boolean;
    fillAvailableSpace?: boolean;
}

export default function NoteEditor({ initialValue = '', placeholder, onSave, onCancel, onDraftChange, isEdit, fillAvailableSpace }: NoteEditorProps) {
    const [text, setText] = useState(initialValue);
    const [tab, setTab] = useState<'write' | 'preview'>('write');
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    useEffect(() => {
        textareaRef.current?.focus();
    }, []);

    const handleSave = () => {
        const trimmed = text.trim();
        if (!trimmed) return;
        if (!isEdit) {
            try {
                patchTodayMetric(log => ({
                    ...log,
                    notesCreated: log.notesCreated + 1,
                }));
            } catch (error) {
                console.error('Failed to record the created note in study metrics:', error);
            }
        }
        onSave(trimmed);
    };

    const insertSyntax = (before: string, after = '', placeholder = 'text') => {
        const el = textareaRef.current;
        if (!el) return;
        const start = el.selectionStart;
        const end = el.selectionEnd;
        const selected = text.slice(start, end) || placeholder;
        const newText = text.slice(0, start) + before + selected + after + text.slice(end);
        setText(newText);
        onDraftChange?.(newText);
        setTimeout(() => {
            const cursor = start + before.length + selected.length;
            el.setSelectionRange(cursor, cursor);
            el.focus();
        }, 0);
    };

    return (
        <div className={`${styles['note-editor']} ${fillAvailableSpace ? styles['note-editor-expanded'] : ''}`}>
            {/* Toolbar */}
            <div className={styles['note-editor-toolbar']}>
                {toolbarButtons.map((btn) => (
                    <div key={btn.label} className={styles['note-toolbar-wrap']}>
                        <button
                            onClick={() => insertSyntax(btn.before, btn.after, btn.placeholder)}
                            className={styles['note-toolbar-btn']}
                            type="button"
                        >
                            {btn.label}
                        </button>
                        <div className={styles['note-toolbar-tooltip']}>{btn.title}</div>
                    </div>
                ))}
                <div className={styles['note-toolbar-spacer']} />
                <button
                    className={`${styles['note-tab-btn']} ${tab === 'write' ? styles.active : ''}`}
                    onClick={() => setTab('write')}
                    type="button"
                >Write</button>
                <button
                    className={`${styles['note-tab-btn']} ${tab === 'preview' ? styles.active : ''}`}
                    onClick={() => setTab('preview')}
                    type="button"
                >Preview</button>
            </div>

            {/* Write / Preview area */}
            {tab === 'write' ? (
                <textarea
                    ref={textareaRef}
                    value={text}
                    onChange={(e) => {
                        setText(e.target.value);
                        onDraftChange?.(e.target.value);
                    }}
                    placeholder={placeholder ?? '# Your note\n\nSupports **Markdown** — headings, lists, `code`, and more…'}
                    className={styles['note-editor-textarea']}
                    rows={8}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
                            e.preventDefault();
                            handleSave();
                        }
                        if (e.key === 'Escape') onCancel();

                        // ── Formatting shortcuts ──────────────────────────
                        const mod = e.ctrlKey || e.metaKey;
                        if (mod && e.key === 'b') { e.preventDefault(); insertSyntax('**', '**', 'bold text'); }
                        if (mod && e.key === 'i') { e.preventDefault(); insertSyntax('*', '*', 'italic text'); }
                        if (mod && e.key === 'u') { e.preventDefault(); insertSyntax('~~', '~~', 'strikethrough'); }
                        if (mod && e.key === 'k') { e.preventDefault(); insertSyntax('[', '](url)', 'link text'); }
                        if (mod && e.key === '`') { e.preventDefault(); insertSyntax('`', '`', 'code'); }
                        if (mod && e.shiftKey && e.key === 'C') { e.preventDefault(); insertSyntax('```\n', '\n```', 'code here'); }
                        if (mod && e.shiftKey && e.key === 'H') { e.preventDefault(); insertSyntax('# ', '', 'Heading'); }
                        if (mod && e.shiftKey && e.key === 'B') { e.preventDefault(); insertSyntax('> ', '', 'quote'); }
                    }}
                />
            ) : (
                <div className={styles['note-editor-preview']}>
                    <MarkdownPreview content={text} empty="Nothing to preview yet — switch to Write and type something." />
                </div>
            )}

            {/* Actions */}
            <div className={styles['note-editor-footer']}>
                <span className={styles['note-editor-hint']}>
                    {tab === 'write' ? <><kbd>Ctrl+Enter</kbd> to save · <kbd>Esc</kbd> to cancel</> : 'Preview mode'}
                </span>
                <div className={styles['note-editor-btns']}>
                    <button onClick={onCancel} className={styles['note-btn-secondary']} type="button">Cancel</button>
                    <button
                        onClick={handleSave}
                        disabled={!text.trim()}
                        className={styles['note-btn-primary']}
                        type="button"
                    >
                        {isEdit ? 'Save Changes' : 'Add Note'}
                    </button>
                </div>
            </div>
        </div>
    );
}