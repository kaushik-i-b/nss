export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[color:var(--brand-blue-dark)] text-white">
      <div className="container-narrow py-14 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white text-[color:var(--brand-blue)] flex items-center justify-center font-extrabold">
              NS
            </div>
            <p className="font-extrabold text-lg">National Secular Sangh</p>
          </div>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-blue-100">
            A people&apos;s movement of volunteers committed to secular values,
            constitutional spirit, and fraternity. Inspired by Nehru, Gandhi,
            Ambedkar and other nation builders.
          </p>
        </div>

        <div>
          <p className="text-sm font-bold uppercase tracking-wider text-blue-200">
            Explore
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <a href="#about" className="hover:text-[color:var(--brand-saffron)]">
                About
              </a>
            </li>
            <li>
              <a href="#values" className="hover:text-[color:var(--brand-saffron)]">
                Our Values
              </a>
            </li>
            <li>
              <a href="#programs" className="hover:text-[color:var(--brand-saffron)]">
                Programs
              </a>
            </li>
            <li>
              <a href="#news" className="hover:text-[color:var(--brand-saffron)]">
                News
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-bold uppercase tracking-wider text-blue-200">
            Contact
          </p>
          <ul className="mt-4 space-y-2 text-sm text-blue-100">
            <li>info@nssind.org</li>
            <li>Bengaluru, India</li>
          </ul>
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
