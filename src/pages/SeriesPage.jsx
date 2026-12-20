import { Link } from 'react-router-dom';
import { FolderOpen } from 'lucide-react';
import { useArchive } from '../context/ArchiveContext';

export default function SeriesPage() {
  const { sermons } = useArchive();

  const grouped = sermons.reduce((acc, sermon) => {
    if (!acc[sermon.series]) acc[sermon.series] = [];
    acc[sermon.series].push(sermon);
    return acc;
  }, {});

  const entries = Object.entries(grouped);

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Series & Topics</h1>
        <p className="mt-1 text-sm text-slate-600">
          Browse grouped teachings by theme or multi-part series.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {entries.map(([name, items]) => (
          <Link
            key={name}
            to={`/?series=${encodeURIComponent(name)}`}
            className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-emerald-300 hover:shadow-md"
          >
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
              <FolderOpen size={20} />
            </span>
            <h2 className="mt-4 text-lg font-semibold text-slate-900">{name}</h2>
            <p className="mt-1 text-sm text-slate-500">{items.length} recording(s)</p>
          </Link>
        ))}
      </div>
    </section>
  );
}