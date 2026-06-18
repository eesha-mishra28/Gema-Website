const schedule = [
  ["Week 1", "Introduction to AI"],
  ["Week 2", "Robotics Basics"],
  ["Week 3", "Building Smart Projects"],
  ["Week 4", "Final Project Presentation"],
];

export default function Schedule() {
  return (
    <section id="schedule" className="bg-slate-900 py-20 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-sky-300">
            Workshop schedule
          </p>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
            A simple four-week learning roadmap
          </h2>
        </div>
        <div className="mt-10 grid gap-4 lg:grid-cols-4">
          {schedule.map(([week, title], index) => (
            <div
              key={week}
              className="rounded-2xl bg-white/10 p-6 backdrop-blur"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-sky-400 text-sm font-bold text-slate-900">
                {index + 1}
              </div>
              <p className="mt-4 text-sm font-semibold uppercase tracking-wider text-sky-200">
                {week}
              </p>
              <h3 className="mt-2 text-xl font-semibold">{title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
