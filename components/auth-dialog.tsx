"use client";

import { FormEvent, useState } from "react";
import { ArrowRight, Check, Eye, EyeOff, X } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

type AccountType = "vendor" | "shopper";

export function AuthDialog({
  type,
  onClose
}: {
  type: AccountType;
  onClose: () => void;
}) {
  const [status, setStatus] = useState<"form" | "sent">("form");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const next = type === "vendor" ? "/vendor" : "/account";

  async function signUp(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);
    const form = new FormData(event.currentTarget);
    const supabase = createClient();
    const { error: signupError } = await supabase.auth.signUp({
      email: String(form.get("email")),
      password: String(form.get("password")),
      options: {
        emailRedirectTo: `${window.location.origin}/auth/callback?next=${next}&role=${type}`,
        data: {
          full_name: String(form.get("fullName")),
          business_name: String(form.get("businessName") || ""),
          role: type
        }
      }
    });
    setLoading(false);
    if (signupError) {
      setError(signupError.message);
      return;
    }
    setStatus("sent");
  }

  async function signInWithGoogle() {
    setError("");
    setLoading(true);
    const supabase = createClient();
    const { error: oauthError } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/auth/callback?next=${next}&role=${type}`
      }
    });
    if (oauthError) {
      setLoading(false);
      setError(oauthError.message);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-[#2a0e47]/55 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Create account"
    >
      <div className="relative w-full max-w-md rounded-3xl bg-[#fdfaff] p-7 shadow-2xl sm:p-9">
        <button
          onClick={onClose}
          className="absolute right-5 top-5 grid size-9 place-items-center rounded-full bg-[#f2e8f8]"
          aria-label="Close"
        >
          <X size={18} />
        </button>
        {status === "sent" ? (
          <div className="py-9 text-center">
            <span className="mx-auto grid size-14 place-items-center rounded-full bg-[#f3e6fb] text-[#7c1fa2]">
              <Check size={28} />
            </span>
            <h2 className="mt-5 text-2xl font-extrabold">Check your email.</h2>
            <p className="mt-3 leading-7 text-[#6f6079]">
              We&apos;ve sent a confirmation link.{" "}
              {type === "vendor"
                ? "Click it to verify your email and continue your vendor onboarding."
                : "Click it to verify your account and start shopping."}
            </p>
            <button
              onClick={onClose}
              className="mt-7 rounded-full bg-[#6d28d9] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#5b21b6]"
            >
              Done
            </button>
          </div>
        ) : (
          <>
            <p className="text-xs font-bold uppercase tracking-[.15em] text-[#7c1fa2]">
              {type === "vendor" ? "Vendor membership" : "Shopper account"}
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-[-.05em]">
              {type === "vendor"
                ? "Bring your shop to ODORAMALL."
                : "Welcome to ODORAMALL."}
            </h2>
            <p className="mt-3 text-sm leading-6 text-[#6f6079]">
              {type === "vendor"
                ? "Begin your vendor application in less than two minutes."
                : "Create a free account to shop and save your favourites."}
            </p>
            <button
              type="button"
              disabled={loading}
              onClick={signInWithGoogle}
              className="mt-7 flex w-full items-center justify-center gap-3 rounded-xl border border-[#ded0ea] bg-white py-3.5 text-sm font-bold disabled:opacity-60"
            >
              <span className="grid size-5 place-items-center rounded-full bg-[#4285f4] text-[11px] font-black text-white">
                G
              </span>
              Continue with Google
            </button>
            <div className="my-6 flex items-center gap-3 text-xs text-[#9186a0]">
              <span className="h-px flex-1 bg-[#e6dcef]" />
              or continue with email
              <span className="h-px flex-1 bg-[#e6dcef]" />
            </div>
            <form onSubmit={signUp} className="grid gap-3">
              <input
                required
                name="fullName"
                aria-label="Full name"
                placeholder="Full name"
                className="rounded-xl border border-[#ded0ea] bg-white px-4 py-3.5 text-sm outline-none focus:border-[#7c1fa2]"
              />
              <input
                required
                name="email"
                type="email"
                aria-label="Email address"
                placeholder="Email address"
                className="rounded-xl border border-[#ded0ea] bg-white px-4 py-3.5 text-sm outline-none focus:border-[#7c1fa2]"
              />
              {type === "vendor" && (
                <input
                  required
                  name="businessName"
                  aria-label="Business name"
                  placeholder="Business name"
                  className="rounded-xl border border-[#ded0ea] bg-white px-4 py-3.5 text-sm outline-none focus:border-[#7c1fa2]"
                />
              )}
              <div className="relative">
                <input
                  required
                  name="password"
                  minLength={8}
                  type={showPassword ? "text" : "password"}
                  aria-label="Password"
                  placeholder="Password (8+ characters)"
                  className="w-full rounded-xl border border-[#ded0ea] bg-white px-4 py-3.5 pr-12 text-sm outline-none focus:border-[#7c1fa2]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 grid w-12 place-items-center text-[#6f6079] hover:text-[#7c1fa2]"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {error && <p className="text-sm text-red-700">{error}</p>}
              <button
                disabled={loading}
                type="submit"
                className="mt-2 rounded-xl bg-[#6d28d9] py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#5b21b6] disabled:opacity-60"
              >
                {loading ? (
                  "Please wait…"
                ) : (
                  <>
                    Continue with email{" "}
                    <ArrowRight className="ml-1 inline" size={16} />
                  </>
                )}
              </button>
            </form>
            <p className="mt-5 text-center text-xs leading-5 text-[#9186a0]">
              By continuing, you agree to ODORAMALL&apos;s terms and privacy
              policy.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
