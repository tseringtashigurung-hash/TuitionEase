"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import AuthShell from "@/components/AuthShell";
import PasswordInput from "@/components/PasswordInput";
import SocialButtons from "@/components/SocialButtons";
import { ApiError, signup } from "@/lib/api";
import { signupSchema, type SignupValues } from "@/lib/validation";

const input =
  "w-full rounded-xl border border-gray-200 bg-brand-soft px-4 py-3.5 text-sm outline-none transition placeholder:text-gray-400 hover:border-brand/50 focus:border-brand focus:bg-white focus:ring-4 focus:ring-brand/15";

export default function SignupPage() {
  const router = useRouter();
  const [serverError, setServerError] = useState("");
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<SignupValues>({ resolver: zodResolver(signupSchema), mode: "onTouched" });

  const onSubmit = async (data: SignupValues) => {
    setServerError("");
    try {
      await signup({ fullName: data.fullName, email: data.email, role: data.role, password: data.password });
      router.push("/dashboard");
    } catch (e) {
      if (e instanceof ApiError) {
        const known = ["fullName", "email", "role", "password"] as const;
        let matched = false;
        for (const f of known) if (e.fields[f]) { setError(f, { message: e.fields[f] }); matched = true; }
        if (!matched) setServerError(e.message);
      } else setServerError("Something went wrong. Try again.");
    }
  };

  const Err = ({ msg }: { msg?: string }) => (msg ? <p className="mt-1 text-xs text-red-500">{msg}</p> : null);

  return (
    <AuthShell
      headline="Start learning in minutes"
      sub="Create your free account to meet tutors, join classes and keep your progress in one place."
    >
      <h1 className="text-center text-3xl font-bold">Create your account</h1>
      <p className="mt-2 text-center text-sm text-gray-500">It only takes a minute</p>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6 space-y-3.5">
        <div>
          <input placeholder="Full name" autoComplete="name" className={input} {...register("fullName")} />
          <Err msg={errors.fullName?.message} />
        </div>
        <div>
          <input type="email" placeholder="Email" autoComplete="email" className={input} {...register("email")} />
          <Err msg={errors.email?.message} />
        </div>

        <fieldset>
          <legend className="sr-only">I am a</legend>
          <div className="grid grid-cols-2 gap-3">
            {(["student", "tutor"] as const).map((r) => (
              <label key={r} className="cursor-pointer">
                <input type="radio" value={r} className="peer sr-only" {...register("role")} />
                <span className="block rounded-xl border border-gray-200 bg-brand-soft py-3 text-center text-sm font-semibold capitalize text-gray-500 transition hover:border-brand/50 peer-checked:border-brand peer-checked:bg-brand peer-checked:text-white peer-focus-visible:ring-4 peer-focus-visible:ring-brand/20">
                  I&apos;m a {r}
                </span>
              </label>
            ))}
          </div>
          <Err msg={errors.role?.message} />
        </fieldset>

        <div>
          <PasswordInput placeholder="Password" autoComplete="new-password" className={input} {...register("password")} />
          <Err msg={errors.password?.message} />
        </div>
        <div>
          <PasswordInput placeholder="Confirm password" autoComplete="new-password" className={input} {...register("confirmPassword")} />
          <Err msg={errors.confirmPassword?.message} />
        </div>

        <div>
          <label className="flex cursor-pointer items-start gap-2 text-xs text-gray-500">
            <input type="checkbox" className="mt-0.5 h-4 w-4 accent-brand" {...register("terms")} />
            <span>I agree to the <Link href="#" className="text-brand hover:underline">Terms</Link> and <Link href="#" className="text-brand hover:underline">Privacy Policy</Link></span>
          </label>
          <Err msg={errors.terms?.message} />
        </div>

        {serverError && <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">{serverError}</p>}
        <button
          disabled={isSubmitting}
          className="w-full rounded-xl bg-brand py-4 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-brand-dark hover:shadow-lg hover:shadow-brand/30 active:translate-y-0 disabled:opacity-60"
        >
          {isSubmitting ? "Creating account..." : "Create account"}
        </button>
      </form>

      <SocialButtons />

      <p className="mt-6 text-center text-sm text-gray-500">
        Already have an account?{" "}
        <Link href="/login" className="font-semibold text-brand hover:underline">Log in</Link>
      </p>
    </AuthShell>
  );
}
