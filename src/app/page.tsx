import Image from "next/image";
import ContactForm from "@/components/ContactForm";
import LiveStats from "@/components/LiveStats";
import VolunteerSignup from "@/components/VolunteerSignup";

const philosophy = [
  {
    term: "Janavad",
    translation: "Rule by the People",
    description:
      "True nationhood begins with the participation of every citizen. Janavad is the conviction that power belongs to the people and must serve them.",
  },
  {
    term: "Manavavad",
    translation: "Humanism",
    description:
      "Manavavad places human dignity above ideology. Every person — regardless of faith, caste or language — deserves equal respect and care.",
  },
  {
    term: "Lokvaad",
    translation: "The People's Voice",
    description:
      "Lokvaad means listening to and uplifting the collective will of ordinary people. The nation grows when its people speak and are heard.",
  },
];

const values = [
  {
    title: "Secularism",
    description:
      "Defend the constitutional principle of equal respect for all faiths and the right of every citizen to live with dignity.",
  },
  {
    title: "Fraternity",
    description:
      "Build trust between communities through dialogue, neighbourhood service and shared cultural celebration.",
  },
  {
    title: "Equality",
    description:
      "Stand against discrimination of caste, gender or religion and advocate equal opportunity for all.",
  },
  {
    title: "Constitutional Spirit",
    description:
      "Promote awareness of the Indian Constitution, its values and the duties of every citizen.",
  },
];

const leaders = [
  {
    name: "Jawaharlal Nehru",
    role: "First Prime Minister of India",
    quote:
      "We have to build the noble mansion of free India where all her children may dwell.",
    accent: "var(--brand-blue)",
  },
  {
    name: "Mahatma Gandhi",
    role: "Father of the Nation",
    quote:
      "The best way to find yourself is to lose yourself in the service of others.",
    accent: "var(--brand-green)",
  },
  {
    name: "Dr. B. R. Ambedkar",
    role: "Architect of the Constitution",
    quote:
      "Fraternity means a sense of common brotherhood of all Indians.",
    accent: "var(--brand-saffron)",
  },
];

const programs = [
  {
    title: "Youth Fraternity Circles",
    description:
      "Local circles where college students study the Constitution and lead inter-community service projects.",
  },
  {
    title: "Constitution Awareness Drives",
    description:
      "Public reading sessions, workshops and rural outreach explaining fundamental rights and duties.",
  },
  {
    title: "Peace and Harmony Camps",
    description:
      "Annual camps that bring together volunteers from diverse backgrounds for dialogue and training.",
  },
  {
    title: "Civic Action Network",
    description:
      "A rapid response network of volunteers to support communities affected by communal tensions or disasters.",
  },
];

const ZOOM_LINK =
  "https://us06web.zoom.us/j/81820486917?pwd=S0kng18r12agFPlRb6wjPwX0jot50u.1#success";

export default function Home() {
  return (
    <>
      <section className="bg-paper relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 -right-32 w-[480px] h-[480px] rounded-full opacity-40 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(238,111,26,0.18), transparent 70%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-40 -left-32 w-[520px] h-[520px] rounded-full opacity-40 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(18,138,54,0.16), transparent 70%)",
          }}
        />

        <div className="container-narrow relative grid lg:grid-cols-12 gap-12 items-center py-16 sm:py-20 lg:py-28">
          <div className="lg:col-span-7 fade-up">
            <span className="eyebrow">A People&apos;s Movement</span>
            <h1 className="text-[2.4rem] sm:text-5xl lg:text-[3.6rem] font-extrabold leading-[1.05] tracking-tight text-[color:var(--brand-blue)]">
              National Secular Sangh
              <span className="block text-[color:var(--foreground)] text-2xl sm:text-3xl lg:text-[1.85rem] font-semibold mt-4 leading-snug">
                Uplifting secular values, fraternity and constitutional spirit.
              </span>
            </h1>
            <p className="mt-6 text-base sm:text-lg text-[color:var(--muted)] max-w-2xl leading-relaxed">
              We are volunteers from every walk of Indian life working to
              strengthen secular values in society. Inspired by Nehru, Gandhi,
              Ambedkar and other nation builders, we motivate youth to uphold
              fraternity and constitutional responsibility.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <VolunteerSignup
                triggerLabel="Become a Volunteer"
                triggerClassName="btn-primary"
              />
              <a href="#about" className="btn-secondary">
                Read Our Vision
              </a>
            </div>

            <LiveStats />
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-square max-w-[420px] mx-auto flex items-center justify-center">
              <div
                aria-hidden="true"
                className="absolute inset-6 rounded-full opacity-70 blur-3xl"
                style={{
                  background:
                    "radial-gradient(circle at 30% 30%, rgba(238,111,26,0.30), transparent 60%), radial-gradient(circle at 70% 70%, rgba(18,138,54,0.26), transparent 60%), radial-gradient(circle at 50% 50%, rgba(10,61,98,0.30), transparent 70%)",
                }}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-full border border-[color:var(--brand-blue)]/10"
              />
              <div
                aria-hidden="true"
                className="absolute inset-6 rounded-full border border-[color:var(--brand-blue)]/15"
              />
              <Image
                src="/branding/nss-logo.png"
                alt="National Secular Sangh — official logo"
                width={520}
                height={520}
                priority
                className="relative w-[88%] h-auto drop-shadow-[0_24px_44px_rgba(10,61,98,0.32)]"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="section bg-white">
        <div className="container-narrow grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <span className="eyebrow">About the Sangh</span>
            <div className="h-divider" />
            <h2 className="section-title">
              A volunteer movement to keep India inclusive.
            </h2>
            <p className="mt-6 text-[color:var(--muted)] leading-relaxed">
              We believe Nation means People. For National Secular Sangh,
              <em> Rastravaad </em> is not the worship of symbols — it is the
              worship of human beings. Our nationalism is{" "}
              <strong>Manavavaad</strong> (humanism) and{" "}
              <strong>Lokvaad</strong> (the people&apos;s voice).
            </p>
          </div>
          <div>
            <p className="text-[color:var(--foreground)] text-lg leading-relaxed">
              National Secular Sangh is a non-partisan citizens&apos; movement that
              brings together students, workers, professionals and elders to
              defend India&apos;s secular character. We work through education,
              dialogue and community service in towns and villages across the
              country.
            </p>
            <p className="mt-4 text-[color:var(--muted)] leading-relaxed">
              Our volunteers commit themselves to the values enshrined in the
              Preamble of the Indian Constitution — Justice, Liberty, Equality
              and Fraternity — and especially to nurturing fraternity among the
              youth as the foundation of a peaceful society.
            </p>
          </div>
        </div>
      </section>

      <section
        id="philosophy"
        className="section bg-white border-t border-[color:var(--border)]"
      >
        <div className="container-narrow">
          <div className="max-w-3xl">
            <span className="eyebrow">Our Philosophy</span>
            <div className="h-divider" />
            <h2 className="section-title">Janavad. Manavavad. Lokvaad.</h2>
            <p className="lead mt-4">
              Three living principles guide our idea of a nation. Together they
              affirm a simple truth: a country is its people, and serving the
              people is the highest form of nationalism.
            </p>
          </div>

          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {philosophy.map((item, index) => {
              const accent =
                index === 0
                  ? "var(--brand-saffron)"
                  : index === 1
                  ? "var(--brand-blue)"
                  : "var(--brand-green)";
              return (
                <article
                  key={item.term}
                  className="card relative flex flex-col overflow-hidden"
                  style={{ borderTop: `4px solid ${accent}` }}
                >
                  <div
                    aria-hidden="true"
                    className="absolute -right-10 -top-10 w-32 h-32 rounded-full opacity-[0.07]"
                    style={{ background: accent }}
                  />
                  <span
                    className="relative text-[11px] font-mono"
                    style={{ color: accent }}
                  >
                    0{index + 1}
                  </span>
                  <h3 className="relative mt-2 text-2xl font-extrabold text-[color:var(--brand-blue)]">
                    {item.term}
                  </h3>
                  <p
                    className="relative text-[11px] font-bold uppercase tracking-[0.18em] mt-1"
                    style={{ color: accent }}
                  >
                    {item.translation}
                  </p>
                  <p className="relative mt-4 text-[color:var(--foreground)] leading-relaxed">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>

          <div
            className="mt-12 rounded-2xl p-8 sm:p-10 text-white relative overflow-hidden"
            style={{
              background:
                "linear-gradient(135deg, var(--brand-blue) 0%, var(--brand-blue-dark) 100%)",
            }}
          >
            <div
              aria-hidden="true"
              className="absolute -right-24 -top-24 w-72 h-72 rounded-full opacity-20 blur-2xl"
              style={{ background: "var(--brand-saffron)" }}
            />
            <div
              aria-hidden="true"
              className="absolute -left-20 -bottom-20 w-72 h-72 rounded-full opacity-15 blur-2xl"
              style={{ background: "var(--brand-green)" }}
            />
            <p className="relative text-xs uppercase tracking-[0.3em] text-blue-200 font-bold">
              Our Conviction
            </p>
            <p className="relative mt-4 text-2xl sm:text-3xl lg:text-4xl font-extrabold leading-snug">
              Rastravaad = Manavavaad = Lokvaad.
            </p>
            <p className="relative mt-3 text-blue-100 max-w-3xl leading-relaxed">
              Because Nation means People. To love the nation is to love its
              people, defend their dignity and amplify their voice. This is the
              nationalism we practise — humane, democratic and inclusive.
            </p>
          </div>
        </div>
      </section>

      <section id="values" className="section bg-[color:var(--brand-blue-soft)]">
        <div className="container-narrow">
          <div className="max-w-2xl">
            <span className="eyebrow">Our Core Values</span>
            <div className="h-divider" />
            <h2 className="section-title">
              Principles that guide every volunteer.
            </h2>
            <p className="lead mt-4">
              Each NSS volunteer pledges to live and act by four foundational
              values rooted in the Indian Constitution.
            </p>
          </div>

          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((value, index) => (
              <article key={value.title} className="card">
                <span className="text-sm font-mono text-[color:var(--brand-saffron)]">
                  0{index + 1}
                </span>
                <h3 className="mt-3 text-xl font-bold text-[color:var(--brand-blue)]">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm text-[color:var(--muted)] leading-relaxed">
                  {value.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="leaders" className="section bg-white">
        <div className="container-narrow">
          <div className="max-w-2xl">
            <span className="eyebrow">Inspiration</span>
            <div className="h-divider" />
            <h2 className="section-title">
              We walk in the footsteps of nation builders.
            </h2>
            <p className="lead mt-4">
              Their lives remain a living curriculum for any volunteer working
              for fraternity and justice in modern India.
            </p>
          </div>

          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {leaders.map((leader) => (
              <article
                key={leader.name}
                className="card flex flex-col"
                style={{ borderTop: `4px solid ${leader.accent}` }}
              >
                <h3 className="text-xl font-extrabold text-[color:var(--brand-blue)]">
                  {leader.name}
                </h3>
                <p className="text-sm text-[color:var(--muted)] mt-1">
                  {leader.role}
                </p>
                <blockquote className="mt-5 text-[color:var(--foreground)] italic leading-relaxed">
                  &ldquo;{leader.quote}&rdquo;
                </blockquote>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="programs" className="section bg-[color:var(--brand-blue)] text-white">
        <div className="container-narrow">
          <div className="max-w-2xl">
            <span className="eyebrow" style={{ color: "#ffb072" }}>
              Programmes
            </span>
            <div
              className="h-divider"
              style={{ background: "var(--brand-saffron)" }}
            />
            <h2 className="text-3xl md:text-4xl font-extrabold leading-tight">
              Work that turns values into action.
            </h2>
            <p className="mt-4 text-blue-100 text-lg max-w-2xl">
              NSS organises year-round programmes across India to involve youth
              and citizens in building a fraternal society.
            </p>
          </div>

          <div className="mt-12 grid sm:grid-cols-2 gap-5">
            {programs.map((program) => (
              <article
                key={program.title}
                className="rounded-xl p-6 bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
              >
                <h3 className="text-xl font-bold">{program.title}</h3>
                <p className="mt-2 text-blue-100 leading-relaxed">
                  {program.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="news" className="section bg-white">
        <div className="container-narrow">
          <div className="max-w-2xl">
            <span className="eyebrow">Live Event</span>
            <div className="h-divider" />
            <h2 className="section-title">Today: National Inauguration.</h2>
            <p className="lead mt-4">
              Join the official inauguration of National Secular Sangh online.
              Citizens, volunteers and well-wishers from across the country are
              welcome.
            </p>
          </div>

          <div
            className="mt-10 rounded-2xl overflow-hidden border border-[color:var(--brand-blue)]/10 shadow-[0_30px_60px_-28px_rgba(10,61,98,0.45)] relative"
            style={{
              background:
                "linear-gradient(135deg, #0a3d62 0%, #082f4d 50%, #062a45 100%)",
            }}
          >
            <div
              aria-hidden="true"
              className="absolute -top-32 -right-24 w-[420px] h-[420px] rounded-full opacity-30 blur-3xl"
              style={{ background: "rgba(238,111,26,0.45)" }}
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-40 -left-24 w-[420px] h-[420px] rounded-full opacity-25 blur-3xl"
              style={{ background: "rgba(18,138,54,0.4)" }}
            />

            <div className="relative grid md:grid-cols-5">
              <div className="md:col-span-2 p-8 sm:p-10 text-white border-b md:border-b-0 md:border-r border-white/10">
                <span className="inline-flex items-center gap-2 rounded-full bg-[color:var(--brand-saffron)]/15 text-[color:var(--brand-saffron)] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em]">
                  <span className="w-2 h-2 rounded-full bg-[color:var(--brand-saffron)] animate-pulse" />
                  Live Today
                </span>
                <p className="mt-5 text-[5.5rem] sm:text-[6rem] font-extrabold leading-none tracking-tight">
                  17
                </p>
                <p className="mt-1 text-xl font-semibold">May 2026</p>
                <p className="mt-1 text-sm text-blue-100">
                  Sunday • Online via Zoom
                </p>
                <div className="mt-6 h-[3px] w-14 rounded-full bg-[color:var(--brand-saffron)]" />
                <p className="mt-6 text-blue-100 text-sm leading-relaxed">
                  Be part of a historic moment as the National Secular Sangh is
                  officially inaugurated today.
                </p>
              </div>

              <div className="md:col-span-3 p-8 sm:p-10 text-white">
                <h3 className="text-2xl sm:text-3xl font-extrabold leading-snug">
                  National Secular Sangh — Inauguration Programme
                </h3>
                <p className="mt-3 text-blue-100 leading-relaxed">
                  Speeches by founding members, the volunteer charter
                  presentation and an open address to youth on Janavad,
                  Manavavad and Lokvaad.
                </p>

                <div className="mt-6 rounded-xl bg-white/10 border border-white/15 p-4 sm:p-5 backdrop-blur-sm">
                  <p className="text-[11px] uppercase tracking-[0.22em] text-blue-100 font-bold">
                    Zoom meeting link
                  </p>
                  <a
                    href={ZOOM_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 block break-all text-sm text-white underline decoration-[color:var(--brand-saffron)] underline-offset-4 hover:text-[color:var(--brand-saffron)] transition-colors"
                  >
                    {ZOOM_LINK}
                  </a>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={ZOOM_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                  >
                    Join the Zoom Inauguration
                    <span aria-hidden="true">→</span>
                  </a>
                  <a href="#join" className="btn-ghost-light">
                    Become a Volunteer
                  </a>
                </div>
                <p className="mt-4 text-xs text-blue-200">
                  Please join 5 minutes before the start. The room opens at the
                  scheduled time on 17 May 2026.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="join" className="section bg-[color:var(--brand-blue-soft)]">
        <div className="container-narrow grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <span className="eyebrow">Get Involved</span>
            <div className="h-divider" />
            <h2 className="section-title">Become a National Secular Sangh volunteer.</h2>
            <p className="lead mt-4">
              Pledge a few hours every week to civic education, harmony work or
              youth mentoring in your district. Every volunteer adds strength to
              the movement.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <VolunteerSignup
                triggerLabel="Sign Up to Volunteer"
                triggerClassName="btn-primary"
              />
              <a
                href="#contact"
                className="btn-secondary"
                style={{ borderColor: "var(--brand-blue)" }}
              >
                Partner With Us
              </a>
            </div>
          </div>
          <div className="card">
            <h3 className="text-xl font-bold text-[color:var(--brand-blue)]">
              Why we need you
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[color:var(--foreground)]">
              <li className="flex gap-3">
                <span className="mt-1 inline-block w-2 h-2 rounded-full bg-[color:var(--brand-saffron)]" />
                <span>
                  Rising polarisation requires citizens to actively defend
                  pluralism and constitutional values.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="mt-1 inline-block w-2 h-2 rounded-full bg-[color:var(--brand-saffron)]" />
                <span>
                  Young Indians need spaces to learn fraternity through action,
                  not only ideas.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="mt-1 inline-block w-2 h-2 rounded-full bg-[color:var(--brand-saffron)]" />
                <span>
                  Every district benefits from a non-political circle of citizens
                  ready to respond when harmony is threatened.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section id="contact" className="section bg-white">
        <div className="container-narrow grid lg:grid-cols-2 gap-12">
          <div>
            <span className="eyebrow">Contact</span>
            <div className="h-divider" />
            <h2 className="section-title">We&apos;d love to hear from you.</h2>
            <p className="lead mt-4">
              Reach out for partnership enquiries, volunteer registration or
              media questions. We respond within two working days.
            </p>
            <dl className="mt-8 space-y-3 text-sm">
              <div className="flex gap-3">
                <dt className="font-semibold text-[color:var(--brand-blue)] w-24">
                  Email
                </dt>
                <dd className="text-[color:var(--muted)]">
                  info@nssind.org
                </dd>
              </div>
              <div className="flex gap-3">
                <dt className="font-semibold text-[color:var(--brand-blue)] w-24">
                  Office
                </dt>
                <dd className="text-[color:var(--muted)]">Bengaluru, India</dd>
              </div>
            </dl>
          </div>

          <ContactForm />
        </div>
      </section>
    </>
  );
}
