import { motion, useInView } from "framer-motion";
import { ArrowRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { useRef } from "react";
import { Link } from "react-router-dom";
import {
  HEAD_OFFICE_LINES,
  KEY_CONTACTS,
  MAIN_PHONE_DISPLAY,
  MAIN_PHONE_TEL,
} from "../site/contact";

export default function GetInTouchSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="get-in-touch"
      ref={ref}
      className="relative overflow-hidden bg-gradient-to-br from-purple-950 via-[#1a0a3e] to-indigo-950 py-28 text-white"
    >
      <div className="pointer-events-none absolute inset-0 opacity-20">
        <div className="absolute left-1/4 top-0 h-96 w-96 rounded-full bg-purple-500 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 h-80 w-80 rounded-full bg-cyan-500 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="mb-14 text-center"
        >
          <div className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-purple-200">
            <MessageCircle className="h-4 w-4" />
            Get in touch
          </div>
          <h2 className="font-display text-4xl font-bold lg:text-5xl">
            We&apos;re here when you need us
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-white/70">
            Referrals, general enquiries, or careers—reach out by email or speak
            directly with our operations and services leads.
          </p>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-3">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.05 }}
            className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm"
          >
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-purple-500/30">
              <Mail className="h-5 w-5 text-cyan-300" />
            </div>
            <h3 className="font-display text-lg font-bold">
              Referrals &amp; enquiries
            </h3>
            <a
              href={`mailto:info@zamabcare.com`}
              className="mt-3 block break-all text-sm font-medium text-cyan-300 hover:underline"
            >
              info@zamabcare.com
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.12 }}
            className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm"
          >
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-purple-500/30">
              <MapPin className="h-5 w-5 text-emerald-300" />
            </div>
            <h3 className="font-display text-lg font-bold">Head office</h3>
            <div className="mt-3 text-sm leading-relaxed text-white/75">
              {HEAD_OFFICE_LINES.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm"
          >
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-purple-500/30">
              <Phone className="h-5 w-5 text-purple-200" />
            </div>
            <h3 className="font-display text-lg font-bold">Phone &amp; key contacts</h3>
            <a
              href={`tel:${MAIN_PHONE_TEL}`}
              className="mt-3 block text-lg font-semibold text-cyan-300 hover:underline"
            >
              {MAIN_PHONE_DISPLAY}
            </a>
            <p className="mt-1 text-xs text-white/50">Main office line</p>
            <ul className="mt-5 space-y-4 border-t border-white/10 pt-5 text-sm">
              {KEY_CONTACTS.map((c) => (
                <li key={c.id}>
                  <div className="font-semibold text-white">{c.name}</div>
                  <div className="text-white/55 text-xs">{c.role}</div>
                  {c.email ? (
                    <a
                      href={`mailto:${c.email}`}
                      className="mt-1 block break-all text-cyan-300/90 hover:underline"
                    >
                      {c.email}
                    </a>
                  ) : null}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.28 }}
          className="mt-12 flex flex-wrap justify-center gap-4"
        >
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-bold text-purple-900 shadow-xl transition-colors hover:bg-purple-50"
          >
            Full contact details &amp; form
            <ArrowRight className="h-4 w-4" />
          </Link>
          <a
            href="#contact"
            className="rounded-full border-2 border-white/35 px-8 py-3.5 text-sm font-semibold text-white transition-all hover:border-white/55 hover:bg-white/10"
          >
            Jump to message form
          </a>
        </motion.div>
      </div>
    </section>
  );
}
