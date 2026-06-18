const highlights = [
  ["Age Group", "8–14 Years"],
  ["Duration", "4 Weeks"],
  ["Mode", "Online"],
  ["Fee", "₹2,999"],
  ["Start Date", "15 July 2026"],
];

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-br from-brand-50 via-white to-sky-100"
    >
      <div className="absolute inset-0 opacity-40">
        <div className="absolute left-10 top-10 h-48 w-48 rounded-full bg-brand-200 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-64 w-64 rounded-full bg-sky-200 blur-3xl" />
      </div>
      <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-28">
        <div className="flex flex-col justify-center">
          <span className="mb-4 inline-flex w-fit rounded-full bg-white px-4 py-2 text-sm font-semibold text-brand-700 shadow-sm">
            Summer learning for future innovators
          </span>
          <h1 className="text-4xl font-black tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            AI & Robotics Summer Workshop
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600">
            A fun, guided, and hands-on online workshop where kids explore AI,
            robotics, and smart problem solving through simple projects.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#register"
              className="rounded-full bg-brand-600 px-6 py-3 text-center font-semibold text-white shadow-soft transition hover:bg-brand-700"
            >
              Enroll Now
            </a>
            <a
              href="#overview"
              className="rounded-full border border-brand-200 bg-white px-6 py-3 text-center font-semibold text-brand-700 transition hover:bg-brand-50"
            >
              Learn More
            </a>
          </div>
        </div>
        <div className="grid items-center">
          <div className="rounded-3xl bg-white p-6 shadow-soft ring-1 ring-slate-100">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              {highlights.map(([label, value]) => (
                <div key={label} className="rounded-2xl bg-slate-50 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    {label}
                  </p>
                  <p className="mt-2 text-base font-bold text-slate-900">
                    {value}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-2xl bg-gradient-to-br from-brand-600 to-sky-500 p-6 text-white">
              <p className="text-sm font-semibold uppercase tracking-wide opacity-80">
                Creative learning
              </p>
              <p className="mt-2 text-2xl font-bold">
                Build, code, and present with confidence.
              </p>
              <p className="mt-3 text-sm leading-6 opacity-90">
                Designed for young learners who want a friendly start in modern
                technology.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
