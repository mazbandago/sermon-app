import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Share2, Download, Headphones } from 'lucide-react';
import { useArchive } from '../Context/ArchiveContext';

const getYouTubeEmbedUrl = (url) => {
  if (!url) return "";

  try {
    const parsedUrl = new URL(url);
    const hostname = parsedUrl.hostname.toLowerCase();

    let videoId = "";

    if (hostname === "youtu.be") {
      videoId = parsedUrl.pathname.split("/")[1];
    } else if (
      hostname === "youtube.com" ||
      hostname === "www.youtube.com" ||
      hostname === "m.youtube.com"
    ) {
      if (parsedUrl.pathname === "/watch") {
        videoId = parsedUrl.searchParams.get("v");
      } else if (parsedUrl.pathname.startsWith("/embed/")) {
        videoId = parsedUrl.pathname.split("/")[2];
      }
    }

    if (!/^[a-zA-Z0-9_-]{11}$/.test(videoId || "")) {
      return "";
    }

    return `https://www.youtube.com/embed/${videoId}`;
  } catch {
    return "";
  }
};

export default function SermonDetailPage() {
  const { id } = useParams();
  const { sermons, loading, error, setNowPlaying } = useArchive();

  if (loading) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
        Loading sermon...
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl border border-rose-200 bg-white p-8 text-center text-sm text-rose-600">
        {error}
      </div>
    );
  }

  const sermon = sermons.find((s) => String(s.id) === String(id));

  if (!sermon) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
        <h1 className="text-xl font-bold text-slate-900">Sermon Not Found</h1>
        <Link to="/" className="mt-4 inline-block text-sm font-medium text-emerald-700 hover:underline">
          ← Back to Archive
        </Link>
      </div>
    );
  }

  const shareUrl = window.location.href;
  const whatsappLink = `https://wa.me/?text=${encodeURIComponent(
    `Listen to "${sermon.title}" (${sermon.series}): ${shareUrl}`
  )}`;

  return (
    <article className="mx-auto max-w-3xl space-y-6">
      <Link to="/" className="inline-flex items-center gap-1.5 text-sm text-slate-600 hover:text-slate-900">
        <ArrowLeft size={16} /> Back to Archive
      </Link>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
          {sermon.series}
        </p>
        <h1 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">{sermon.title}</h1>
        <div className="mt-3 flex items-center gap-3 text-sm text-slate-500">
          {sermon.speakerAvatar && (
            <img
              src={sermon.speakerAvatar}
              alt={sermon.speaker}
              className="h-13 w-13 shrink-0 rounded-full border border-slate-200 object-cover object-top"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
          )}
          <p>
            {sermon.speaker} · {sermon.date} · {sermon.duration}
          </p>
        </div>

        <div className="mt-6">
            {sermon.type === 'video' ? (
              getYouTubeEmbedUrl(sermon.mediaUrl) ? (
                <iframe
                  src={getYouTubeEmbedUrl(sermon.mediaUrl)}
                  title={sermon.title}
                  className="aspect-video w-full rounded-xl bg-black"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              ) : (
                <video
                  controls
                  src={sermon.mediaUrl}
                  className="aspect-video w-full rounded-xl bg-black"
                />
              )
            ) : (
            <div className="space-y-3 rounded-xl bg-slate-50 p-4 border border-slate-200">
              <audio controls src={sermon.mediaUrl} className="w-full" />
              <button
                onClick={() => setNowPlaying(sermon)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 hover:underline"
              >
                <Headphones size={14} /> Continue playing in mini-player while browsing
              </button>
            </div>
          )}
        </div>

        <p className="mt-6 text-sm leading-relaxed text-slate-700">{sermon.summary}</p>

        <div className="mt-6 flex flex-wrap gap-3 border-t border-slate-100 pt-5">
          <a
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700"
          >
            <Share2 size={15} /> Share to WhatsApp
          </a>
          <a
            href={sermon.mediaUrl}
            download
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            <Download size={15} /> Open / Download File
          </a>
        </div>
      </div>
    </article>
  );
}