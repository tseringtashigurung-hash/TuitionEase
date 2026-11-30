"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import AuthShell from "@/components/AuthShell";
import PasswordInput from "@/components/PasswordInput";
import SocialButtons from "@/components/SocialButtons";
import { ApiError, login } from "@/lib/api";
import { loginSchema, type LoginValues } from "@/lib/validation";

const input =
  "w-full rounded-xl border border-gray-200 bg-brand-soft px-4 py-4 text-sm outline-none transition placeholder:text-gray-400 hover:border-brand/50 focus:border-brand focus:bg-white focus:ring-4 focus:ring-brand/15";

export default function LoginPage() {
  const router = useRouter();
  const [serverError, setServerError] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginValues>({ resolver: zodResolver(loginSchema), mode: "onTouched" });

  const onSubmit = async (data: LoginValues) => {
    setServerError("");
    try {
      await login(data.email, data.password);
      router.push("/dashboard");
    } catch (e) {
      setServerError(e instanceof ApiError ? e.message : "Something went wrong. Try again.");
    }
  };

  return (
    <AuthShell
      headline="Learn smarter with TuitionEase"
      sub="Find the right tutor, book classes and track every lesson from one simple place."
    >
      <h1 className="text-center text-3xl font-bold">Welcome back</h1>
      <p className="mt-2 text-center text-sm text-gray-500">Log in to your account</p>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-8 space-y-4">
        <div>
          <input type="email" placeholder="Email" autoComplete="email" aria-invalid={!!errors.email} className={input} {...register("email")} />
          {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>}
        </div>
        <div>
          <PasswordInput placeholder="Password" autoComplete="current-password" aria-invalid={!!errors.password} className={input} {...register("password")} />
          {errors.password && <p className="mt-1 text-xs text-red-500">{errors.password.message}</p>}
        </div>
        {serverError && <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">{serverError}</p>}
        <div className="text-right">
          <Link href="#" className="text-xs text-gray-500 transition hover:text-brand">Forgot password?</Link>
        </div>
        <button
          disabled={isSubmitting}
          className="w-full rounded-xl bg-brand py-4 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-brand-dark hover:shadow-lg hover:shadow-brand/30 active:translate-y-0 disabled:opacity-60"
        >
          {isSubmitting ? "Logging in..." : "Log in"}
        </button>
      </form>

      <SocialButtons />

      <p className="mt-8 text-center text-sm text-gray-500">
        New to TuitionEase?{" "}
        <Link href="/signup" className="font-semibold text-brand hover:underline">Create an account</Link>
      </p>
    </AuthShell>
  );
}
