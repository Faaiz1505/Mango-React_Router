
import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import mango from "../../assets/Glossy 3D Mango Logo with Swoosh.png";


function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
    { name: "Github", path: "/github" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-orange-100 bg-white/95 shadow-sm backdrop-blur-md">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex min-h-[76px] items-center justify-between">

          {/* Logo */}
          <Link
            to="/"
            onClick={() => setIsOpen(false)}
            className="flex shrink-0 items-center gap-2"
          >
            <img
              src={mango}
              alt="Mango logo"
              className="h-11 w-11 rounded-full bg-orange-100 object-contain p-1"
            />
            <span className="text-2xl font-extrabold tracking-tight text-[#292318]">
              Mango<span className="text-[#e87516]">.</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex lg:items-center lg:gap-8">
            {navItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  `relative py-2 text-sm font-semibold transition-colors duration-200 hover:text-[#e87516] ${
                    isActive
                      ? "text-[#e87516] after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:rounded-full after:bg-[#e87516]"
                      : "text-gray-600"
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}
          </div>

          {/* Action Buttons + Mobile Menu Button */}
          <div className="flex items-center gap-2 sm:gap-3">

            <Link
              to="/contact"
              className="rounded-full bg-[#e87516] px-3 py-2 text-xs font-bold text-white shadow-md shadow-orange-500/20 transition hover:-translate-y-0.5 hover:bg-[#cf610d] sm:px-5 sm:text-sm"
            >
              Get in touch
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="flex h-10 w-10 items-center justify-center rounded-xl text-[#292318] transition hover:bg-orange-50 lg:hidden"
              aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isOpen}
              aria-controls="mobile-navigation"
            >
              {isOpen ? (
                <svg
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                <svg
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div
          id="mobile-navigation"
          className={`overflow-hidden transition-all duration-300 lg:hidden ${
            isOpen
              ? "max-h-96 border-t border-orange-100 pb-4 opacity-100"
              : "max-h-0 opacity-0"
          }`}
        >
          <ul className="flex flex-col gap-1 pt-3">
            {navItems.map((item) => (
              <li key={item.name}>
                <NavLink
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    `block rounded-xl px-4 py-3 text-sm font-semibold transition ${
                      isActive
                        ? "bg-orange-50 text-[#e87516]"
                        : "text-gray-600 hover:bg-orange-50 hover:text-[#e87516]"
                    }`
                  }
                >
                  {item.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
}

export default Header;
