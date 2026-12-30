import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useApp } from "../context/AppContext.jsx";

const links = [
  ['Home', '/'],
  ["Explore Creators", "/explore/creators"],
  ["Professionals", "/explore/professionals"],
  ["Services", "/services"],
  ["Campaigns", "/campaigns"],
  ["How It Works", "/how-it-works"],
];

const roles = [
  ["creator", "Creator"],
  ["professional", "Professional"],
  ["brand", "Brand"],
  ["admin", "Admin"],
];

export default function Navbar() {
  const { role, setRole } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="glass sticky top-0 z-40">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        {/* Logo */}
        <Link
          to="/"
          onClick={closeMenu}
          className="flex shrink-0 items-center gap-2"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-brand-500 font-display text-lg font-extrabold text-white sm:h-10 sm:w-10">
            C
          </span>
          <span className="font-display text-lg font-extrabold sm:text-xl">
            Creator<span className="text-brand-500">Hub</span>
          </span>
        </Link>

        {/* Desktop navigation links */}
        <nav className="hidden items-center gap-5 text-sm font-semibold lg:flex xl:gap-6">
          {links.map(([label, to]) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `whitespace-nowrap transition hover:text-brand-600 ${isActive ? "text-brand-600" : ""}`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          {/* Login stays in the navbar on desktop only */}
          <Link
            to="/login"
            className="hidden whitespace-nowrap text-sm font-semibold transition hover:text-brand-600 lg:block"
          >
            Login
          </Link>
          <Link
            to="/signup"
            onClick={closeMenu}
            className="btn whitespace-nowrap bg-gradient-to-r from-brand-400 to-brand-600 px-4 py-2 text-sm hover:from-brand-500 hover:to-brand-600 sm:px-5 sm:py-2.5"
          >
            Join Now
          </Link>

          {/* Phone menu button */}
          {/* Phone menu button — glassmorphism circle, lines turn into X */}
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex h-11 w-11 flex-col items-center justify-center gap-[5px] rounded-full border border-white/70 bg-brand-100/50 shadow-soft backdrop-blur-xl transition hover:bg-brand-100/80 active:scale-95 lg:hidden"
          >
            <span
              className={`block h-[2.5px] w-5 rounded-full bg-brand-600 transition-all duration-300 ${menuOpen ? "translate-y-[7.5px] rotate-45" : ""}`}
            />
            <span
              className={`block h-[2.5px] w-5 rounded-full bg-brand-600 transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`}
            />
            <span
              className={`block h-[2.5px] w-5 rounded-full bg-brand-600 transition-all duration-300 ${menuOpen ? "-translate-y-[7.5px] -rotate-45" : ""}`}
            />
          </button>
        </div>
      </div>

      {/* Phone menu panel */}
      {menuOpen && (
        <div className="px-4 pb-4 lg:hidden">
          <div className="fade-up rounded-3xl border border-line bg-white p-4 shadow-soft">
            {/* Login and Join Now inside the menu */}
            <Link
              to="/login"
              onClick={closeMenu}
              className="btn-outline w-full py-2.5 text-sm"
            >
              Login
            </Link>
            <Link
              to="/signup"
              onClick={closeMenu}
              className="btn mt-2 w-full bg-gradient-to-r from-brand-400 to-brand-600 py-2.5 text-sm"
            >
              Join Now
            </Link>

            {/* Menu links */}
            <nav className="mt-3 divide-y divide-line">
              {links.map(([label, to]) => (
                <NavLink
                  key={to}
                  to={to}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `flex items-center justify-between py-3 text-sm font-semibold ${isActive ? "text-brand-600" : ""}`
                  }
                >
                  {label}
                  <span className="text-brand-500">›</span>
                </NavLink>
              ))}
            </nav>

            {/* Switch Role inside the menu */}
            <p className="mt-4 text-xs font-bold uppercase tracking-wide text-gray-500">
              Switch Role
            </p>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {roles.map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setRole(value)}
                  className={`rounded-full border px-3 py-2 text-sm font-semibold transition ${
                    role === value
                      ? "border-brand-500 bg-brand-500 text-white shadow-soft"
                      : "border-line bg-white hover:border-brand-300 hover:bg-brand-50"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
