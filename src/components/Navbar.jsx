import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import Akbar from '../assets/ustarz.jpg';

const navLinkClass = ({ isActive }) =>
  `text-sm font-medium transition-colors ${
    isActive ? 'text-emerald-700' : 'text-slate-600 hover:text-slate-900'
  }`;

const mobileNavLinkClass = ({ isActive }) =>
  `block rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
    isActive
      ? 'bg-emerald-50 text-emerald-700'
      : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
  }`;

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3.5">
        <NavLink
          to="/"
          onClick={closeMenu}
          className="flex min-w-0 items-center gap-2 font-bold text-slate-900"
        >
          <img
            src={Akbar}
            alt="SermonVault logo"
            className="h-10 w-10 shrink-0 rounded-lg border border-slate-200 object-cover object-top"
          />
          <span className="truncate text-sm sm:text-base">
            SermonVault (أرشيف العظات)
          </span>
        </NavLink>

        {/* Desktop navigation: hidden on small screens, visible from md (768px+) */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-5 md:flex"
        >
          <NavLink to="/" end className={navLinkClass}>
            Archive
          </NavLink>
          <NavLink to="/series" className={navLinkClass}>
            Series
          </NavLink>
          <NavLink to="/about" className={navLinkClass}>
            About
          </NavLink>
          <NavLink
            to="/admin"
            className="rounded-lg bg-slate-900 px-3 py-1.5 text-sm font-medium text-white transition-colors hover:bg-slate-700"
          >
            Admin
          </NavLink>
        </nav>

        {/* Mobile hamburger button: visible below md, hidden on md+ */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-menu"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition-colors hover:bg-slate-100 md:hidden"
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile collapsible drawer */}
      {menuOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile navigation"
          className="border-t border-slate-200 bg-white px-4 py-3 md:hidden"
        >
          <div className="flex flex-col space-y-1">
            <NavLink to="/" end onClick={closeMenu} className={mobileNavLinkClass}>
              Archive
            </NavLink>
            <NavLink to="/series" onClick={closeMenu} className={mobileNavLinkClass}>
              Series
            </NavLink>
            <NavLink to="/about" onClick={closeMenu} className={mobileNavLinkClass}>
              About
            </NavLink>
            <NavLink
              to="/admin"
              onClick={closeMenu}
              className="mt-2 block rounded-lg bg-slate-900 px-3 py-2 text-center text-sm font-medium text-white transition-colors hover:bg-slate-700"
            >
              Admin
            </NavLink>
          </div>
        </nav>
      )}
    </header>
  );
}