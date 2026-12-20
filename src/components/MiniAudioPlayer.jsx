import { X, Headphones } from 'lucide-react';
import { useArchive } from '../context/ArchiveContext';

export default function MiniAudioPlayer() {
  const { nowPlaying, setNowPlaying } = useArchive();

  if (!nowPlaying || nowPlaying.type !== 'audio') return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-slate-200 bg-white shadow-lg">
      <div className="mx-auto flex max-w-5xl flex-col gap-2 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3 min-w-0">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
            <Headphones size={18} />
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-slate-900">{nowPlaying.title}</p>
            <p className="truncate text-xs text-slate-500">{nowPlaying.speaker} · {nowPlaying.series}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <audio controls autoPlay src={nowPlaying.mediaUrl} className="h-9 w-full sm:w-72" />
          <button
            onClick={() => setNowPlaying(null)}
            aria-label="Close player"
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
          >
            <X size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}