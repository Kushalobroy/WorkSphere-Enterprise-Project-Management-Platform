
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import AuthLayout from "../components/AuthLayout";
import AuthInput from "../components/AuthInput";
import useAuth from "../hooks/useAuth";

import {
  registerSchema,
  type RegisterFormData,
} from "../utils/authValidation";

export default function Register() {
  const navigate = useNavigate();
  const { register: createAccount } = useAuth();

  const [serverError, setServerError] = useState("");

  const {
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const name = watch("name");
  const email = watch("email");
  const password = watch("password");
  const confirmPassword = watch("confirmPassword");

  const onSubmit = async (data: RegisterFormData) => {
    setServerError("");

    try {
      await createAccount(data);
      navigate("/dashboard", { replace: true });
    } catch {
      setServerError("Unable to create your account.");
    }
  };

  return (
    <AuthLayout
      title="Create an account"
      subtitle="Start managing your projects with WorkSphere."
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

        <AuthInput
          label="Full name"
          name="name"
          placeholder="Your name"
          value={name}
          onChange={(value) =>
            setValue("name", value, { shouldValidate: true })
          }
          error={errors.name?.message}
        />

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
          placeholder="Minimum 8 characters"
          value={password}
          onChange={(value) =>
            setValue("password", value, { shouldValidate: true })
          }
          error={errors.password?.message}
        />

        <AuthInput
          label="Confirm password"
          name="confirmPassword"
          type="password"
          placeholder="Repeat your password"
          value={confirmPassword}
          onChange={(value) =>
            setValue("confirmPassword", value, { shouldValidate: true })
          }
          error={errors.confirmPassword?.message}
        />

        {serverError && (
          <p role="alert" className="text-sm text-red-600">
            {serverError}
          </p>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-lg bg-indigo-600 py-3 font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
        >
          {isSubmitting ? "Creating account..." : "Create account"}
        </button>

      </form>

      <p className="mt-6 text-center text-sm text-slate-500">
        Already have an account?{" "}
        <Link to="/login" className="font-semibold text-indigo-600">
          Sign in
        </Link>
      </p>
    </AuthLayout>
  );
}
