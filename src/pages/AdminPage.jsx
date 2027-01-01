import { useState } from 'react';
import { Trash2, PlusCircle } from 'lucide-react';
import { useArchive } from '../Context/ArchiveContext';

const SPEAKER_AVATAR_PRESETS = [
  { label: 'Ustarz (Default)', value: '/speakers/ustarz.jpg' },
  { label: 'Malam Akilu', value: '/speakers/akilu.jpg' },
  { label: 'Malam Lukman', value: '/speakers/lukman.jpg' },
  { label: 'Malam Seeba', value: '/speakers/seeba.jpg' },
  { label: 'Imam Murtala', value: '/speakers/murtala.jpg' },
  { label: 'Maulim Khalifa', value: '/speakers/khalifa.jpg' },
];

const emptyForm = {
  title: '',
  speaker: 'Sheikh Mohammed Auwal Ustarz',
  speakerAvatar: '/speakers/ustarz.jpg',
  series: '',
  date: new Date().toISOString().split('T')[0],
  type: 'audio',
  duration: '15:00',
  mediaUrl: '',
  summary: '',
};

export default function AdminPage() {
  const { sermons, loading, error, addSermon, deleteSermon } = useArchive();
  const [form, setForm] = useState(emptyForm);
  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [feedback, setFeedback] = useState(null); // { type: 'success' | 'error', text: string }

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title || !form.series || !form.mediaUrl) return;
    setSubmitting(true);
    setFeedback(null);
    try {
      await addSermon({
        ...form,
        speakerAvatar: form.speakerAvatar.trim() || '/speakers/ustarz.jpg',
      });
      setForm(emptyForm);
      setFeedback({ type: 'success', text: 'Recording saved to Supabase.' });
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err?.message || 'Could not save recording to Supabase.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    setDeletingId(id);
    setFeedback(null);

    try {
      await deleteSermon(id);
      setFeedback({ type: 'success', text: 'Recording deleted from Supabase.' });
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err?.message || 'Could not delete recording.',
      });
    } finally {
      setDeletingId(null);
    }
  };

  const handlePresetChange = (e) => {
    const chosen = e.target.value;
    if (chosen === 'custom') return;
    setForm((prev) => ({ ...prev, speakerAvatar: chosen }));
  };

  const isPreset = SPEAKER_AVATAR_PRESETS.some((p) => p.value === form.speakerAvatar);

  return (
    <section className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Admin Archive Manager</h1>
        <p className="mt-1 text-sm text-slate-600">
          Speaker avatars reference files inside <code className="rounded bg-slate-200 px-1 py-0.5 text-xs">public/speakers/</code> as text paths.
        </p>
      </div>

      {feedback && (
        <div
          className={`rounded-xl border px-4 py-3 text-sm ${
            feedback.type === 'success'
              ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
              : 'border-rose-200 bg-rose-50 text-rose-800'
          }`}
        >
          {feedback.text}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="grid gap-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:grid-cols-2"
      >
        <h2 className="sm:col-span-2 text-lg font-semibold text-slate-900">Add New Recording</h2>

        <input
          required
          placeholder="Sermon Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
        <input
          required
          placeholder="Series / Topic"
          value={form.series}
          onChange={(e) => setForm({ ...form, series: e.target.value })}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
        <input
          placeholder="Speaker Name"
          value={form.speaker}
          onChange={(e) => setForm({ ...form, speaker: e.target.value })}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />

        <div className="flex gap-2">
          <select
            value={isPreset ? form.speakerAvatar : 'custom'}
            onChange={handlePresetChange}
            className="w-1/2 rounded-lg border border-slate-300 px-3 py-2 text-sm"
            aria-label="Speaker avatar preset"
          >
            {SPEAKER_AVATAR_PRESETS.map((preset) => (
              <option key={preset.value} value={preset.value}>
                {preset.label}
              </option>
            ))}
            <option value="custom">Custom path</option>
          </select>

          <input
            placeholder="/speakers/ustarz.jpg"
            value={form.speakerAvatar}
            onChange={(e) => setForm({ ...form, speakerAvatar: e.target.value })}
            className="w-1/2 rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </div>

        <div className="sm:col-span-2 flex items-center gap-3 rounded-lg bg-slate-50 px-3 py-2 border border-slate-200">
          {form.speakerAvatar ? (
            <img
              src={form.speakerAvatar}
              alt={form.speaker || 'Speaker preview'}
              className="h-10 w-10 shrink-0 rounded-full border border-slate-200 object-cover object-top"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
          ) : null}
          <span className="text-xs text-slate-600">
            Avatar path: <code className="rounded bg-white px-1.5 py-0.5">{form.speakerAvatar || 'none'}</code>
          </span>
        </div>

        <div className="flex gap-2">
          <select
            value={form.type}
            onChange={(e) => setForm({ ...form, type: e.target.value })}
            className="w-1/2 rounded-lg border border-slate-300 px-3 py-2 text-sm"
          >
            <option value="audio">Audio</option>
            <option value="video">Video</option>
          </select>
          <input
            type="date"
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
            className="w-1/2 rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </div>

        <input
          placeholder="Duration (e.g. 22:30)"
          value={form.duration}
          onChange={(e) => setForm({ ...form, duration: e.target.value })}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />

        <input
          required
          placeholder="External Audio/Video or YouTube URL"
          value={form.mediaUrl}
          onChange={(e) => setForm({ ...form, mediaUrl: e.target.value })}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm sm:col-span-2"
        />

        <textarea
          rows="2"
          placeholder="Brief summary or notes"
          value={form.summary}
          onChange={(e) => setForm({ ...form, summary: e.target.value })}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm sm:col-span-2"
        />

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-emerald-700 disabled:opacity-60 sm:col-span-2"
        >
          <PlusCircle size={16} />
          {submitting ? 'Saving to Supabase...' : 'Save Recording to Archive'}
        </button>
      </form>

      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold text-slate-900">Manage Recordings ({sermons.length})</h2>
        {loading ? (
          <p className="text-sm text-slate-500">Loading recordings...</p>
        ) : error ? (
          <p className="text-sm text-rose-600">Failed to load recordings: {error}</p>
        ) : (
          <div className="divide-y divide-slate-100">
            {sermons.map((sermon) => (
              <div key={sermon.id} className="flex items-center justify-between gap-4 py-3">
                <div className="flex items-center gap-3">
                  {sermon.speakerAvatar && (
                    <img
                      src={sermon.speakerAvatar}
                      alt={sermon.speaker}
                      className="h-9 w-9 shrink-0 rounded-full border border-slate-200 object-cover object-top"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                  )}
                  <div>
                    <p className="text-sm font-medium text-slate-900">{sermon.title}</p>
                    <p className="text-xs text-slate-500">
                      {sermon.speaker} · {sermon.series} · {sermon.type.toUpperCase()} · {sermon.date}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  disabled={deletingId === sermon.id}
                  onClick={() => handleDelete(sermon.id)}
                  className="rounded-lg p-2 text-rose-600 hover:bg-rose-50 disabled:opacity-50"
                  title="Delete recording"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
