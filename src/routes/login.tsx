import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Loader2, Lock } from "lucide-react";

import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/login")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Admin Login — ShubVer Labs CRM" },
      { name: "description", content: "Secure sign in for the ShubVer Labs internal CRM dashboard." },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: "Admin Login — ShubVer Labs CRM" },
      { property: "og:description", content: "Secure sign in for the ShubVer Labs internal CRM dashboard." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) navigate({ to: "/admin", replace: true });
    });
  }, [navigate]);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    setLoading(false);
    if (signInError) {
      setError("Couldn’t sign in. Check your details and try again.");
      return;
    }
    navigate({ to: "/admin", replace: true });
  };

  return (
    <main className="relative flex min-h-dvh items-center justify-center bg-background px-6 text-foreground">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/3 h-[420px] w-[560px] -translate-x-1/2 rounded-full bg-primary/[0.07] blur-[150px]"
      />
      <div className="relative w-full max-w-md">
        <div className="mx-auto flex w-fit items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-md bg-primary font-[family-name:var(--font-display)] text-lg leading-none text-primary-foreground">
            S
          </span>
          <span className="text-[15px] font-medium tracking-tight">
            ShubVer <span className="text-muted-foreground">Labs</span>
          </span>
        </div>

        <form
          onSubmit={onSubmit}
          className="glass-card mt-10 rounded-3xl p-8 md:p-10 animate-[rise-in_0.7s_cubic-bezier(0.2,0.7,0.2,1)_both]"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-[11px] uppercase tracking-[0.2em] text-primary">
            <Lock size={12} strokeWidth={1.8} aria-hidden /> Internal
          </span>
          <h1 className="mt-5 font-[family-name:var(--font-display)] text-4xl leading-tight tracking-tight">
            Admin <span className="italic text-primary">sign in.</span>
          </h1>
          <p className="mt-3 text-sm text-foreground/55">
            Access the ShubVer Labs lead pipeline.
          </p>

          <div className="mt-8 space-y-4">
            <div>
              <label htmlFor="admin-email" className="mb-2 block text-xs uppercase tracking-[0.16em] text-foreground/50">
                Email
              </label>
              <input
                id="admin-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm transition-colors duration-300 focus:border-primary/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
              />
            </div>
            <div>
              <label htmlFor="admin-password" className="mb-2 block text-xs uppercase tracking-[0.16em] text-foreground/50">
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm transition-colors duration-300 focus:border-primary/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
              />
            </div>
          </div>

          <p aria-live="polite" className="mt-4 min-h-5 text-sm text-primary/90">
            {error}
          </p>

          <button
            type="submit"
            disabled={loading}
            aria-busy={loading}
            className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-7 py-3 text-sm font-medium text-primary-foreground transition-all duration-300 ease-[cubic-bezier(0.2,0.7,0.2,1)] hover:-translate-y-0.5 hover:shadow-[0_16px_40px_-14px_var(--color-primary)] disabled:pointer-events-none disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
          >
            {loading && <Loader2 size={15} className="animate-spin" aria-hidden />}
            {loading ? "Signing in…" : "Sign in"}
          </button>
        </form>
      </div>
    </main>
  );
}
