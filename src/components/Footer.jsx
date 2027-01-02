import { NavLink } from 'react-router-dom';
import { ArrowUp, BookOpen, Heart } from 'lucide-react';
import Akbar from '../assets/ustarz.jpg';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const footerLinkClass = ({ isActive }) =>
    `text-sm transition-colors duration-200 ${
      isActive
        ? 'text-emerald-700 font-semibold'
        : 'text-slate-600 hover:text-emerald-700'
    }`;

  return (
    <footer className="mt-16 border-t border-slate-200 bg-slate-50">

      {/* Main Footer */}
      <div className="mx-auto max-w-5xl px-4 py-12">

        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 md:grid-cols-3">

          {/* Section 1: Branding */}
          <div className="space-y-4">

            <NavLink
              to="/"
              className="flex items-center gap-3"
            >
              <img
                src={Akbar}
                alt="SermonVault logo"
                className="h-12 w-12 rounded-lg border border-slate-200 object-cover object-top"
              />

              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  SermonVault
                </h2>

                <p
                  lang="ar"
                  dir="rtl"
                  className="text-sm text-emerald-700"
                >
                  أرشيف العظات
                </p>
              </div>
            </NavLink>

            <p className="max-w-xs text-sm leading-relaxed text-slate-600">
              Preserving sermons, sharing knowledge,
              and inspiring faith for generations
              to come.
            </p>

            <div className="flex items-center gap-2 text-sm text-emerald-700">
              <Heart size={16} />
              <span>Preserving knowledge and faith</span>
            </div>

          </div>

          {/* Section 2: Quick Links */}
          <div>

            <h3 className="mb-5 text-sm font-bold uppercase tracking-wider text-slate-900">
              Quick Links
            </h3>

            <nav
              aria-label="Footer navigation"
              className="flex flex-col items-start gap-3"
            >

              <NavLink
                to="/"
                end
                className={footerLinkClass}
              >
                Archive
              </NavLink>

              <NavLink
                to="/series"
                className={footerLinkClass}
              >
                Series
              </NavLink>

              <NavLink
                to="/about"
                className={footerLinkClass}
              >
                About
              </NavLink>

              <NavLink
                to="/admin"
                className={footerLinkClass}
              >
                Admin
              </NavLink>

            </nav>

          </div>

          {/* Section 3: About the Archive */}
          <div>

            <h3 className="mb-5 text-sm font-bold uppercase tracking-wider text-slate-900">
              About SermonVault
            </h3>

            <div className="space-y-4">

              <div className="flex items-start gap-3">

                <BookOpen
                  size={20}
                  className="mt-0.5 shrink-0 text-emerald-700"
                />

                <p className="text-sm leading-relaxed text-slate-600">
                  A digital archive dedicated to
                  preserving and organizing valuable
                  sermons for easy access and
                  future listening.
                </p>

              </div>

              <p className="text-sm leading-relaxed text-slate-600">
                Explore inspiring sermons, discover
                meaningful series, and revisit
                timeless teachings.
              </p>

            </div>

          </div>

        </div>

      </div>

      {/* Bottom Footer */}
      <div className="border-t border-slate-200 bg-white">

        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-4 py-5 text-center sm:flex-row sm:text-left">

          {/* Copyright */}
          <p className="text-xs text-slate-500">
            © {currentYear} SermonVault Archive.
            All rights reserved.
          </p>

          {/* Designer Credit */}
          <p className="text-xs text-slate-500">
            Designed & Developed by{' '}
            <span className="font-semibold text-emerald-700">
              MazBandago
            </span>
          </p>

          {/* Back to Top */}
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="group flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 transition-all duration-200 hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700"
          >
            Back to Top

            <ArrowUp
              size={15}
              className="transition-transform duration-200 group-hover:-translate-y-1"
            />
          </button>

        </div>

      </div>

    </footer>
  );
}