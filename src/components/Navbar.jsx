const links = [
  { label: "Overview", href: "#overview" },
  { label: "Outcomes", href: "#outcomes" },
  { label: "Schedule", href: "#schedule" },
  { label: "FAQ", href: "#faq" },
  { label: "Enroll", href: "#register" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/60 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a href="#top" className="text-lg font-bold text-brand-700">
          KidTech Workshop
        </a>
        <div className="hidden gap-6 text-sm font-medium text-slate-600 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition hover:text-brand-600"
            >
              {link.label}
            </a>
          ))}
        </div>
        <a
          href="#register"
          className="rounded-full bg-brand-600 px-4 py-2 text-sm font-semibold text-white shadow-soft transition hover:bg-brand-700"
        >
          Enroll Now
        </a>
      </nav>
    </header>
  );
}
