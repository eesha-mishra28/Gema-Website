const testimonials = [
  {
    name: "Parent of Aarav",
    text: "The workshop was well structured and easy for my child to follow. He stayed excited every week.",
    rating: 5,
  },
  {
    name: "Student, 11 years",
    text: "I liked building projects and sharing my ideas. It felt fun and simple to understand.",
    rating: 5,
  },
  {
    name: "Parent of Siya",
    text: "The mentors were supportive and the sessions felt interactive from start to finish.",
    rating: 4,
  },
];

export default function Testimonials() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-600">
            Testimonials
          </p>
          <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
            What parents and students say
          </h2>
        </div>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {testimonials.map((item) => (
            <article
              key={item.name}
              className="rounded-2xl bg-slate-50 p-6 shadow-sm ring-1 ring-slate-100"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-slate-900">{item.name}</h3>
                <span className="text-sm font-bold text-amber-500">
                  {"★".repeat(item.rating)}
                </span>
              </div>
              <p className="mt-4 text-slate-600">{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
