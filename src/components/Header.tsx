"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import VolunteerSignup from "@/components/VolunteerSignup";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#philosophy", label: "Philosophy" },
  { href: "#values", label: "Values" },
  { href: "#leaders", label: "Inspiration" },
  { href: "#programs", label: "Programs" },
  { href: "#news", label: "Inauguration" },
  { href: "#contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/90 supports-[backdrop-filter]:bg-white/75 backdrop-blur-md border-b border-[color:var(--border)] shadow-[0_1px_0_rgba(8,36,60,0.04)]">
      <div className="tricolor-bar" />
      <div className="container-narrow flex items-center justify-between py-3 sm:py-4 gap-4">
        <Link
          href="/"
          className="flex items-center gap-3 min-w-0"
          onClick={() => setOpen(false)}
        >
          <Image
            src="/branding/nss-logo.png"
            alt="National Secular Sangh logo"
            width={48}
            height={48}
            priority
            className="w-11 h-11 sm:w-12 sm:h-12 object-contain shrink-0"
          />
          <div className="leading-tight min-w-0">
            <p className="font-extrabold text-[color:var(--brand-blue)] text-[15px] sm:text-lg truncate">
              National Secular Sangh
            </p>
            <p className="hidden sm:block text-[11px] text-[color:var(--muted)] tracking-[0.15em] uppercase">
              A People&apos;s Movement
            </p>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-6 xl:gap-7">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative text-sm font-semibold text-[color:var(--foreground)] hover:text-[color:var(--brand-saffron)] transition-colors after:absolute after:left-0 after:right-0 after:-bottom-1.5 after:h-0.5 after:bg-[color:var(--brand-saffron)] after:rounded-full after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:origin-left"
            >
              {link.label}
            </a>
          ))}
          <VolunteerSignup
            triggerLabel="Volunteer"
            triggerClassName="btn-primary text-sm !py-2.5 !px-5"
          />
        </nav>

        <button
          type="button"
          aria-label="Toggle menu"
          className="lg:hidden p-2 rounded-md border border-[color:var(--border)]"
          onClick={() => setOpen((value) => !value)}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {open ? (
              <>
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </>
            ) : (
              <>
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </>
            )}
          </svg>
        </button>
      </div>

      {open ? (
        <div className="lg:hidden border-t border-[color:var(--border)] bg-white">
          <div className="container-narrow py-4 flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="py-2 text-sm font-semibold text-[color:var(--foreground)] hover:text-[color:var(--brand-saffron)]"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2">
              <VolunteerSignup
                triggerLabel="Volunteer"
                triggerClassName="btn-primary text-sm w-full"
              />
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
