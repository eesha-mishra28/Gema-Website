const outcomes = [
  "Understand AI fundamentals.",
  "Build beginner robotics projects.",
  "Learn logical thinking and problem solving.",
  "Explore automation concepts.",
  "Develop creativity through hands-on activities.",
  "Gain confidence presenting projects.",
];

export default function LearningOutcomes() {
  return (
    <section id="outcomes" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-600">
            Learning outcomes
          </p>
          <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
            What children will take away
          </h2>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {outcomes.map((item, index) => (
            <div
              key={item}
              className="rounded-2xl border border-slate-100 bg-slate-50 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-soft"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-600 text-white font-bold">
                {index + 1}
              </div>
              <p className="mt-4 text-base font-semibold leading-7 text-slate-800">
                {item}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
