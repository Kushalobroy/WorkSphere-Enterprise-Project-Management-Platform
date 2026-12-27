
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import AuthLayout from "../components/AuthLayout";
import AuthInput from "../components/AuthInput";
import useAuth from "../hooks/useAuth";

import {
  loginSchema,
  type LoginFormData,
} from "../utils/authValidation";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const email = watch("email");
  const password = watch("password");

  const onSubmit = async (data: LoginFormData) => {
    setServerError("");

    try {
      await login(data);
      navigate("/dashboard", { replace: true });
    } catch (error) {
      setServerError(
        error instanceof Error
          ? error.message
          : "Something went wrong"
      );
    }
  };

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Sign in to continue to your workspace."
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">

        <AuthInput
          label="Email address"
          name="email"
          type="email"
          placeholder="you@company.com"
          value={email}
          onChange={(value) =>
            setValue("email", value, { shouldValidate: true })
          }
          error={errors.email?.message}
        />

        <AuthInput
          label="Password"
          name="password"
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(value) =>
            setValue("password", value, { shouldValidate: true })
          }
          error={errors.password?.message}
        />

        <div className="flex justify-end">
          <Link
            to="/forgot-password"
            className="text-sm font-semibold text-indigo-600 hover:text-indigo-700"
          >
            Forgot password?
          </Link>
        </div>

        {serverError && (
          <div role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
            {serverError}
          </div>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-lg bg-indigo-600 py-3 font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? "Signing in..." : "Sign in"}
        </button>

      </form>

      <div className="my-6 rounded-lg bg-indigo-50 p-4 text-sm text-indigo-800">
        <p className="font-semibold">Demo credentials</p>
        <p className="mt-1">Email: admin@worksphere.com</p>
        <p>Password: Password123</p>
      </div>

      <p className="text-center text-sm text-slate-500">
        Don't have an account?{" "}
        <Link
          to="/register"
          className="font-semibold text-indigo-600"
        >
          Create account
        </Link>
      </p>
    </AuthLayout>
  );
}
