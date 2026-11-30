import Image from "next/image";
import Link from "next/link";

const features = [
  { title: "Find the right tutor", text: "Browse tutors by subject, level and availability, then pick the one who fits how you learn.", icon: "M21 21l-4.3-4.3M17 10a7 7 0 11-14 0 7 7 0 0114 0z" },
  { title: "Book classes in seconds", text: "See open slots, reserve a class and get a reminder before it starts.", icon: "M8 7V3m8 4V3M4 11h16M5 5h14a1 1 0 011 1v14a1 1 0 01-1 1H5a1 1 0 01-1-1V6a1 1 0 011-1z" },
  { title: "Track your progress", text: "Keep notes, homework and results together so you always know what to work on next.", icon: "M3 17l6-6 4 4 8-8M21 7v6h-6" },
];

const steps = [
  { title: "Create your account", text: "Sign up as a student or a tutor. It's free." },
  { title: "Choose a subject and tutor", text: "Compare profiles and pick a time that suits you." },
  { title: "Learn and review", text: "Attend your class, then check your progress afterwards." },
];

export default function Home() {
  return (
    <div className="bg-white">
      {/* Navbar */}
      <header className="sticky top-0 z-20 border-b border-gray-100 bg-white/85 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
          <Link href="/"><Image src="/logo.png" alt="TuitionEase" width={110} height={62} className="h-12 w-auto" /></Link>
          <div className="hidden gap-8 text-sm font-medium text-gray-600 md:flex">
            <a href="#features" className="transition hover:text-brand">Features</a>
            <a href="#how" className="transition hover:text-brand">How it works</a>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login" className="rounded-xl px-4 py-2 text-sm font-semibold text-brand-ink transition hover:bg-brand-soft">Log in</Link>
            <Link href="/signup" className="rounded-xl bg-brand px-4 py-2 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-brand-dark hover:shadow-lg hover:shadow-brand/30">Sign up</Link>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-purple-300/40 blur-3xl" />
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 lg:grid-cols-2 lg:py-24">
          <div>
            <h1 className="text-4xl font-bold leading-tight sm:text-5xl">Tuition, made easy.</h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-gray-600">
              TuitionEase connects students with tutors, schedules every class and keeps your progress in one place.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/signup" className="rounded-xl bg-brand px-7 py-4 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-brand-dark hover:shadow-xl hover:shadow-brand/30">Create free account</Link>
              <Link href="/login" className="rounded-xl border border-gray-300 px-7 py-4 text-sm font-semibold transition hover:-translate-y-0.5 hover:border-brand hover:text-brand">Log in</Link>
            </div>
          </div>
          <div className="relative rounded-[3rem] bg-brand p-8">
            <Image src="/student.png" alt="Student studying at a desk" width={560} height={458} priority className="animate-float h-auto w-full drop-shadow-2xl" />
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="bg-brand-soft py-20">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="max-w-xl text-3xl font-bold">Everything a class needs, nothing it doesn&apos;t</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {features.map((f) => (
              <article key={f.title} className="group rounded-3xl bg-white p-7 transition hover:-translate-y-1.5 hover:shadow-xl hover:shadow-brand/15">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand/10 text-brand transition group-hover:bg-brand group-hover:text-white">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={f.icon} /></svg>
                </span>
                <h3 className="mt-5 text-lg font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{f.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-2">
          <Image src="/logo.png" alt="" width={420} height={235} className="mx-auto h-auto w-full max-w-sm" />
          <div>
            <h2 className="text-3xl font-bold">Start in three steps</h2>
            <ol className="mt-8 space-y-6">
              {steps.map((s, i) => (
                <li key={s.title} className="flex gap-4">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand font-bold text-white">{i + 1}</span>
                  <div>
                    <h3 className="font-semibold">{s.title}</h3>
                    <p className="text-sm text-gray-600">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 pb-20">
        <div className="mx-auto max-w-6xl rounded-[2.5rem] bg-brand px-8 py-14 text-center text-white">
          <h2 className="text-3xl font-bold">Ready for your first class?</h2>
          <p className="mx-auto mt-3 max-w-md text-white/85">Create an account and book a tutor today.</p>
          <Link href="/signup" className="mt-8 inline-block rounded-xl bg-white px-8 py-4 text-sm font-semibold text-brand transition hover:-translate-y-0.5 hover:shadow-xl">Create free account</Link>
        </div>
      </section>

      <footer className="border-t border-gray-100 py-8 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} TuitionEase. All rights reserved.
      </footer>
    </div>
  );
}
