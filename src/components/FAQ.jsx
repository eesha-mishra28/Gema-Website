import { useState } from "react";

const faqs = [
  {
    question: "Do students need prior coding experience?",
    answer:
      "No. The workshop starts with simple concepts and guides beginners step by step.",
  },
  {
    question: "Will workshop recordings be provided?",
    answer:
      "Yes. Recordings will be shared so students can revise at their own pace.",
  },
  {
    question: "What software or hardware is required?",
    answer:
      "A laptop or desktop with internet access is enough to begin. Any extra tools will be explained before class.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-brand-600">
          FAQ
        </p>
        <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
          Quick answers
        </h2>
      </div>
      <div className="mt-8 space-y-4">
        {faqs.map((item, index) => {
          const open = openIndex === index;
          return (
            <button
              key={item.question}
              onClick={() => setOpenIndex(open ? -1 : index)}
              className="w-full rounded-2xl bg-white p-5 text-left shadow-sm ring-1 ring-slate-100"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="font-semibold text-slate-900">
                  {item.question}
                </span>
                <span className="text-xl text-brand-600">
                  {open ? "−" : "+"}
                </span>
              </div>
              {open && <p className="mt-3 text-slate-600">{item.answer}</p>}
            </button>
          );
        })}
      </div>
    </section>
  );
}
