import { Link } from 'react-router-dom';
import { Headphones, Video, Play } from 'lucide-react';
import { useArchive } from '../Context/ArchiveContext';
import { FaFacebookF, FaWhatsapp } from 'react-icons/fa';
import { FaXTwitter, FaTiktok } from 'react-icons/fa6';
import { Avater } from './Avater';

const DEFAULT_UI = {
  showSpeaker: true,
  speakerPlacement: 'top', // 'top' | 'footer'
  avatarClass: 'h-9 w-9 rounded-full ring-1 ring-slate-200',
};

export default function SermonCard({ sermon, ui = DEFAULT_UI }) {
  const { setNowPlaying } = useArchive();
  const config = { ...DEFAULT_UI, ...ui };

  const isAudio = sermon.type === 'audio';
  const shareUrl = `${window.location.origin}/sermons/${sermon.id}`;
  const speakerName = sermon.speaker || 'Guest Speaker';
  const speakerPhoto = sermon.speakerAvatar ||'';

  const whatsappLink = `https://wa.me/?text=${encodeURIComponent(
    `Listen to "${sermon.title}" by ${speakerName}: ${shareUrl}`
  )}`;
  const facebookLink = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`;
  const xLink = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
    `Listen to "${sermon.title}" by ${speakerName}`
  )}&url=${encodeURIComponent(shareUrl)}`;

  const shareToTikTok = async () => {
    try {
      await navigator.clipboard.writeText(
        `Listen to "${sermon.title}" by ${speakerName}: ${shareUrl}`
      );
      alert('Sermon link copied! You can paste it on TikTok.');
    } catch (error) {
      console.error('Failed to copy link:', error);
      alert('Unable to copy the sermon link.');
    }
  };

  const speakerBlock = config.showSpeaker && (
    <div className="flex items-center gap-2.5">
      <Avater name={speakerName} src={speakerPhoto} className={config.avatarClass} />
      <div className="min-w-0">
        <p className="truncate text-sm font-medium text-slate-800">{speakerName}</p>
        {sermon.speakerRole && (
          <p className="truncate text-xs text-slate-500">{sermon.speakerRole}</p>
        )}
      </div>
    </div>
  );

  return (
    <article className="flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">
      <div>
        <div className="mb-3 flex items-center justify-between text-xs">
          <span
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-medium ${
              isAudio ? 'bg-emerald-50 text-emerald-700' : 'bg-indigo-50 text-indigo-700'
            }`}
          >
            {isAudio ? <Headphones size={12} /> : <Video size={12} />}
            {isAudio ? 'Audio' : 'Video'}
          </span>
          <span className="text-slate-500">
            {sermon.date} · {sermon.duration}
          </span>
        </div>

        {config.speakerPlacement === 'top' && <div className="mb-3">{speakerBlock}</div>}

        <Link to={`/sermons/${sermon.id}`} className="group">
          <h3 className="text-lg font-semibold text-slate-900 group-hover:text-emerald-700">
            {sermon.title}
          </h3>
        </Link>
        <p className="mt-1 text-xs font-medium text-slate-500">{sermon.series}</p>
        <p className="mt-2 line-clamp-2 text-sm text-slate-600">{sermon.summary}</p>
      </div>

      <div className="mt-5 space-y-3 border-t border-slate-100 pt-3">
        {config.speakerPlacement === 'footer' && speakerBlock}
        <div className="flex flex-wrap items-center gap-2">
          {isAudio ? (
            <button
              onClick={() => setNowPlaying(sermon)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-2.5 py-1.5 text-xs font-medium text-white hover:bg-emerald-700"
            >
              <Play size={13} /> Listen Now
            </button>
          ) : (
            <Link
              to={`/sermons/${sermon.id}`}
              className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-2.5 py-1.5 text-xs font-medium text-white hover:bg-indigo-700"
            >
              <Play size={13} /> Watch Video
            </Link>
          )}

          <a
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
            title="Share on WhatsApp"
            className="inline-flex items-center gap-1 rounded-lg border border-green-200 px-2.5 py-1.5 text-xs font-medium text-green-600 hover:bg-green-50"
          >
            <FaWhatsapp size={13} /> WhatsApp
          </a>

          <a
            href={facebookLink}
            target="_blank"
            rel="noopener noreferrer"
            title="Share on Facebook"
            className="inline-flex items-center gap-1 rounded-lg border border-blue-200 px-2.5 py-1.5 text-xs font-medium text-blue-600 hover:bg-blue-50"
          >
            <FaFacebookF size={13} /> Facebook
          </a>

          <a
            href={xLink}
            target="_blank"
            rel="noopener noreferrer"
            title="Share on X"
            className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-medium text-slate-900 hover:bg-slate-100"
          >
            <FaXTwitter size={13} /> Share
          </a>

          <button
            type="button"
            onClick={shareToTikTok}
            title="Copy sermon link for TikTok"
            className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-medium text-slate-900 hover:bg-slate-100"
          >
            <FaTiktok size={13} /> Copy Link
          </button>
        </div>
      </div>
    </article>
  );
}






// import { Link } from 'react-router-dom';
// import { Headphones, Video, Play, Share2 } from 'lucide-react';
// import { useArchive } from '../Context/ArchiveContext';
// import { FaFacebookF, FaWhatsapp } from "react-icons/fa";
// import { FaXTwitter,FaTiktok } from "react-icons/fa6";

// export default function SermonCard({ sermon }) {
//   const { setNowPlaying } = useArchive();
//   const isAudio = sermon.type === 'audio';
//   const shareUrl = `${window.location.origin}/sermons/${sermon.id}`;

//   const whatsappLink = `https://wa.me/?text=${encodeURIComponent(
//     `Listen to "${sermon.title}" by ${sermon.speaker}: ${shareUrl}`
//   )}`;

//   const facebookLink = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`;

//  const xLink = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
//   `Listen to "${sermon.title}" by ${sermon.speaker}`
// )}&url=${encodeURIComponent(shareUrl)}`;

// const shareToTikTok = async () => {
//   try {
//     await navigator.clipboard.writeText(
//       `Listen to "${sermon.title}" by ${sermon.speaker}: ${shareUrl}`
//     );

//     alert("Sermon link copied! You can paste it on TikTok.");
//   } catch (error) {
//     console.error("Failed to copy link:", error);
//     alert("Unable to copy the sermon link.");
//   }
// };

//   return (
//     <article className="flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">
//       <div>
//         <div className="mb-3 flex items-center justify-between text-xs">
//           <span
//             className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-medium ${
//               isAudio
//                 ? 'bg-emerald-50 text-emerald-700'
//                 : 'bg-indigo-50 text-indigo-700'
//             }`}
//           >
//             {isAudio ? <Headphones size={12} /> : <Video size={12} />}
//             {isAudio ? 'Audio' : 'Video'}
//           </span>
//           <span className="text-slate-500">{sermon.date} · {sermon.duration}</span>
//         </div>

//         <Link to={`/sermons/${sermon.id}`} className="group">
//           <h3 className="text-lg font-semibold text-slate-900 group-hover:text-emerald-700">
//             {sermon.title}
//           </h3>
//         </Link>
//         <p className="mt-1 text-xs font-medium text-slate-500">{sermon.series}</p>
//         <p className="mt-2 line-clamp-2 text-sm text-slate-600">{sermon.summary}</p>
//       </div>

//       <div className="mt-5 flex flex-wrap items-center justify-items-start gap-3 border-t border-slate-100 pt-3">
//         {isAudio ? (
//           <button
//             onClick={() => setNowPlaying(sermon)}
//             className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-2 py-1.5 text-xs font-medium text-white hover:bg-emerald-700"
//           >
//             <Play size={13} /> Listen Now
//           </button>
//         ) : (
//           <Link
//             to={`/sermons/${sermon.id}`}
//             className="inline-flex items-center gap-1 rounded-lg bg-indigo-600 px-1.5 py-1.5 text-xs font-medium text-white hover:bg-indigo-700"
//           >
//             <Play size={13} /> Watch Video
//           </Link>
//         )}

//         <div className="flex items-center gap-2">
//           <a
//             href={whatsappLink}
//             target="_blank"
//             rel="noreferrer"
//             title="Share on WhatsApp"
//             className="inline-flex items-center gap-1 rounded-lg border border-green-200 px-2.5 py-1.5 text-xs font-medium text-green-600 hover:bg-green-50"
//           >
//             <FaWhatsapp size={13} /> WhatsApp
//           </a>
//         </div>

//         <div className="flex items-center gap-2">
//          <a
//             href={facebookLink}
//             target="_blank"
//             rel="noopener noreferrer"
//             title="Share on Facebook"
//             className="inline-flex items-center gap-1 rounded-lg border border-blue-200 px-2.5 py-1.5 text-xs font-medium text-blue-600 hover:bg-blue-50"
//           >
//             <FaFacebookF size={13} />
//             Facebook
//           </a>
//         </div>

//         <div className="flex items-center gap-2">
//           <a
//             href={xLink}
//             target="_blank"
//             rel="noopener noreferrer"
//             title="Share on X"
//             className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-medium text-slate-900 hover:bg-slate-100"
//           >
//             <FaXTwitter size={13} />
//             Share
//           </a>
//         </div>

//         <div className="flex items-center gap-2">
//           <button
//             type="button"
//             onClick={shareToTikTok}
//             title="Copy sermon link for TikTok"
//             className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-medium text-slate-900 hover:bg-slate-100"
//           >
//             <FaTiktok size={13} />
//             Copy Link
//         </button>
//         </div>
        
//       </div>
//     </article>
//   );
// }