import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import { useArchive } from '../context/ArchiveContext';
import SermonCard from '../components/SermonCard';

export default function HomePage() {
  const { sermons } = useArchive();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialSeries = searchParams.get('series') || 'All';

  const [query, setQuery] = useState('');
  const [format, setFormat] = useState('all');

  const seriesOptions = useMemo(
    () => ['All', ...new Set(sermons.map((s) => s.series))],
    [sermons]
  );

  const filtered = useMemo(() => {
    return sermons.filter((s) => {
      const matchesFormat = format === 'all' || s.type === format;
      const matchesSeries = initialSeries === 'All' || s.series === initialSeries;
      const matchesQuery =
        s.title.toLowerCase().includes(query.toLowerCase()) ||
        s.summary.toLowerCase().includes(query.toLowerCase()) ||
        s.series.toLowerCase().includes(query.toLowerCase());
      return matchesFormat && matchesSeries && matchesQuery;
    });
  }, [sermons, format, initialSeries, query]);

  return (
    <section className="space-y-6">
      <div className="rounded-2xl bg-slate-900 p-6 text-white sm:p-8">
        <h1 className="text-2xl font-bold sm:text-3xl">Centralized Sermon Archive</h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-300">
          Every audio and video recording preserved in one searchable place—so no reminder gets lost in WhatsApp chats.
        </p>

        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by title, topic, or series..."
              className="w-full rounded-lg bg-white py-2.5 pl-9 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <select
            value={initialSeries}
            onChange={(e) => {
              const val = e.target.value;
              setSearchParams(val === 'All' ? {} : { series: val });
            }}
            className="rounded-lg bg-white px-3 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            {seriesOptions.map((series) => (
              <option key={series} value={series}>
                {series === 'All' ? 'All Series' : series}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          {['all', 'audio', 'video'].map((item) => (
            <button
              key={item}
              onClick={() => setFormat(item)}
              className={`rounded-full px-4 py-1.5 text-xs font-medium capitalize transition ${
                format === item
                  ? 'bg-emerald-600 text-white'
                  : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-100'
              }`}
            >
              {item}
            </button>
          ))}
        </div>
        <p className="text-xs text-slate-500">{filtered.length} recording(s)</p>
      </div>

      {filtered.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((sermon) => (
            <SermonCard key={sermon.id} sermon={sermon} />
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">
          No sermons matched your filters.
        </div>
      )}
    </section>
  );
}