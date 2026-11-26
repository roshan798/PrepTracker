import { useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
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

    const updateTextAndSelection = (newText: string, selectionStart: number, selectionEnd = selectionStart) => {
        setText(newText);
        onDraftChange?.(newText);
        requestAnimationFrame(() => {
            const el = textareaRef.current;
            if (!el) return;
            el.focus();
            el.setSelectionRange(selectionStart, selectionEnd);
        });
    };

    const insertSyntax = (before: string, after = '', placeholder?: string) => {
        const el = textareaRef.current;
        if (!el) return;
        const start = el.selectionStart;
        const end = el.selectionEnd;
        const selected = start !== end ? text.slice(start, end) : placeholder ?? '';
        const contentStart = start + before.length;
        const newText = text.slice(0, start) + before + selected + after + text.slice(end);
        if (selected) {
            updateTextAndSelection(newText, contentStart, contentStart + selected.length);
        } else {
            const cursor = contentStart + after.length;
            updateTextAndSelection(newText, cursor);
        }
    };

    const continueMarkdownList = (event: ReactKeyboardEvent<HTMLTextAreaElement>) => {
        if (event.key !== 'Enter' || event.shiftKey || event.altKey) return false;
        const el = event.currentTarget;
        const start = el.selectionStart;
        const end = el.selectionEnd;
        if (text.slice(start, end).includes('\n')) return false;

        const lineStart = text.lastIndexOf('\n', start - 1) + 1;
        const lineEndIndex = text.indexOf('\n', end);
        const lineEnd = lineEndIndex === -1 ? text.length : lineEndIndex;
        if (end > lineEnd) return false;

        const lineBeforeCursor = text.slice(lineStart, start);
        const match = lineBeforeCursor.match(/^([ \t]*)([-*+]|\d+[.)])([ \t]+)(.*)$/);
        if (!match) return false;

        const lineAfterCursor = text.slice(end, lineEnd);
        const currentItemText = match[4] + lineAfterCursor;
        event.preventDefault();

        if (!currentItemText.trim()) {
            updateTextAndSelection(text.slice(0, lineStart) + text.slice(lineEnd), lineStart);
            return true;
        }

        const orderedMarker = match[2].match(/^(\d+)([.)])$/);
        const nextMarker = orderedMarker
            ? `${Number(orderedMarker[1]) + 1}${orderedMarker[2]}`
            : match[2];
        const lineBreak = text.includes('\r\n') ? '\r\n' : '\n';
        const continuation = `${lineBreak}${match[1]}${nextMarker}${match[3]}`;
        const newText = text.slice(0, start) + continuation + text.slice(end);
        const cursor = start + continuation.length;
        updateTextAndSelection(newText, cursor);
        return true;
    };

    const handleKeyDown = (event: ReactKeyboardEvent<HTMLTextAreaElement>) => {
        if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) {
            event.preventDefault();
            handleSave();
            return;
        }
        if (event.key === 'Escape') {
            onCancel();
            return;
        }
        if (continueMarkdownList(event)) return;

        const mod = event.ctrlKey || event.metaKey;
        if (mod && event.key === 'b') { event.preventDefault(); insertSyntax('**', '**', 'bold text'); }
        if (mod && event.key === 'i') { event.preventDefault(); insertSyntax('*', '*', 'italic text'); }
        if (mod && event.key === 'u') { event.preventDefault(); insertSyntax('~~', '~~', 'strikethrough'); }
        if (mod && event.key === 'k') { event.preventDefault(); insertSyntax('[', '](url)', 'link text'); }
        if (mod && event.key === '`') { event.preventDefault(); insertSyntax('`', '`', 'code'); }
        if (mod && event.shiftKey && event.key === 'C') { event.preventDefault(); insertSyntax('```\n', '\n```', 'code here'); }
        if (mod && event.shiftKey && event.key === 'H') { event.preventDefault(); insertSyntax('# ', '', 'Heading'); }
        if (mod && event.shiftKey && event.key === 'B') { event.preventDefault(); insertSyntax('> ', '', 'quote'); }
    };

    return (
        <div className={`${styles['note-editor']} ${fillAvailableSpace ? styles['note-editor-expanded'] : ''}`}>
            {/* Toolbar */}
            <div className={styles['note-editor-toolbar']}>
                {toolbarButtons.map((btn) => (
                    <div key={btn.label} className={styles['note-toolbar-wrap']}>
                        <button
                            onMouseDown={(event) => event.preventDefault()}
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
                    onKeyDown={handleKeyDown}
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