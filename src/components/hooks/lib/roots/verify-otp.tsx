import { useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { supabase } from "../supabase";
import { ArrowLeft, ShieldCheck } from "lucide-react";

export const Route = createFileRoute("/verify-otp")({
  validateSearch: (search: Record<string, unknown>) => ({
    email: typeof search.email === "string" ? search.email : "",
  }),
  component: VerifyOTPPage,
});

function VerifyOTPPage() {
  const { email } = Route.useSearch();
  const navigate = useNavigate();

  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  async function verifyOTP(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMessage("");

    if (!email) {
      setError("Email address is missing. Please start again.");
      return;
    }

    if (!/^\d{8}$/.test(otp)) {
      setError("Please enter the 8-digit verification code.");
      return;
    }

    setLoading(true);

    try {
      const { data, error } = await supabase.auth.verifyOtp({
  email,
  token: otp,
  type: "email",
});

if (error) throw error;

const { data: profile, error: profileError } = await supabase
  .from("profiles")
  .select("is_blocked")
  .eq("id", data.user.id)
  .single();

if (profileError || !profile) {
  await supabase.auth.signOut();
  throw new Error("Unable to verify your account. Please contact support.");
}

if (profile.is_blocked) {
  await supabase.auth.signOut();
  throw new Error("Your account has been blocked. Please contact support.");
}

await navigate({ to: "/" });
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "OTP verification failed."
      );
    } finally {
      setLoading(false);
    }
  }

  async function resendOTP() {
    setError("");
    setMessage("");

    if (!email) {
      setError("Email address is missing. Please start again.");
      return;
    }

    setLoading(true);

    try {
      const { error } = await supabase.auth.signInWithOtp({
        email,
        options: { shouldCreateUser: false },
      });

      if (error) throw error;

      setMessage("A new verification code has been requested.");
      setOtp("");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to resend OTP."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 py-12">
      <div className="w-full max-w-md">
        <Link to="/" className="mb-8 flex items-center justify-center gap-2">
          <span className="grid size-10 place-items-center rounded-xl bg-primary text-primary-foreground text-xl font-bold">
            ₹
          </span>
          <span className="text-2xl font-bold">
            Rupee<span className="text-brand-green">Wise</span>
          </span>
        </Link>

        <div className="rounded-2xl border border-border bg-card p-7 shadow-sm sm:p-9">
          <div className="mb-7 text-center">
            <div className="mx-auto mb-4 grid size-12 place-items-center rounded-full bg-primary/10 text-primary">
              <ShieldCheck size={25} />
            </div>

            <h1 className="text-2xl font-bold">Verify your email</h1>

            <p className="mt-2 text-sm text-muted-foreground">
              Enter the 8-digit code sent to
            </p>

            <p className="mt-1 break-all text-sm font-semibold">{email}</p>
          </div>

          <form onSubmit={verifyOTP} className="space-y-5">
            <div>
              <label className="mb-2 block text-sm font-medium">
                Verification code
              </label>

              <input
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={8}
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                placeholder="00000000"
                required
                className="h-14 w-full rounded-lg border border-input bg-background text-center text-2xl font-bold tracking-[0.5em] outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            {error && (
              <p className="rounded-lg bg-destructive/10 p-3 text-sm text-destructive">
                {error}
              </p>
            )}

            {message && (
              <p className="rounded-lg bg-primary/10 p-3 text-sm text-primary">
                {message}
              </p>
            )}

            <button
              type="submit"
              disabled={loading || otp.length !== 8}
              className="h-11 w-full rounded-lg bg-primary font-semibold text-primary-foreground hover:opacity-90 disabled:opacity-60"
            >
              {loading ? "Verifying..." : "Verify and continue"}
            </button>
          </form>

          <div className="mt-5 text-center">
            <button
              type="button"
              onClick={resendOTP}
              disabled={loading || !email}
              className="text-sm font-medium text-brand-green hover:underline disabled:opacity-50"
            >
              Resend verification code
            </button>
          </div>

          <div className="mt-6 border-t border-border pt-5 text-center">
            <Link
              to="/login"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft size={15} />
              Back to login
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}