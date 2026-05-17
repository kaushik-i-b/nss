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
  { href: "#news", label: "News" },
  { href: "#contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-[color:var(--border)]">
      <div className="tricolor-bar" />
      <div className="container-narrow flex items-center justify-between py-4">
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <Image
            src="/branding/nss-logo.png"
            alt="National Secular Sangh logo"
            width={48}
            height={48}
            priority
            className="w-12 h-12 rounded-full object-contain"
          />
          <div className="leading-tight">
            <p className="font-extrabold text-[color:var(--brand-blue)] text-base sm:text-lg">
              National Secular Sangh
            </p>
            <p className="text-xs text-[color:var(--muted)] tracking-wide">
              A People&apos;s Movement
            </p>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-7">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-[color:var(--foreground)] hover:text-[color:var(--brand-saffron)] transition-colors"
            >
              {link.label}
            </a>
          ))}
          <VolunteerSignup triggerLabel="Volunteer" triggerClassName="btn-primary text-sm" />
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
