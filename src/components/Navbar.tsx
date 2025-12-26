"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const clipPath = `polygon(
    1.5% 0%,
    0% 25%,
    1.5% 100%,
    98.5% 100%,
    100% 75%,
    98.5% 0%
  )`;

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/tournaments", label: "Tournaments" },
    { href: "/team-list", label: "Team List" },
    { href: "/about-us", label: "About Us" },
    { href: "/contact-us", label: "Contact Us" },
  ];

  return (
    <div className="relative z-50 w-[97%] max-w-[1400px] mx-auto mt-4">
      {/* White side borders */}
      <div
        className="absolute inset-0 bg-white hidden md:block"
        style={{
          clipPath,
          transform: "scaleX(1.01)",
          transformOrigin: "center",
        }}
      />

      {/* Main navbar - Desktop with clip, Mobile rounded */}
      <nav
        className="relative w-full bg-gradient-to-r from-[#CC4D00] to-[#F28401] px-4 md:px-6 py-2 shadow-lg rounded-lg md:rounded-none"
        style={{ clipPath }}
      >
        <div className="max-w-7xl mx-auto flex items-center px-2 md:px-8">
          <Link href="/" className="flex items-center">
            <Image
              src="/assets/logo.png"
              alt="Logo"
              width={60}
              height={30}
              className="h-auto w-10 md:w-auto"
              priority
            />
          </Link>

          {/* Desktop nav links */}
          <div className="hidden lg:flex items-center gap-6 ml-35">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="nav-link">
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop sign in button */}
          <button className="hidden lg:block ml-auto mr-30 px-12 py-1.5 border border-white rounded-full text-white font-normal text-sm hover:bg-white/10 transition-colors">
            Sign In
          </button>

          {/* Mobile hamburger button */}
          <button
            className="lg:hidden ml-auto p-2 text-white"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            <div className="w-6 h-5 flex flex-col justify-between">
              <span className={`block h-0.5 w-full bg-white transition-transform ${isOpen ? "rotate-45 translate-y-2" : ""}`} />
              <span className={`block h-0.5 w-full bg-white transition-opacity ${isOpen ? "opacity-0" : ""}`} />
              <span className={`block h-0.5 w-full bg-white transition-transform ${isOpen ? "-rotate-45 -translate-y-2" : ""}`} />
            </div>
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {isOpen && (
        <div className="lg:hidden absolute left-0 right-0 top-[calc(100%+8px)] z-50">
          <div className="bg-gradient-to-br from-[#CC4D00] to-[#F28401] rounded-2xl shadow-2xl mx-2 overflow-hidden border border-white/20">
            <div className="flex flex-col py-4">
              {navLinks.map((link, index) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="px-6 py-3 text-white font-medium text-base hover:bg-white/10 transition-colors"
                  style={{ fontFamily: "var(--font-oxanium)" }}
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <div className="px-6 pt-3 mt-2 border-t border-white/20">
                <button className="w-full py-2.5 border border-white rounded-full text-white font-medium text-sm hover:bg-white/10 transition-colors">
                  Sign In
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
