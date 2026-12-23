import { useEffect, useState } from 'react';
import { CheckCircle2, Plus, RotateCcw, Save, Trash2 } from 'lucide-react';
import { useCms } from '../../context/CmsContext';
import type { AqArea, AqQuestion } from '../../types/cms';
import { AdminLayout } from './AdminLayout';

const AREA_OPTIONS: AqArea[] = [
  'Social & Eye Contact',
  'Communication',
  'Sensory & Comfort',
  'Routines & Play',
];

export function AdminAqTestPage() {
  const { store, updateAqQuestions, resetAqQuestions } = useCms();
  const [draft, setDraft] = useState<AqQuestion[]>(store.aqQuestions);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    setDraft(store.aqQuestions);
  }, [store.aqQuestions]);

  const handleFieldChange = <K extends keyof AqQuestion>(
    id: string,
    key: K,
    value: AqQuestion[K]
  ) => {
    setDraft((prev) => prev.map((q) => (q.id === id ? { ...q, [key]: value } : q)));
    if (notice) setNotice(null);
  };

  const handleAdd = () => {
    const newItem: AqQuestion = {
      id: `aq-${Date.now().toString(36)}`,
      text: '',
      example: '',
      area: 'Social & Eye Contact',
    };
    setDraft((prev) => [...prev, newItem]);
    setNotice(null);
  };

  const handleDelete = (id: string) => {
    setDraft((prev) => prev.filter((q) => q.id !== id));
    setNotice(null);
  };

  const handleSave = () => {
    const cleaned = draft
      .map((q) => ({
        ...q,
        text: q.text.trim(),
        example: q.example.trim(),
      }))
      .filter((q) => q.text.length > 0);

    if (cleaned.length === 0) {
      setNotice('Please keep at least one question before saving.');
      return;
    }

    updateAqQuestions(cleaned);
    setNotice(`Saved ${cleaned.length} AQ Test questions — live on the public site.`);
  };

  const handleReset = () => {
    resetAqQuestions();
    setNotice('Restored default 10 AQ Test questions.');
  };

  const inputClass =
    'w-full rounded-lg border border-[#E0D6EA] bg-cream/40 px-3 py-2 text-[0.86rem] text-ink placeholder:text-ink-muted/60 focus:border-purple focus:bg-white focus:outline-none transition-colors';

  return (
    <AdminLayout
      title="AQ Test Manager"
      subtitle="Add, edit, or remove the parent reflection questions shown on the public website."
    >
      <div className="space-y-4">
        {/* Top Action Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border-warm bg-white px-5 py-3.5">
          <div className="text-[0.86rem] text-ink-secondary">
            Showing <strong className="text-purple-deep">{draft.length}</strong>{' '}
            {draft.length === 1 ? 'question' : 'questions'}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border-warm bg-white px-3 py-1.5 text-[0.82rem] font-medium text-ink-secondary hover:bg-cream-deep cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Default 10
            </button>
            <button
              type="button"
              onClick={handleAdd}
              className="inline-flex items-center gap-1.5 rounded-lg border border-purple/40 bg-purple-soft px-3.5 py-1.5 text-[0.82rem] font-semibold text-purple hover:bg-purple/15 cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              Add Question
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="inline-flex items-center gap-1.5 rounded-lg bg-purple px-4 py-1.5 text-[0.82rem] font-semibold text-white hover:bg-purple-hover cursor-pointer"
            >
              <Save className="h-3.5 w-3.5" />
              Save Changes
            </button>
          </div>
        </div>

        {notice && (
          <div className="flex items-center gap-2 rounded-lg border border-[#CBE3D6] bg-[#EAF4EE] px-4 py-2.5 text-[0.84rem] text-[#2C6C4D]">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>{notice}</span>
          </div>
        )}

        {/* Editable Question List */}
        <div className="space-y-3">
          {draft.map((q, idx) => (
            <div
              key={q.id}
              className="rounded-xl border border-border-warm bg-white p-5 space-y-3.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-purple text-[0.76rem] font-bold text-gold">
                    {idx + 1}
                  </span>
                  <select
                    value={q.area}
                    onChange={(e) => handleFieldChange(q.id, 'area', e.target.value as AqArea)}
                    aria-label={`Category for question ${idx + 1}`}
                    className="rounded-lg border border-[#E0D6EA] bg-cream px-2.5 py-1 text-[0.8rem] font-medium text-purple-deep focus:border-purple focus:outline-none"
                  >
                    {AREA_OPTIONS.map((area) => (
                      <option key={area} value={area}>
                        {area}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="button"
                  onClick={() => handleDelete(q.id)}
                  className="inline-flex items-center gap-1 rounded-lg border border-border-warm px-2.5 py-1 text-[0.78rem] font-medium text-ink-muted hover:border-red-200 hover:bg-red-50 hover:text-red-700 cursor-pointer"
                  aria-label={`Delete question ${idx + 1}`}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Delete
                </button>
              </div>

              <label className="block space-y-1">
                <span className="text-[0.76rem] font-medium text-ink-secondary">
                  Question Text *
                </span>
                <input
                  type="text"
                  value={q.text}
                  onChange={(e) => handleFieldChange(q.id, 'text', e.target.value)}
                  placeholder="Enter a clear question for parents..."
                  className={inputClass}
                />
              </label>

              <label className="block space-y-1">
                <span className="text-[0.76rem] font-medium text-ink-secondary">
                  Everyday Example Hint (optional)
                </span>
                <input
                  type="text"
                  value={q.example}
                  onChange={(e) => handleFieldChange(q.id, 'example', e.target.value)}
                  placeholder="e.g., For example, covering their ears during loud sounds."
                  className={inputClass}
                />
              </label>
            </div>
          ))}
        </div>

        {/* Bottom Save Button for convenience */}
        <div className="flex justify-end pt-1">
          <button
            type="button"
            onClick={handleSave}
            className="inline-flex items-center gap-1.5 rounded-lg bg-purple px-5 py-2.5 text-[0.86rem] font-semibold text-white hover:bg-purple-hover cursor-pointer"
          >
            <Save className="h-4 w-4" />
            Save All Questions
          </button>
        </div>
      </div>
    </AdminLayout>
  );
}
