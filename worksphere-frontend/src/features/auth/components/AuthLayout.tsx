
import { Zap } from "lucide-react";
import { Link } from "react-router-dom";
import type { ReactNode } from "react";

interface AuthLayoutProps {
  children: ReactNode;
  title: string;
  subtitle: string;
}

export default function AuthLayout({
  children,
  title,
  subtitle,
}: AuthLayoutProps) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">

      {/* Left branding panel */}
      <section className="hidden flex-col justify-between bg-indigo-700 p-12 text-white lg:flex">

        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-white/15 p-3">
            <Zap size={25} />
          </div>
          <h1 className="text-2xl font-bold">WorkSphere</h1>
        </div>

        <div className="max-w-lg">
          <h2 className="text-5xl font-bold leading-tight">
            Work smarter.
            <br />
            Achieve more.
          </h2>

          <p className="mt-6 text-lg leading-8 text-indigo-100">
            Bring your projects, teams and workflows
            together in one powerful workspace.
          </p>
        </div>

        <p className="text-sm text-indigo-200">
          © 2026 WorkSphere. All rights reserved.
        </p>

      </section>

      {/* Right form panel */}
      <section className="flex items-center justify-center bg-slate-50 p-6">

        <div className="w-full max-w-md">

          <div className="mb-8 lg:hidden">
            <Link to="/login" className="flex items-center gap-2">
              <Zap className="text-indigo-600" />
              <span className="text-xl font-bold">WorkSphere</span>
            </Link>
          </div>

          <h2 className="text-3xl font-bold text-slate-900">
            {title}
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            {subtitle}
          </p>

          <div className="mt-8">
            {children}
          </div>

        </div>
      </section>

    </div>
  );
}
