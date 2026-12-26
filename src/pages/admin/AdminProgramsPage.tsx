import React, { useState } from 'react';
import { Edit2, Plus, Trash2, X } from 'lucide-react';
import { CustomSelect } from '../../components/common/CustomSelect';
import { ProgramIcon } from '../../components/common/ProgramIcon';
import { useCms } from '../../context/CmsContext';
import type { Program, ProgramAccent, ProgramIconName } from '../../types/cms';
import { AdminLayout } from './AdminLayout';

const EMPTY_PROGRAM = (order: number): Program => ({
  id: `prog-${Date.now().toString(36)}`,
  slug: '',
  title: '',
  summary: '',
  description: '',
  ageBands: ['7-9'],
  ageLabel: '',
  iconName: 'compass',
  accent: 'navy',
  focusAreas: [''],
  sessionRhythm: [''],
  parentGuidance: '',
  status: 'published',
  order,
});

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

export function AdminProgramsPage() {
  const { store, upsertProgram, deleteProgram } = useCms();
  const [editing, setEditing] = useState<Program | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [focusText, setFocusText] = useState('');
  const [rhythmText, setRhythmText] = useState('');
  const [error, setError] = useState('');

  const programs = [...store.programs].sort((a, b) => a.order - b.order);

  const openEditor = (prog: Program) => {
    setEditing({ ...prog, ageBands: [...prog.ageBands] });
    setFocusText(prog.focusAreas.join('\n'));
    setRhythmText(prog.sessionRhythm.join('\n'));
    setError('');
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    if (!editing.title.trim() || !editing.summary.trim()) {
      setError('Program title and summary are required.');
      return;
    }
    const slug = editing.slug.trim() ? slugify(editing.slug) : slugify(editing.title);
    upsertProgram({
      ...editing,
      slug,
      title: editing.title.trim(),
      summary: editing.summary.trim(),
      description: editing.description.trim() || editing.summary.trim(),
      focusAreas: focusText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      sessionRhythm: rhythmText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
    });
    setEditing(null);
  };

  const toggleStatus = (prog: Program) => {
    upsertProgram({
      ...prog,
      status: prog.status === 'published' ? 'draft' : 'published',
    });
  };

  return (
    <AdminLayout
      title="Programs Manager"
      subtitle="Add, edit, publish, or remove SharpBrain IQ cognitive learning programs."
    >
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-[0.9rem] text-ink-secondary">
            {programs.filter((p) => p.status === 'published').length} published · {programs.length} total
          </p>
          <button
            type="button"
            onClick={() => openEditor(EMPTY_PROGRAM(programs.length + 1))}
            className="inline-flex items-center gap-2 rounded-lg bg-purple px-4 py-2.5 text-[0.86rem] font-semibold text-white hover:bg-purple-hover transition-colors"
          >
            <Plus className="h-4 w-4" />
            Add Program
          </button>
        </div>

        <div className="overflow-x-auto rounded-xl border border-border-warm bg-white">
          <table className="w-full text-left border-collapse min-w-170">
            <thead>
              <tr className="border-b border-border-subtle bg-cream text-[0.76rem] font-semibold uppercase tracking-[0.06em] text-ink-muted">
                <th className="py-3.5 px-5">Program</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0EAF6] text-[0.9rem]">
              {programs.map((prog) => (
                <tr key={prog.id} className="hover:bg-cream/60">
                  <td className="py-3.5 px-5">
                    <div className="flex items-center gap-3">
                      <ProgramIcon name={prog.iconName} accent={prog.accent} size="sm" />
                      <div>
                        <p className="font-semibold text-purple">{prog.title}</p>
                        <p className="text-[0.78rem] text-ink-muted">/programs/{prog.slug}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 px-4">
                    <button
                      type="button"
                      onClick={() => toggleStatus(prog)}
                      className={`rounded-full px-2.5 py-1 text-[0.75rem] font-medium capitalize transition-colors ${
                        prog.status === 'published'
                          ? 'bg-[#E8F3ED] text-[#2D6E4F] hover:bg-[#D5ECDF]'
                          : 'bg-cream-deep text-ink-muted hover:bg-purple-border'
                      }`}
                    >
                      {prog.status}
                    </button>
                  </td>
                  <td className="py-3.5 px-5 text-right">
                    {confirmDeleteId === prog.id ? (
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            deleteProgram(prog.id);
                            setConfirmDeleteId(null);
                          }}
                          className="rounded-md bg-purple px-2.5 py-1 text-[0.76rem] font-semibold text-white hover:bg-purple-hover"
                        >
                          Delete
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="rounded-md border border-border-warm bg-white px-2.5 py-1 text-[0.76rem] font-medium text-ink-secondary hover:bg-cream"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => openEditor(prog)}
                          className="rounded-lg border border-border-warm p-2 text-purple hover:bg-cream-deep"
                          aria-label={`Edit ${prog.title}`}
                        >
                          <Edit2 className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(prog.id)}
                          className="rounded-lg border border-border-warm p-2 text-gold-ink hover:bg-gold-soft"
                          aria-label={`Delete ${prog.title}`}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Editor Modal */}
      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-purple/45 p-4">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-border-warm bg-white p-6 sm:p-7 shadow-xl">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-display text-[1.25rem] font-bold text-purple">
                {editing.title ? `Edit: ${editing.title}` : 'New Program'}
              </h2>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="p-1.5 rounded-lg text-ink-muted hover:bg-cream-deep"
                aria-label="Close editor"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              {error && (
                <div className="rounded-lg border border-gold-border bg-gold-soft px-3.5 py-2.5 text-[0.86rem] text-gold-ink">
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block space-y-1">
                  <span className="text-[0.82rem] font-medium text-purple">Program Title *</span>
                  <input
                    type="text"
                    value={editing.title}
                    onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                    className="w-full rounded-lg border border-[#E0D6EA] px-3 py-2 text-[0.9rem] focus:border-purple focus:outline-none"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-[0.82rem] font-medium text-purple">URL Slug</span>
                  <input
                    type="text"
                    value={editing.slug}
                    onChange={(e) => setEditing({ ...editing, slug: e.target.value })}
                    placeholder="auto-generated-from-title"
                    className="w-full rounded-lg border border-[#E0D6EA] px-3 py-2 text-[0.9rem] focus:border-purple focus:outline-none"
                  />
                </label>
              </div>

              <label className="block space-y-1">
                <span className="text-[0.82rem] font-medium text-purple">Display Order</span>
                <input
                  type="number"
                  min={1}
                  value={editing.order}
                  onChange={(e) => setEditing({ ...editing, order: Number(e.target.value) || 1 })}
                  className="w-full rounded-lg border border-[#E0D6EA] px-3 py-2 text-[0.9rem] focus:border-purple focus:outline-none"
                />
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="block space-y-1">
                  <span className="block text-[0.82rem] font-medium text-purple">Icon</span>
                  <CustomSelect
                    value={editing.iconName}
                    onChange={(val) =>
                      setEditing({ ...editing, iconName: val as ProgramIconName })
                    }
                    ariaLabel="Icon"
                    buttonClassName="py-2 text-[0.9rem] rounded-lg"
                    options={[
                      { value: 'compass', label: 'Compass' },
                      { value: 'layers', label: 'Layers' },
                      { value: 'gitBranch', label: 'Logic Branch' },
                      { value: 'target', label: 'Target' },
                      { value: 'grid', label: 'Grid' },
                      { value: 'sparkles', label: 'Sparkles' },
                      { value: 'puzzle', label: 'Puzzle' },
                      { value: 'eye', label: 'Eye' },
                    ]}
                  />
                </div>
                <div className="block space-y-1">
                  <span className="block text-[0.82rem] font-medium text-purple">Accent Tone</span>
                  <CustomSelect
                    value={editing.accent}
                    onChange={(val) =>
                      setEditing({ ...editing, accent: val as ProgramAccent })
                    }
                    ariaLabel="Accent Tone"
                    buttonClassName="py-2 text-[0.9rem] rounded-lg"
                    options={[
                      { value: 'navy', label: 'Royal Purple' },
                      { value: 'slate', label: 'Deep Violet' },
                      { value: 'lavender', label: 'Soft Lavender' },
                      { value: 'coral', label: 'Golden Yellow' },
                      { value: 'sage', label: 'Fresh Green' },
                    ]}
                  />
                </div>
                <div className="block space-y-1">
                  <span className="block text-[0.82rem] font-medium text-purple">Status</span>
                  <CustomSelect
                    value={editing.status}
                    onChange={(val) =>
                      setEditing({ ...editing, status: val as 'published' | 'draft' })
                    }
                    ariaLabel="Status"
                    buttonClassName="py-2 text-[0.9rem] rounded-lg"
                    options={[
                      { value: 'published', label: 'Published' },
                      { value: 'draft', label: 'Draft' },
                    ]}
                  />
                </div>
              </div>

              <label className="block space-y-1">
                <span className="text-[0.82rem] font-medium text-purple">Card Summary *</span>
                <textarea
                  rows={2}
                  value={editing.summary}
                  onChange={(e) => setEditing({ ...editing, summary: e.target.value })}
                  className="w-full rounded-lg border border-[#E0D6EA] px-3 py-2 text-[0.9rem] focus:border-purple focus:outline-none"
                />
              </label>

              <label className="block space-y-1">
                <span className="text-[0.82rem] font-medium text-purple">Full Description</span>
                <textarea
                  rows={3}
                  value={editing.description}
                  onChange={(e) => setEditing({ ...editing, description: e.target.value })}
                  className="w-full rounded-lg border border-[#E0D6EA] px-3 py-2 text-[0.9rem] focus:border-purple focus:outline-none"
                />
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block space-y-1">
                  <span className="text-[0.82rem] font-medium text-purple">
                    Focus Areas (one per line)
                  </span>
                  <textarea
                    rows={3}
                    value={focusText}
                    onChange={(e) => setFocusText(e.target.value)}
                    className="w-full rounded-lg border border-[#E0D6EA] px-3 py-2 text-[0.86rem] focus:border-purple focus:outline-none"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-[0.82rem] font-medium text-purple">
                    Session Rhythm (one per line)
                  </span>
                  <textarea
                    rows={3}
                    value={rhythmText}
                    onChange={(e) => setRhythmText(e.target.value)}
                    className="w-full rounded-lg border border-[#E0D6EA] px-3 py-2 text-[0.86rem] focus:border-purple focus:outline-none"
                  />
                </label>
              </div>

              <label className="block space-y-1">
                <span className="text-[0.82rem] font-medium text-purple">Parent Guidance Note</span>
                <input
                  type="text"
                  value={editing.parentGuidance}
                  onChange={(e) => setEditing({ ...editing, parentGuidance: e.target.value })}
                  className="w-full rounded-lg border border-[#E0D6EA] px-3 py-2 text-[0.9rem] focus:border-purple focus:outline-none"
                />
              </label>

              <div className="pt-3 flex items-center justify-end gap-2.5 border-t border-border-subtle">
                <button
                  type="button"
                  onClick={() => setEditing(null)}
                  className="rounded-lg border border-[#E0D6EA] px-4 py-2 text-[0.88rem] font-medium text-ink-secondary hover:bg-cream-deep"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-purple px-5 py-2 text-[0.88rem] font-semibold text-white hover:bg-purple-hover"
                >
                  Save Program
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
