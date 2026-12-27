
import { useState } from "react";
import { Link } from "react-router-dom";
import { Mail } from "lucide-react";

import AuthLayout from "../components/AuthLayout";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!email.trim()) return;

    // Demo only: no email is actually sent.
    setSubmitted(true);
  };

  return (
    <AuthLayout
      title="Forgot your password?"
      subtitle="Enter your email address to continue."
    >
      {submitted ? (
        <div className="rounded-xl bg-green-50 p-5 text-green-800">
          <h3 className="font-semibold">Request received</h3>
          <p className="mt-2 text-sm">
            This is a frontend demo. Password reset email delivery
            will be implemented with the backend later.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">

          <div className="relative">
            <Mail
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@company.com"
              className="w-full rounded-lg border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-indigo-600 py-3 font-semibold text-white hover:bg-indigo-700"
          >
            Continue
          </button>

        </form>
      )}

      <Link
        to="/login"
        className="mt-6 block text-center text-sm font-semibold text-indigo-600"
      >
        Back to login
      </Link>
    </AuthLayout>
  );
}
