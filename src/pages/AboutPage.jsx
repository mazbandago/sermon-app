export default function AboutPage() {
  return (
    <section className="mx-auto max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <h1 className="text-2xl font-bold text-slate-900">About This Archive</h1>
      <p className="mt-3 text-sm leading-relaxed text-slate-700">
        This platform preserves phone-recorded audio and video sermons previously shared across WhatsApp groups.
        By organizing every message by date, topic, and format, listeners can revisit past teachings anytime without losing files.
      </p>
      <div className="mt-6 rounded-xl bg-slate-50 p-4 text-sm text-slate-600">
        <p className="font-semibold text-slate-900">Have an older recording to preserve?</p>
        <p className="mt-1">
          Send the original audio/video file along with the approximate date and topic to the archive coordinator so it can be added permanently.
        </p>
      </div>
    </section>
  );
}