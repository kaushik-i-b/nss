import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[color:var(--brand-blue-dark)] text-white relative">
      <div className="tricolor-bar" />
      <div className="container-narrow py-14 grid gap-10 md:grid-cols-12">
        <div className="md:col-span-5">
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/branding/nss-logo.png"
              alt="National Secular Sangh logo"
              width={48}
              height={48}
              className="w-12 h-12 object-contain"
            />
            <div className="leading-tight">
              <p className="font-extrabold text-lg">National Secular Sangh</p>
              <p className="text-[11px] text-blue-200 tracking-[0.15em] uppercase">
                A People&apos;s Movement
              </p>
            </div>
          </Link>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-blue-100">
            A people&apos;s movement of volunteers committed to secular values,
            constitutional spirit, and fraternity. Inspired by Nehru, Gandhi,
            Ambedkar and other nation builders.
          </p>
          <p className="mt-4 text-sm text-blue-200 italic">
            Rastravaad = Manavavaad = Lokvaad
          </p>
        </div>

        <div className="md:col-span-3">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-200">
            Explore
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <a
                href="#about"
                className="hover:text-[color:var(--brand-saffron)] transition-colors"
              >
                About
              </a>
            </li>
            <li>
              <a
                href="#philosophy"
                className="hover:text-[color:var(--brand-saffron)] transition-colors"
              >
                Philosophy
              </a>
            </li>
            <li>
              <a
                href="#values"
                className="hover:text-[color:var(--brand-saffron)] transition-colors"
              >
                Our Values
              </a>
            </li>
            <li>
              <a
                href="#programs"
                className="hover:text-[color:var(--brand-saffron)] transition-colors"
              >
                Programs
              </a>
            </li>
            <li>
              <a
                href="#news"
                className="hover:text-[color:var(--brand-saffron)] transition-colors"
              >
                Inauguration
              </a>
            </li>
            <li>
              <a
                href="#join"
                className="hover:text-[color:var(--brand-saffron)] transition-colors"
              >
                Volunteer
              </a>
            </li>
          </ul>
        </div>

        <div className="md:col-span-4">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-200">
            Contact
          </p>
          <ul className="mt-4 space-y-2 text-sm text-blue-100">
            <li>
              <a
                href="mailto:info@nssind.org"
                className="hover:text-[color:var(--brand-saffron)] transition-colors"
              >
                info@nssind.org
              </a>
            </li>
            <li>Bengaluru, India</li>
          </ul>
          <p className="mt-6 text-xs text-blue-200 leading-relaxed">
            Write to us for partnership enquiries, volunteer registration or
            media questions. We reply within two working days.
          </p>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-narrow py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-blue-200">
          <p>© {year} National Secular Sangh. All rights reserved.</p>
          <p>Built with values of equality, dignity and fraternity.</p>
        </div>
      </div>
    </footer>
  );
}
