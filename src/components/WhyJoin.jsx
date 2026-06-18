const features = [
  "Expert Mentors",
  "Live Interactive Sessions",
  "Hands-on Projects",
  "Certificate of Completion",
  "Small Batch Learning",
  "Doubt Support",
];

export default function WhyJoin() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => (
          <div
            key={feature}
            className="rounded-2xl bg-white p-6 shadow-soft ring-1 ring-slate-100"
          >
            <div className="h-12 w-12 rounded-2xl bg-brand-100" />
            <h3 className="mt-4 text-xl font-semibold text-slate-900">
              {feature}
            </h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Designed to keep learners engaged, supported, and excited to
              continue.
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
