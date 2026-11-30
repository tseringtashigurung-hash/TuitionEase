"use client";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { clearToken, fetchMe, getToken, logout, type User } from "@/lib/api";

const nav = ["Overview", "My classes", "Tutors", "Progress", "Settings"];

export default function Dashboard() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    if (!getToken()) return router.replace("/login");
    fetchMe()
      .then(setUser)
      .catch(() => {
        clearToken();
        router.replace("/login");
      });
  }, [router]);

  const onLogout = async () => {
    await logout().catch(() => {});
    router.push("/login");
  };

  if (!user) return <div className="grid min-h-screen place-items-center text-sm text-gray-500">Loading your dashboard...</div>;

  const initials = user.fullName.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();
  const joined = new Date(user.dateJoined).toLocaleDateString(undefined, { dateStyle: "long" });

  return (
    <div className="flex min-h-screen bg-brand-soft">
      {/* Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col bg-white p-5 shadow-sm md:flex">
        <Link href="/"><Image src="/logo.png" alt="TuitionEase" width={110} height={62} className="mb-8 h-12 w-auto" /></Link>
        <nav className="space-y-1">
          {nav.map((item, i) => (
            <a key={item} href="#" className={`block rounded-xl px-4 py-3 text-sm font-medium transition ${i === 0 ? "bg-brand text-white" : "text-gray-600 hover:bg-brand/10 hover:text-brand"}`}>{item}</a>
          ))}
        </nav>
        <button onClick={onLogout} className="mt-auto rounded-xl border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-600 transition hover:border-red-300 hover:text-red-500">Log out</button>
      </aside>

      <main className="flex-1 p-5 sm:p-8">
        <header className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold sm:text-3xl">Welcome, {user.fullName.split(" ")[0]}</h1>
            <p className="mt-1 text-sm text-gray-500">Here is what is happening with your {user.role === "tutor" ? "teaching" : "learning"}.</p>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={onLogout} className="text-sm font-semibold text-gray-500 hover:text-red-500 md:hidden">Log out</button>
            <span className="grid h-11 w-11 place-items-center rounded-full bg-brand font-bold text-white">{initials}</span>
          </div>
        </header>

        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {/* Banner */}
          <section className="relative overflow-hidden rounded-3xl bg-brand p-8 text-white lg:col-span-2">
            <h2 className="max-w-xs text-2xl font-bold">{user.role === "tutor" ? "Set up your first class" : "Book your first class"}</h2>
            <p className="mt-2 max-w-xs text-sm text-white/85">{user.role === "tutor" ? "Add your subjects and open some time slots so students can find you." : "Pick a subject and a tutor, then choose a time that suits you."}</p>
            <button className="mt-6 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-brand transition hover:-translate-y-0.5 hover:shadow-lg">{user.role === "tutor" ? "Add a class" : "Find a tutor"}</button>
            <Image src="/student.png" alt="" width={260} height={213} className="pointer-events-none absolute -bottom-4 right-2 hidden h-auto w-56 sm:block" />
          </section>

          {/* Profile (from Django) */}
          <section className="rounded-3xl bg-white p-6">
            <h2 className="font-semibold">Your account</h2>
            <dl className="mt-4 space-y-3 text-sm">
              {[["Name", user.fullName], ["Email", user.email || "-"], ["Role", user.role], ["Joined", joined]].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 border-b border-gray-100 pb-3 last:border-0">
                  <dt className="text-gray-500">{k}</dt>
                  <dd className="font-medium capitalize">{v}</dd>
                </div>
              ))}
            </dl>
            {user.isStaff && (
              <a href={`${process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000"}/admin/`} className="mt-5 block rounded-xl bg-brand/10 py-3 text-center text-sm font-semibold text-brand transition hover:bg-brand hover:text-white">Open admin panel</a>
            )}
          </section>

          {/* Empty states */}
          {[["Upcoming classes", "No classes booked yet."], ["Recent activity", "Nothing here yet. Your lessons and notes will show up here."]].map(([t, m]) => (
            <section key={t} className="rounded-3xl bg-white p-6 lg:col-span-1 first:lg:col-span-2">
              <h2 className="font-semibold">{t}</h2>
              <p className="mt-6 rounded-2xl border border-dashed border-gray-200 py-10 text-center text-sm text-gray-500">{m}</p>
            </section>
          ))}
        </div>
      </main>
    </div>
  );
}
