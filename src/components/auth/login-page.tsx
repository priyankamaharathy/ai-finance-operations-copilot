"use client";

import { useState, type FormEvent } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Eye,
  EyeOff,
  ShieldCheck,
} from "lucide-react";

export function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError("");
    setIsLoading(true);

    try {
      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if (result?.error) {
        setError("Invalid email or password. Please try again.");
        return;
      }

      router.replace("/dashboard");
      router.refresh();
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#f7f8fa] p-4 text-[#17191f] sm:p-6">
      <div className="mx-auto flex min-h-[calc(100vh-3rem)] max-w-7xl flex-col overflow-hidden rounded-3xl border border-[#e9ebef] bg-white shadow-sm lg:flex-row">
       <section className="relative flex flex-1 flex-col justify-between overflow-hidden bg-gradient-to-br from-[#172554] via-[#0f2671] to-[#465467] p-8 text-white sm:p-12 lg:p-14">
          <div className="relative z-10 flex items-center gap-3">
            <span className="text-lg font-semibold tracking-tight">
              Fin<span>Pilot</span>
            </span>
          </div>

          <div className="relative z-10 my-16 max-w-lg">
            <h1 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
              Know your numbers.
              <span className="block text-text">
                Own every decision.
              </span>
            </h1>

            <p className="mt-6 max-w-md text-base leading-7 text-muted">
          Bring all your finances into one workspace and let AI turn data into insights you can act on.
            </p>

            <div className="mt-12 grid grid-cols-2 gap-4">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-sm text-muted">Financial visibility</p>
                <p className="mt-2 text-md font-medium">One workspace</p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-sm text-muted">AI-powered insights</p>
                <p className="mt-2 text-md font-medium">Smarter decisions</p>
              </div>
            </div>
          </div>

          <div className="relative z-10 flex items-center gap-2 text-xs text-muted">
            <ShieldCheck className="h-4 w-4" />
            Secure access to your finance workspace
          </div>

          {/* Decorative background element */}
          <div className="pointer-events-none absolute -bottom-40 -right-40 h-96 w-96 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -bottom-28 -right-28 h-72 w-72 rounded-full border border-white/10" />
        </section>

        {/* Right panel */}
        <section className="flex flex-1 items-center justify-center px-6 py-14 sm:px-12 lg:px-16">
          <div className="w-full max-w-md">
            <div className="mb-10">
              <h2 className="mt-3 text-3xl font-semibold tracking-tight">
                Sign in to your account
              </h2>
              <p className="mt-3 text-sm leading-6 text-slate-500">
                Enter your credentials to access your finance workspace.
              </p>
            </div>
            <form onSubmit={handleSubmit} className="space-y-5">

              <div className="space-y-2">
                <label
                  htmlFor="email"
                  className="text-sm font-medium"
                >
                  Email address
                </label>

                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@company.com"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  required
                  className="h-12 w-full rounded-xl border border-[#e5e7eb] bg-white px-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-[#6366f1] focus:ring-4 focus:ring-indigo-500/10"
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="password"
                  className="text-sm font-medium"
                >
                  Password
                </label>

                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    required
                    className="h-12 w-full rounded-xl border border-[#e5e7eb] bg-white px-4 pr-12 text-sm outline-none transition placeholder:text-slate-400 focus:border-[#6366f1] focus:ring-4 focus:ring-indigo-500/10"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword((current) => !current)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-slate-700"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              {error && (
                <div
                  role="alert"
                  className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600"
                >
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={isLoading}
                className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#171b29] px-4 text-sm font-medium text-white transition hover:bg-[#292f43] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isLoading ? "Signing in..." : "Sign in"}
                {!isLoading && <ArrowRight className="h-4 w-4" />}
              </button>
            </form>

            <p className="mt-10 text-center text-xs text-slate-400">
              © 2026 FinanceFlow. All rights reserved.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
