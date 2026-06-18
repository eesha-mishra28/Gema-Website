export default function WorkshopInfo() {
  return (
    <section
      id="overview"
      className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-600">
            Workshop overview
          </p>
          <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
            A clear, hands-on path into AI and Robotics
          </h2>
          <p className="mt-4 text-lg leading-8 text-slate-600">
            Children learn by doing. They explore simple AI ideas, build
            beginner robotics projects, and see how technology can solve real
            problems in a playful and structured way.
          </p>
          <p className="mt-4 text-slate-600">
            The workshop builds future-ready skills like logic, creativity,
            teamwork, and confident communication.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            "Understand how smart systems work",
            "Learn by building, not just watching",
            "Connect ideas to real-life examples",
            "Grow confidence through guided practice",
          ].map((item) => (
            <div
              key={item}
              className="rounded-2xl bg-white p-5 shadow-soft ring-1 ring-slate-100"
            >
              <div className="mb-3 h-10 w-10 rounded-xl bg-brand-100" />
              <p className="font-semibold text-slate-900">{item}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
