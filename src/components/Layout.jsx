import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import MiniAudioPlayer from './MiniAudioPlayer';

export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <Navbar />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 pb-28">
        <Outlet />
      </main>
      <Footer />
      <MiniAudioPlayer />
    </div>
  );
}