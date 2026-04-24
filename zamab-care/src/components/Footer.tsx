import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import Logo from "../assets/logo.png";
import {
  HEAD_OFFICE_LINES,
  // KEY_CONTACTS,
  LONGFIELD_LOCATION,
  MAIN_PHONE_DISPLAY,
  MAIN_PHONE_TEL,
  REFERRALS_EMAIL,
} from "../site/contact";

const quickLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Longfield House", to: "/longfield-house" },
  { label: "Care approach", to: "/care-approach" },
  { label: "Referrals", to: "/referrals" },
  { label: "Careers", to: "/careers" },
  { label: "News", to: "/news" },
  { label: "Get in touch", to: "/contact" },
];

const services = [
  "Emergency respite",
  "Long-stay respite",
  "Weekend respite",
  "Respite support plans",
  "Educational continuity",
  "Trauma-informed care",
];

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-purple-950 via-[#0f0521] to-indigo-950 text-white relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 60"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M0 30C360 60 720 0 1440 30V0H0V30Z" fill="#faf5ff" />
        </svg>
      </div>

      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-purple-800/10 -translate-x-1/2 translate-y-1/2 pointer-events-none blur-2xl" />
      <div className="absolute top-1/2 right-0 w-64 h-64 rounded-full bg-cyan-800/10 translate-x-1/2 pointer-events-none blur-2xl" />

      <div className="relative pt-20 pb-0">
        <div className="max-w-7xl mx-auto px-6 mb-16">
          <div className="bg-gradient-to-r from-purple-700/40 to-violet-800/30 border border-purple-500/20 rounded-3xl p-10 flex flex-col lg:flex-row items-center justify-between gap-6 backdrop-blur-sm">
            <div>
              <h3 className="font-display text-2xl lg:text-3xl font-bold text-white mb-2">
                Ready to Make a Referral?
              </h3>
              <p className="text-purple-200/80 text-sm lg:text-base">
                Our dedicated team is here to support you through the process.
              </p>
            </div>
            <Link
              to="/contact"
              className="flex-shrink-0 flex items-center gap-2 bg-white text-purple-800 font-bold px-8 py-4 rounded-2xl hover:bg-purple-50 transition-colors shadow-xl text-sm"
            >
              Contact Us Today
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          <div className="col-span-2 lg:col-span-1">
            <NavLink to="/" className="flex items-center gap-3 group">
              <img
                src={Logo}
                alt="Zamab Care Logo"
                className="w-18 h-14 object-cover"
              />
            </NavLink>
            <p className="text-white/50 text-sm leading-relaxed mb-5">
              Longfield House, {LONGFIELD_LOCATION}, is a respite home for
              children aged 6–18 with intellectual disability—we offer
              emergency, long-stay, and weekend respite with compassion and
              consistency.
            </p>
            <div className="flex gap-2">
              {["X", "f", "in", "▶"].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="w-9 h-9 rounded-lg bg-white/8 hover:bg-purple-600 border border-white/10 flex items-center justify-center text-xs text-white/60 hover:text-white transition-all duration-200"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h5 className="font-semibold text-white mb-5 text-sm uppercase tracking-widest">
              Quick Links
            </h5>
            <ul className="space-y-2.5">
              {quickLinks.map(({ label, to }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="text-white/50 hover:text-purple-300 text-sm transition-colors flex items-center gap-1.5 group"
                  >
                    <span className="w-0 group-hover:w-3 overflow-hidden transition-all duration-200 text-purple-400">
                      →
                    </span>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className="font-semibold text-white mb-5 text-sm uppercase tracking-widest">
              Longfield House
            </h5>
            <ul className="space-y-2.5">
              {services.map((s) => (
                <li key={s}>
                  <Link
                    to="/longfield-house"
                    className="text-white/50 hover:text-cyan-300 text-sm transition-colors flex items-center gap-1.5 group"
                  >
                    <span className="w-0 group-hover:w-3 overflow-hidden transition-all duration-200 text-cyan-400">
                      →
                    </span>
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className="font-semibold text-white mb-5 text-sm uppercase tracking-widest">
              Contact
            </h5>
            <div className="space-y-4 text-white/50 text-sm">
              <div className="flex gap-3">
                <MapPin className="w-4 h-4 text-purple-400 flex-shrink-0 mt-0.5" />
                <span>
                  <span className="block font-medium text-white/60">
                    Head office
                  </span>
                  {HEAD_OFFICE_LINES.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </span>
              </div>
              <div className="flex gap-3">
                <Mail className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                <a
                  href={`mailto:${REFERRALS_EMAIL}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {REFERRALS_EMAIL}
                </a>
              </div>
              <div className="space-y-4 border-t border-white/10 pt-4">
                <a
                  href={`tel:${MAIN_PHONE_TEL}`}
                  className="flex items-center gap-2 font-medium text-white/90 hover:text-white transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-cyan-400" />
                  {MAIN_PHONE_DISPLAY}
                </a>
                {/* {KEY_CONTACTS.map((c) => (
                  <div key={c.id}>
                    <div className="text-white/70 text-xs font-semibold uppercase tracking-wider">
                      {c.role}
                    </div>
                    <div className="text-white/80 font-medium">{c.name}</div>
                    {c.email ? (
                      <a
                        href={`mailto:${c.email}`}
                        className="mt-0.5 block break-all hover:text-purple-200 transition-colors"
                      >
                        {c.email}
                      </a>
                    ) : null}
                  </div>
                ))} */}
              </div>
            </div>

            <div className="mt-6">
              <p className="text-xs text-white/40 mb-3 uppercase tracking-wider font-semibold">
                Stay Updated
              </p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 bg-white/8 border border-white/10 rounded-xl px-3 py-2 text-xs text-white placeholder-white/30 focus:outline-none focus:border-purple-500 min-w-0"
                />
                <button
                  type="button"
                  className="px-3 py-2 bg-purple-600 hover:bg-purple-500 rounded-xl text-xs text-white transition-colors font-medium"
                >
                  Join
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-white/35 text-xs">
          <div>
            Copyright © 2026{" "}
            <Link
              to="/"
              className="text-purple-400 hover:text-purple-300 transition-colors"
            >
              Zamab Care
            </Link>
            . All Rights Reserved.
          </div>
          <div className="flex gap-4 flex-wrap justify-center">
            <a href="#" className="hover:text-white/60 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white/60 transition-colors">
              Terms of Service
            </a>
            <span>
              Designed with care by{" "}
              <a
                href="https://vechualtech.com"
                className="text-cyan-500/70 hover:text-cyan-400 transition-colors"
              >
                Vechual Tech
              </a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
