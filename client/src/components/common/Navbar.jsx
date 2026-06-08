import { useState } from "react";
import { Link } from "react-router-dom";
import logo2 from "../../assets/images/logoNavT.png";
import { useAuth } from "../../context/AuthContext";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-white/20 bg-white/90 shadow-sm backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link to="/" onClick={closeMenu} className="flex items-center">
          <img
            src={logo2}
            alt="MediFund Logo"
            className="h-[52px] w-auto object-contain md:h-12"
          />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          <Link
            to="/campaigns"
            className="font-semibold text-[#004e61] transition hover:text-[#006b84]"
          >
            Explore
          </Link>

          <Link
            to="/how-it-works"
            className="font-medium text-[#3e4948] transition hover:text-[#004e61]"
          >
            How It Works
          </Link>

          <Link
            to="/about"
            className="font-medium text-[#3e4948] transition hover:text-[#004e61]"
          >
            About Us
          </Link>
        </div>

        {/* Desktop Buttons */}
        <div className="hidden items-center gap-4 md:flex">
          <Link
            to="/login"
            className="rounded-xl border border-[#d9e1e3] px-5 py-2.5 font-medium text-[#3e4948] transition hover:bg-[#f2f4f6]"
          >
            Login
          </Link>

          <Link
            to="/start-campaign"
            className="rounded-xl bg-[#004e61] px-6 py-2.5 font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#006780] hover:shadow-lg active:scale-95"
          >
            Start Campaign
          </Link>
        </div>

        {/* Mobile Toggle Button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#dce3e5] bg-white text-2xl font-bold text-[#004e61] shadow-sm transition hover:bg-[#f2f4f6] md:hidden"
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? "×" : "☰"}
        </button>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`overflow-hidden border-t border-[#e3eaec] bg-white shadow-md transition-all duration-300 md:hidden ${
          menuOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="flex flex-col gap-3 px-4 py-5 sm:px-6">
          <Link
            to="/campaigns"
            onClick={closeMenu}
            className="rounded-2xl px-4 py-3 font-medium text-[#3e4948] transition hover:bg-[#f2f4f6] hover:text-[#004e61]"
          >
            Explore
          </Link>

          <Link
            to="/how-it-works"
            onClick={closeMenu}
            className="rounded-2xl px-4 py-3 font-medium text-[#3e4948] transition hover:bg-[#f2f4f6] hover:text-[#004e61]"
          >
            How It Works
          </Link>

          <Link
            to="/about"
            onClick={closeMenu}
            className="rounded-2xl px-4 py-3 font-medium text-[#3e4948] transition hover:bg-[#f2f4f6] hover:text-[#004e61]"
          >
            About Us
          </Link>

          <Link
            to="/login"
            onClick={closeMenu}
            className="rounded-2xl border border-[#d9e1e3] px-4 py-3 text-center font-medium text-[#3e4948] transition hover:bg-[#f2f4f6]"
          >
            Login
          </Link>

          <Link
            to="/start-campaign"
            onClick={closeMenu}
            className="rounded-2xl bg-[#004e61] px-5 py-3 text-center font-semibold text-white shadow-md transition hover:bg-[#006780]"
          >
            Start Campaign
          </Link>
        </div>
      </div>
    </header>
  );
}
