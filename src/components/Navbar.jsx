import { NavLink } from 'react-router-dom';
import { Mic2 } from 'lucide-react';

const navLinkClass = ({ isActive }) =>
  `text-sm font-medium transition-colors ${
    isActive ? 'text-emerald-700' : 'text-slate-600 hover:text-slate-900'
  }`;

export default function Navbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3.5">
        <NavLink to="/" className="flex items-center gap-2 font-bold text-slate-900">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-600 text-white">
            <Mic2 size={18} />
          </span>
          <span>SermonVault</span>
        </NavLink>

        <nav className="flex items-center gap-5">
          <NavLink to="/" end className={navLinkClass}>Archive</NavLink>
          <NavLink to="/series" className={navLinkClass}>Series</NavLink>
          <NavLink to="/about" className={navLinkClass}>About</NavLink>
          <NavLink
            to="/admin"
            className="rounded-lg bg-slate-900 px-3 py-1.5 text-sm font-medium text-white hover:bg-slate-700"
          >
            Admin
          </NavLink>
        </nav>
      </div>
    </header>
  );
}