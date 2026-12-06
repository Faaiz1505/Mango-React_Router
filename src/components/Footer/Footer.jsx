
import React from "react";
import { Link } from "react-router-dom";
import mango from "../../assets/Glossy 3D Mango Logo with Swoosh.png";


function Footer() {
  return (
    <footer className="bg-[#292318] text-white">
      <div className="mx-auto max-w-7xl px-6 py-10">

        {/* Top Section */}
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">

          {/* Brand */}
          <div className="max-w-sm">
            <Link to="/" className="inline-flex items-center gap-3">
              <img
                src={mango}
                alt="Mango logo"
                className="h-14 w-14 rounded-full bg-orange-100 object-contain p-1"
              />
              <span className="text-2xl font-extrabold tracking-tight">
                Mango<span className="text-orange-400">.</span>
              </span>
            </Link>

            <p className="mt-4 max-w-xs text-sm leading-6 text-gray-400">
              A creative React project built to explore modern web
              development and navigation.
            </p>

            <p className="mt-3 text-sm font-semibold text-orange-400">
              Created by NafasHub.
            </p>
          </div>

          {/* Footer Links */}
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">

            <div>
              <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-orange-400">
                Explore
              </h3>
              <ul className="space-y-3 text-sm text-gray-400">
                <li>
                  <Link to="/" className="transition hover:text-white">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="transition hover:text-white">
                    About
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="transition hover:text-white">
                    Contact
                  </Link>
                </li>
                </li>
                <li>
                  <Link to="/github" className="transition hover:text-white">
                    GitHub 
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-orange-400">
                Connect
              </h3>
              <ul className="space-y-3 text-sm text-gray-400">
                <li>
                  <a
                    href="https://github.com/Faaiz1505"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition hover:text-white"
                  >
                    GitHub
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:nafashub755@gmail.com"
                    className="transition hover:text-white"
                  >
                    Email
                  </a>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-orange-400">
                The Project
              </h3>
              <p className="max-w-[180px] text-sm leading-6 text-gray-400">
                Built with React, React Router and Tailwind CSS.
              </p>
            </div>

          </div>
        </div>

        {/* Divider */}
        <div className="my-8 border-t border-white/10"></div>

        {/* Bottom Section */}
        <div className="flex flex-col gap-3 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left">
          <p className="text-sm text-gray-400">
            © {new Date().getFullYear()}{" "}
            <span className="font-semibold text-white">NafasHubCode</span>.
            All rights reserved.
          </p>

          <Link
            to="/"
            className="text-sm font-medium text-gray-400 transition hover:text-orange-400"
          >
            Made with creativity <span className="text-orange-400">✦</span>
          </Link>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
