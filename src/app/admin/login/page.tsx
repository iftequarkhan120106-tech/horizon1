"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Lock, Mail, ArrowRight, AlertCircle, Loader2, ArrowLeft } from "lucide-react";

export default function AdminLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage(null);

    if (!email.trim() || !password) {
      setErrorMessage("Please enter both email and password.");
      setLoading(false);
      return;
    }

    try {
      const res = await fetch("/api/admin/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), password }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setErrorMessage(data.error || "Authentication failed. Please verify your credentials.");
      } else {
        router.push("/admin");
        router.refresh();
      }
    } catch (err) {
      console.error(err);
      setErrorMessage("A network error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[85vh] flex flex-col justify-center items-center px-6 py-12">
      <div className="w-full max-w-md space-y-8">
        {/* Header / Brand */}
        <div className="text-center space-y-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs text-[#615E59] hover:text-[#0E3B2E] transition-colors mb-2 group"
          >
            <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
            Back to Public Website
          </Link>
          <div className="flex items-center justify-center gap-2">
            <span className="font-serif text-3xl font-bold tracking-tight text-[#121312]">
              HORIZON DIGITAL
            </span>
            <span className="w-2 h-2 rounded-full bg-[#0E3B2E] inline-block" />
          </div>
          <p className="text-xs uppercase tracking-widest text-[#0E3B2E] font-semibold">
            Admin Management Portal
          </p>
        </div>

        {/* Login Box */}
        <div className="bg-[#FAF8F5] border border-[#E5E0D8] p-8 sm:p-10 shadow-xs rounded-xs space-y-6">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-[#121312]">
              Admin Sign In
            </h2>
            <p className="text-xs text-[#615E59] mt-1">
              Enter your credentials to access the enquiry dashboard.
            </p>
          </div>

          {errorMessage && (
            <div className="p-3.5 bg-red-50 border border-red-200 text-red-800 text-xs rounded flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 shrink-0 text-red-600 mt-0.5" />
              <span>{errorMessage}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            <div>
              <label
                htmlFor="admin-email"
                className="block text-xs uppercase tracking-wider font-semibold text-[#121312] mb-1.5"
              >
                Admin Email
              </label>
              <div className="relative">
                <input
                  type="email"
                  id="admin-email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@horizondigital.hq"
                  className="w-full pl-10 pr-4 py-3 bg-[#FCFAF6] border border-[#E5E0D8] text-[#121312] placeholder-[#8C877E] text-sm focus:bg-white focus:border-[#0E3B2E] focus:outline-none transition-colors"
                />
                <Mail className="w-4 h-4 text-[#8C877E] absolute left-3.5 top-3.5 pointer-events-none" />
              </div>
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs uppercase tracking-wider font-semibold text-[#121312] mb-1.5"
              >
                Password
              </label>
              <div className="relative">
                <input
                  type="password"
                  id="admin-password"
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full pl-10 pr-4 py-3 bg-[#FCFAF6] border border-[#E5E0D8] text-[#121312] placeholder-[#8C877E] text-sm focus:bg-white focus:border-[#0E3B2E] focus:outline-none transition-colors"
                />
                <Lock className="w-4 h-4 text-[#8C877E] absolute left-3.5 top-3.5 pointer-events-none" />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-editorial-primary w-full py-3.5 text-xs uppercase tracking-widest font-bold flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Authenticating...
                </>
              ) : (
                <>
                  Sign In to Dashboard
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        </div>

        {/* Footer Note */}
        <p className="text-center text-xs text-[#8C877E]">
          Protected Area • Authorized Personnel Only
        </p>
      </div>
    </div>
  );
}
