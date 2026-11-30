import Image from "next/image";
import Link from "next/link";

type Props = { headline: string; sub: string; children: React.ReactNode };

export default function AuthShell({ headline, sub, children }: Props) {
  return (
    <main className="flex min-h-screen items-center justify-center p-4 sm:p-8">
      <div className="relative grid w-full max-w-6xl overflow-hidden rounded-3xl bg-white shadow-2xl shadow-black/10 lg:grid-cols-2">
        {/* soft glow like the reference */}
        <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-purple-300/40 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -left-16 h-64 w-64 rounded-full bg-blue-200/50 blur-3xl" />

        {/* Left panel */}
        <section className="relative m-4 hidden flex-col overflow-hidden rounded-[3rem] bg-brand p-10 text-white lg:flex">
          <h2 className="max-w-sm text-4xl font-bold leading-tight">{headline}</h2>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/85">{sub}</p>
          <div className="relative mt-auto flex justify-center pt-6">
            <div className="absolute bottom-0 h-56 w-56 rounded-full bg-white/20 blur-3xl" />
            <Image
              src="/student.png"
              alt="Student studying at a desk"
              width={420}
              height={344}
              priority
              className="animate-float relative h-auto w-[78%] drop-shadow-2xl"
            />
          </div>
        </section>

        {/* Right panel */}
        <section className="relative flex flex-col justify-center px-6 py-10 sm:px-14">
          <div className="mx-auto w-full max-w-md">
            <Link href="/" className="mx-auto mb-2 block w-fit transition hover:scale-105">
              <Image src="/logo.png" alt="TuitionEase" width={150} height={84} className="h-16 w-auto" />
            </Link>
            {children}
          </div>
        </section>
      </div>
    </main>
  );
}
