import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { AmbientBackground } from "@/components/AmbientBackground";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "sonner";

export const Route = createFileRoute("/auth")({
  head: () => ({ meta: [{ title: "Sign in — Aethera" }] }),
  component: AuthPage,
});

function AuthPage() {
  const { user, signIn, signUp, loading } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!loading && user) navigate({ to: "/dashboard" });
  }, [user, loading, navigate]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      if (mode === "signin") {
        const { error } = await signIn(email, password);
        if (error) toast.error(error);
        else navigate({ to: "/dashboard" });
      } else {
        if (password.length < 6) {
          toast.error("Password must be at least 6 characters.");
          return;
        }
        const { error } = await signUp(email, password, displayName || email.split("@")[0]);
        if (error) toast.error(error);
        else toast.success("Check your inbox to confirm your email, then sign in.");
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <AmbientBackground />
      <SiteHeader />
      <main className="relative mx-auto max-w-md px-6 pb-24 pt-12 md:px-10">
        <div className="glass rounded-3xl p-8 shadow-elevated md:p-10">
          <div className="text-xs uppercase tracking-[0.25em] text-accent">
            {mode === "signin" ? "Welcome back" : "Begin your account"}
          </div>
          <h1 className="mt-3 font-display text-3xl font-light text-foreground">
            {mode === "signin" ? "Sign in to Aethera" : "Create your space"}
          </h1>
          <form onSubmit={submit} className="mt-8 space-y-4">
            {mode === "signup" && (
              <input
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder="Display name"
                className="w-full rounded-2xl border border-border bg-background/40 px-4 py-3 text-sm text-foreground outline-none transition focus:border-primary/50"
              />
            )}
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              className="w-full rounded-2xl border border-border bg-background/40 px-4 py-3 text-sm text-foreground outline-none transition focus:border-primary/50"
            />
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password (min 6 chars)"
              className="w-full rounded-2xl border border-border bg-background/40 px-4 py-3 text-sm text-foreground outline-none transition focus:border-primary/50"
            />
            <button
              type="submit"
              disabled={busy}
              className="w-full rounded-full bg-gradient-aurora py-3 text-sm font-medium text-primary-foreground glow-nebula transition hover:scale-[1.01] disabled:opacity-60"
            >
              {busy ? "…" : mode === "signin" ? "Sign in" : "Create account"}
            </button>
          </form>
          <button
            type="button"
            onClick={() => setMode(mode === "signin" ? "signup" : "signin")}
            className="mt-6 w-full text-center text-xs text-muted-foreground transition hover:text-foreground"
          >
            {mode === "signin"
              ? "No account yet? Create one →"
              : "Have an account? Sign in →"}
          </button>
          <Link
            to="/"
            className="mt-2 block text-center text-xs text-muted-foreground/70 hover:text-foreground"
          >
            ← Back home
          </Link>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
