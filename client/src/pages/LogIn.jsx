import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ShieldCheck,
  Eye,
  EyeOff,
  HeartHandshake,
  UserCog,
} from "lucide-react";

import { loginUser } from "../api/authApi";
import { useAuth } from "../context/AuthContext";

const dashboardByRole = {
  admin: "/dashboard/admin",
  patient: "/dashboard/patient",
  donor: "/dashboard/donor",
  volunteer: "/dashboard/volunteer",
};

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    email: "",
    password: "",
    remember: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const data = await loginUser({
        email: form.email,
        password: form.password,
      });

      login(data.user, data.token);

      const path = dashboardByRole[data.user.role] || "/";
      navigate(path, { replace: true });
    } catch (error) {
      alert(error.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#f7f9fb] px-4 pb-20 pt-32 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl grid-cols-1 overflow-hidden rounded-[2rem] bg-white shadow-2xl lg:grid-cols-2">
        <section className="hidden bg-gradient-to-br from-[#004e61] to-[#006780] p-12 text-white lg:block">
          <Link
            to="/"
            className="mb-16 inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-3 text-sm font-bold text-[#6ffbbe] transition hover:bg-white/20"
          >
            <ArrowLeft size={18} />
            <span>Back to Home</span>
          </Link>

          <div className="max-w-lg">
            <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10">
              <ShieldCheck size={34} />
            </div>

            <h1 className="mb-6 text-5xl font-extrabold leading-tight">
              Welcome to MediFund.lk
            </h1>

            <p className="text-lg leading-relaxed text-[#b7eaff]">
              Login securely. Your dashboard opens automatically based on your
              registered role.
            </p>

            <div className="mt-10 space-y-5">
              <div className="flex items-center gap-3">
                <ShieldCheck size={20} />
                <p className="font-semibold">Verified medical campaigns</p>
              </div>

              <div className="flex items-center gap-3">
                <HeartHandshake size={20} />
                <p className="font-semibold">Secure donation tracking</p>
              </div>

              <div className="flex items-center gap-3">
                <UserCog size={20} />
                <p className="font-semibold">Automatic role dashboard</p>
              </div>
            </div>
          </div>
        </section>

        <section className="p-6 sm:p-10 lg:p-14">
          <div className="mb-8 flex items-center justify-between lg:hidden">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-full bg-[#f2f4f6] px-4 py-2 text-sm font-bold text-[#004e61]"
            >
              <ArrowLeft size={16} />
              <span>Home</span>
            </Link>
          </div>

          <div className="mb-10">
            <h2 className="mb-3 text-3xl font-extrabold text-[#004e61]">
              Login
            </h2>

            <p className="text-[#3e4948]">
              Enter your registered email and password.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="mb-2 block text-sm font-bold text-[#3e4948]">
                Email Address
              </label>

              <input
                name="email"
                type="email"
                placeholder="name@example.com"
                value={form.email}
                onChange={handleChange}
                required
                className="w-full rounded-xl border-0 bg-[#f2f4f6] px-4 py-4 outline-none transition focus:ring-2 focus:ring-[#004e61]/20"
              />
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between">
                <label className="text-sm font-bold text-[#3e4948]">
                  Password
                </label>

                <button
                  type="button"
                  className="text-xs font-bold text-[#004e61] hover:underline"
                >
                  Forgot Password?
                </button>
              </div>

              <div className="relative">
                <input
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter password"
                  value={form.password}
                  onChange={handleChange}
                  required
                  className="w-full rounded-xl border-0 bg-[#f2f4f6] px-4 py-4 pr-16 outline-none transition focus:ring-2 focus:ring-[#004e61]/20"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#004e61]"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            <label className="flex items-center gap-3">
              <input
                name="remember"
                type="checkbox"
                checked={form.remember}
                onChange={handleChange}
                className="h-5 w-5 rounded border-[#bec9c8]"
              />

              <span className="text-sm font-medium text-[#3e4948]">
                Remember me
              </span>
            </label>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-[#004e61] py-4 font-bold text-white shadow-lg transition hover:bg-[#006780] disabled:opacity-70"
            >
              {loading ? "Logging in..." : "Login to Dashboard"}
            </button>
          </form>

          <div className="mt-8 border-t border-[#bec9c8]/30 pt-8 text-center">
            <p className="text-sm text-[#3e4948]">
              Don&apos;t have an account?{" "}
              <Link
                to="/register"
                className="font-bold text-[#004e61] hover:underline"
              >
                Create Account
              </Link>
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
