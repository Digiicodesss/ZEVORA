"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { useAuth } from "@/components/auth-provider";
import { cn } from "@/lib/utils";

type Mode = "signin" | "signup";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function AuthPage() {
  const router = useRouter();
  const { user, login, register, logout } = useAuth();

  const [mode, setMode] = useState<Mode>("signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (user) {
    return (
      <div className="mx-auto flex min-h-[75vh] max-w-md flex-col items-center justify-center px-5 pt-24 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full border border-gold bg-gold/10 font-brand text-xl text-gold-light">
          {user.name
            .split(" ")
            .map((p) => p[0])
            .join("")
            .slice(0, 2)
            .toUpperCase()}
        </div>
        <p className="mt-5 text-[10px] font-medium tracking-[0.26em] uppercase text-gold">
          {user.tier}
        </p>
        <h1 className="mt-2 font-brand text-3xl tracking-[0.08em] uppercase text-foreground">
          {user.name}
        </h1>
        <p className="mt-2 text-sm text-muted">{user.email}</p>

        <div className="mt-8 flex w-full flex-col gap-3">
          <Link
            href="/account"
            className="flex h-12 items-center justify-center bg-gold text-[11px] font-semibold tracking-[0.22em] uppercase text-background hover:bg-gold-light"
          >
            Go to Account
          </Link>
          <button
            type="button"
            onClick={logout}
            className="flex h-11 items-center justify-center border border-border-gold text-[11px] font-medium tracking-[0.2em] uppercase text-foreground hover:border-gold hover:text-gold-light"
          >
            Sign Out
          </button>
        </div>
      </div>
    );
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (mode === "signup" && name.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }
    if (!EMAIL_RE.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    if (mode === "signup" && password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);
    const result =
      mode === "signin"
        ? await login(email.trim(), password)
        : await register(name.trim(), email.trim(), password);
    setLoading(false);

    if (!result.ok) {
      setError(result.error ?? "Authentication failed.");
      return;
    }
    router.push("/account");
  };

  const inputClass =
    "mt-1.5 h-11 w-full border border-border bg-surface px-3.5 text-sm text-foreground placeholder:text-muted/60 focus:border-gold focus:outline-none";

  return (
    <div className="mx-auto max-w-md px-5 pb-24 pt-28 sm:pt-36">
      <div className="border border-border-gold bg-[#0c0d11] p-7 sm:p-9">
        <div className="text-center">
          <p className="text-[10px] font-medium tracking-[0.28em] uppercase text-gold">
            Private Client Access
          </p>
          <h1 className="mt-2 font-brand text-3xl font-normal tracking-[0.12em] uppercase text-foreground">
            {mode === "signin" ? "Sign In" : "Create Account"}
          </h1>
        </div>

        {/* Mode Switcher */}
        <div className="mt-7 grid grid-cols-2 border border-border">
          {(["signin", "signup"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => {
                setMode(tab);
                setError("");
              }}
              className={cn(
                "h-10 text-[10px] font-medium tracking-[0.2em] uppercase transition-colors",
                mode === tab
                  ? "bg-gold text-background"
                  : "text-muted hover:text-foreground"
              )}
            >
              {tab === "signin" ? "Sign In" : "Sign Up"}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
          {mode === "signup" && (
            <div>
              <label
                htmlFor="auth-name"
                className="text-[10px] font-medium tracking-[0.18em] uppercase text-muted"
              >
                Full Name
              </label>
              <input
                id="auth-name"
                type="text"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Alexander Vance"
                className={inputClass}
              />
            </div>
          )}

          <div>
            <label
              htmlFor="auth-email"
              className="text-[10px] font-medium tracking-[0.18em] uppercase text-muted"
            >
              Email Address
            </label>
            <input
              id="auth-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="client@zevora.luxury"
              className={inputClass}
            />
          </div>

          <div>
            <label
              htmlFor="auth-password"
              className="text-[10px] font-medium tracking-[0.18em] uppercase text-muted"
            >
              Password
            </label>
            <div className="relative">
              <input
                id="auth-password"
                type={showPassword ? "text" : "password"}
                autoComplete={
                  mode === "signin" ? "current-password" : "new-password"
                }
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimum 6 characters"
                className={cn(inputClass, "pr-11")}
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-1 bottom-1 flex h-9 w-9 items-center justify-center text-muted hover:text-gold-light"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" strokeWidth={1.5} />
                ) : (
                  <Eye className="h-4 w-4" strokeWidth={1.5} />
                )}
              </button>
            </div>
          </div>

          {mode === "signup" && (
            <div>
              <label
                htmlFor="auth-confirm"
                className="text-[10px] font-medium tracking-[0.18em] uppercase text-muted"
              >
                Confirm Password
              </label>
              <input
                id="auth-confirm"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter password"
                className={inputClass}
              />
            </div>
          )}

          {error && (
            <p
              role="alert"
              className="border-l-2 border-danger bg-danger/10 px-3 py-2 text-xs text-danger"
            >
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-2 flex h-12 w-full items-center justify-center gap-2 bg-gold text-[11px] font-semibold tracking-[0.22em] uppercase text-background transition-colors hover:bg-gold-light disabled:opacity-60"
          >
            {loading && <Loader2 className="h-4 w-4 animate-spin" />}
            <span>{mode === "signin" ? "Sign In" : "Create Account"}</span>
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-muted">
          Browsing, search, wishlist, and bag remain open to all guests.{" "}
          <Link href="/shop" className="text-gold-light hover:underline">
            Explore Collection
          </Link>
        </p>
      </div>
    </div>
  );
}
