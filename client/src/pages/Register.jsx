import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../api/authApi";
import {
  ArrowLeft,
  User,
  Mail,
  Phone,
  Lock,
  ShieldCheck,
  HeartHandshake,
  QrCode,
  FileHeart,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";

const dashboardByRole = {
  patient: "/dashboard/patient",
  donor: "/dashboard/donor",
  volunteer: "/dashboard/volunteer",
};

export default function Register() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    role: "patient",
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    terms: false,
  });

  const roles = [
    {
      value: "patient",
      title: "Patient",
      icon: FileHeart,
      text: "Create and manage medical campaigns.",
    },
    {
      value: "donor",
      title: "Donor",
      icon: HeartHandshake,
      text: "Donate and track supported campaigns.",
    },
    {
      value: "volunteer",
      title: "Volunteer",
      icon: QrCode,
      text: "Help share campaigns and fundraising.",
    },
  ];

  const passwordStrength = useMemo(() => {
    let strength = 0;

    if (form.password.length > 6) strength += 20;
    if (/[A-Z]/.test(form.password)) strength += 20;
    if (/[0-9]/.test(form.password)) strength += 20;
    if (/[^A-Za-z0-9]/.test(form.password)) strength += 20;
    if (form.password.length > 10) strength += 20;

    return strength;
  }, [form.password]);

  const strengthLabel =
    passwordStrength === 0
      ? "Enter password"
      : passwordStrength <= 40
      ? "Weak"
      : passwordStrength <= 80
      ? "Moderate"
      : "Strong";

  const strengthColor =
    passwordStrength === 0
      ? "bg-transparent"
      : passwordStrength <= 40
      ? "bg-[#ba1a1a]"
      : passwordStrength <= 80
      ? "bg-[#663f00]"
      : "bg-[#006c49]";

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    if (!form.terms) {
      alert("Please accept the Terms and Privacy Policy");
      return;
    }

    setLoading(true);

    try {
      const payload = {
        fullName: form.fullName,
        email: form.email,
        phone: form.phone,
        password: form.password,
        role: form.role,
      };

      const data = await registerUser(payload);

      login(data.user, data.token);

      navigate(dashboardByRole[data.user.role], { replace: true });
    } catch (error) {
      alert(error.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#f7f9fb] px-4 pb-20 pt-32 text-[#191c1e] sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Link
          to="/"
          className="mb-8 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-[#004e61] shadow-sm transition hover:bg-[#f2f4f6]"
        >
          <ArrowLeft size={16} />
          Home
        </Link>

        <header className="mx-auto mb-12 max-w-4xl text-center">
          <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-[#004e61] md:text-5xl">
            Create Your MediFund Account
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#3e4948] md:text-lg">
            Join MediFund.lk to start verified medical campaigns, support
            patients, or help as a volunteer.
          </p>
        </header>

        <section className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-10 lg:grid-cols-12">
          <div className="order-2 space-y-8 lg:order-1 lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl bg-[#e0e3e5] shadow-2xl">
              <img
                className="h-[320px] w-full object-cover sm:h-[420px] lg:h-[560px]"
                src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=900"
                alt="Healthcare professional supporting patient"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#004e61]/80 via-[#004e61]/20 to-transparent" />

              <div className="absolute bottom-6 left-6 right-6 text-white sm:bottom-8 sm:left-8 sm:right-8">
                <p className="mb-2 text-xl font-bold">Verified & Trusted</p>

                <p className="text-sm leading-relaxed text-white/90">
                  Every campaign goes through medical review to improve
                  transparency and donor confidence.
                </p>
              </div>
            </div>

            <div className="rounded-3xl bg-white p-6 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#6cf8bb] text-[#002113]">
                  <ShieldCheck size={24} />
                </div>

                <div>
                  <h4 className="font-bold text-[#004e61]">Trust Factor</h4>
                  <p className="text-sm leading-relaxed text-[#3e4948]">
                    Our verification process helps ensure funds support genuine
                    medical campaigns.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="order-1 rounded-3xl bg-white p-6 shadow-xl sm:p-8 md:p-10 lg:order-2 lg:col-span-7">
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="space-y-4">
                <p className="text-sm font-bold uppercase tracking-widest text-[#3e4948]">
                  Select Your Purpose
                </p>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {roles.map((role) => {
                    const Icon = role.icon;

                    return (
                      <label
                        key={role.value}
                        className={`block cursor-pointer rounded-3xl border-2 p-5 transition hover:bg-[#f7f9fb] ${
                          form.role === role.value
                            ? "border-[#004e61] bg-[#f7f9fb] shadow-sm"
                            : "border-[#e0e3e5] bg-white"
                        }`}
                      >
                        <input
                          type="radio"
                          name="role"
                          value={role.value}
                          checked={form.role === role.value}
                          onChange={handleChange}
                          className="hidden"
                        />

                        <Icon className="mb-3 text-[#004e61]" size={28} />

                        <h3 className="mb-1 text-sm font-bold text-[#004e61]">
                          {role.title}
                        </h3>

                        <p className="text-xs leading-relaxed text-[#3e4948]">
                          {role.text}
                        </p>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <Field
                  icon={User}
                  label="Full Name"
                  name="fullName"
                  value={form.fullName}
                  onChange={handleChange}
                  placeholder="M.A. Asardeen"
                  required
                />

                <Field
                  icon={Mail}
                  label="Email Address"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="name@example.com"
                  required
                />
              </div>

              <Field
                icon={Phone}
                label="Phone Number"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="+94 7X XXX XXXX"
                required
              />

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div>
                  <Field
                    icon={Lock}
                    label="Password"
                    name="password"
                    type="password"
                    value={form.password}
                    onChange={handleChange}
                    placeholder="Enter password"
                    required
                  />

                  <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[#e0e3e5]">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${strengthColor}`}
                      style={{ width: `${passwordStrength}%` }}
                    />
                  </div>

                  <p className="mt-2 text-[10px] font-bold uppercase tracking-widest text-[#6e7979]">
                    {strengthLabel}
                  </p>
                </div>

                <Field
                  icon={ShieldCheck}
                  label="Confirm Password"
                  name="confirmPassword"
                  type="password"
                  value={form.confirmPassword}
                  onChange={handleChange}
                  placeholder="Confirm password"
                  required
                />
              </div>

              <label className="flex cursor-pointer items-start gap-3 rounded-2xl bg-[#f7f9fb] p-4">
                <input
                  name="terms"
                  type="checkbox"
                  checked={form.terms}
                  onChange={handleChange}
                  className="mt-1 h-5 w-5 rounded border-[#bec9c8]"
                />

                <span className="text-sm leading-relaxed text-[#3e4948]">
                  I agree to the{" "}
                  <span className="font-bold text-[#004e61]">
                    Terms of Service
                  </span>{" "}
                  and{" "}
                  <span className="font-bold text-[#004e61]">
                    Privacy Policy
                  </span>
                  , including the Medical Review verification process.
                </span>
              </label>

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-br from-[#004e61] to-[#006780] py-4 text-lg font-bold text-white shadow-xl shadow-[#004e61]/20 transition active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {loading ? "Creating Account..." : "Create Account"}
              </button>

              <p className="text-center font-medium text-[#3e4948]">
                Already have an account?{" "}
                <Link
                  to="/login"
                  className="font-bold text-[#006c49] hover:underline"
                >
                  Login
                </Link>
              </p>
            </form>
          </div>
        </section>
      </div>
    </main>
  );
}

function Field({
  icon: Icon,
  label,
  name,
  value,
  onChange,
  placeholder,
  type = "text",
  required = false,
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-bold text-[#3e4948]">
        {label}
      </label>

      <div className="relative">
        <Icon
          size={18}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6e7979]"
        />

        <input
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          required={required}
          placeholder={placeholder}
          className="w-full rounded-xl border-0 bg-[#f2f4f6] py-4 pl-12 pr-4 outline-none transition focus:ring-2 focus:ring-[#004e61]/20"
        />
      </div>
    </div>
  );
}