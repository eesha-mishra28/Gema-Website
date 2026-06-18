import { useState } from "react";

const initialForm = { name: "", email: "", phone: "" };

export default function RegistrationForm() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = "Full name is required.";
    if (!form.email.trim()) nextErrors.email = "Email address is required.";
    if (!/\S+@\S+\.\S+/.test(form.email))
      nextErrors.email = "Enter a valid email address.";
    if (!form.phone.trim()) nextErrors.phone = "Phone number is required.";
    if (!/^[0-9\s+-]{8,}$/.test(form.phone))
      nextErrors.phone = "Enter a valid phone number.";
    return nextErrors;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    setSuccess("");
    if (Object.keys(nextErrors).length) return;

    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1200));
    setLoading(false);
    setForm(initialForm);
    setSuccess(
      "Registration submitted successfully. We will contact you soon.",
    );
  };

  return (
    <section id="register" className="bg-slate-50 py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-white p-8 shadow-soft ring-1 ring-slate-100">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-600">
            Registration
          </p>
          <h2 className="mt-3 text-3xl font-bold text-slate-900">
            Enroll for the workshop
          </h2>
          <form className="mt-8 space-y-5" onSubmit={handleSubmit} noValidate>
            {["name", "email", "phone"].map((field) => (
              <div key={field}>
                <label
                  className="mb-2 block text-sm font-medium text-slate-700"
                  htmlFor={field}
                >
                  {field === "name"
                    ? "Full Name"
                    : field === "email"
                      ? "Email Address"
                      : "Phone Number"}
                </label>
                <input
                  id={field}
                  type={field === "email" ? "email" : "text"}
                  value={form[field]}
                  onChange={(event) =>
                    setForm({ ...form, [field]: event.target.value })
                  }
                  className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-100"
                />
                {errors[field] && (
                  <p className="mt-2 text-sm text-red-600">{errors[field]}</p>
                )}
              </div>
            ))}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-2xl bg-brand-600 px-6 py-3 font-semibold text-white transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {loading ? "Submitting..." : "Submit Registration"}
            </button>
            {success && (
              <p className="rounded-2xl bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">
                {success}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
