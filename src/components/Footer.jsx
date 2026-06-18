export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-3 lg:px-8">
        <div>
          <h3 className="text-lg font-bold text-slate-900">
            AI & Robotics Summer Workshop
          </h3>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            Online workshop for children aged 8–14 years.
          </p>
        </div>
        <div>
          <h4 className="font-semibold text-slate-900">Quick Links</h4>
          <div className="mt-3 space-y-2 text-sm text-slate-600">
            <a className="block hover:text-brand-600" href="#overview">
              Overview
            </a>
            <a className="block hover:text-brand-600" href="#outcomes">
              Outcomes
            </a>
            <a className="block hover:text-brand-600" href="#faq">
              FAQ
            </a>
            <a className="block hover:text-brand-600" href="#register">
              Enroll
            </a>
          </div>
        </div>
        <div>
          <h4 className="font-semibold text-slate-900">Contact</h4>
          <p className="mt-3 text-sm text-slate-600">
            Email: hello@kidtechworkshop.com
          </p>
          <p className="mt-2 text-sm text-slate-600">Phone: +91 98765 43210</p>
          <p className="mt-2 text-sm text-slate-600">
            Social: Instagram | Facebook | YouTube
          </p>
        </div>
      </div>
    </footer>
  );
}
