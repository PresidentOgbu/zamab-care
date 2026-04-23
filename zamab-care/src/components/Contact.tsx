import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from "lucide-react";
import {
  HEAD_OFFICE_LINES,
  REFERRALS_EMAIL,
  KEY_CONTACTS,
  MAIN_PHONE_DISPLAY,
  MAIN_PHONE_TEL,
} from "../site/contact";

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    type: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section id="contact" ref={ref} className="relative overflow-hidden bg-white py-28">
      <div className="pointer-events-none absolute left-0 top-0 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-50" />

      <div className="relative mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="mb-16 text-center"
        >
          <div className="section-tag mx-auto mb-5">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-purple-500" />
            Get in touch
          </div>
          <h2 className="mb-4 font-display text-4xl font-bold text-purple-950 lg:text-5xl">
            We&apos;re here to <span className="gradient-text">help</span>
          </h2>
          <p className="mx-auto max-w-xl text-lg text-gray-500">
            For referrals and general information, email{" "}
            <a
              href={`mailto:${REFERRALS_EMAIL}`}
              className="font-semibold text-purple-700 hover:underline"
            >
              {REFERRALS_EMAIL}
            </a>
            , or reach out to our operations and services leads below.
          </p>
        </motion.div>

        <div className="grid items-start gap-12 lg:grid-cols-5">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="space-y-5 lg:col-span-2"
          >
            <div className="flex gap-4 rounded-2xl p-4 transition-colors hover:bg-purple-50/50">
              <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-purple-50">
                <MapPin className="h-5 w-5 text-purple-500" />
              </div>
              <div>
                <div className="mb-0.5 text-xs font-semibold uppercase tracking-wider text-gray-400">
                  Head office
                </div>
                <div className="text-sm font-medium leading-relaxed text-gray-700">
                  {HEAD_OFFICE_LINES.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex gap-4 rounded-2xl p-4 transition-colors hover:bg-purple-50/50">
              <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-emerald-50">
                <Mail className="h-5 w-5 text-emerald-500" />
              </div>
              <div>
                <div className="mb-0.5 text-xs font-semibold uppercase tracking-wider text-gray-400">
                  Referrals
                </div>
                <a
                  href={`mailto:${REFERRALS_EMAIL}`}
                  className="text-sm font-medium text-purple-700 hover:underline"
                >
                  {REFERRALS_EMAIL}
                </a>
              </div>
            </div>

            <div className="flex gap-4 rounded-2xl p-4 transition-colors hover:bg-purple-50/50">
              <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-violet-50">
                <Clock className="h-5 w-5 text-violet-500" />
              </div>
              <div>
                <div className="mb-0.5 text-xs font-semibold uppercase tracking-wider text-gray-400">
                  Office hours
                </div>
                <div className="text-sm font-medium text-gray-700">
                  Mon – Fri: 09:00 – 21:00
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-purple-100 bg-white p-5 shadow-sm">
              <h3 className="mb-4 font-display text-sm font-bold uppercase tracking-wide text-purple-950">
                For more information
              </h3>
              <a
                href={`tel:${MAIN_PHONE_TEL}`}
                className="mb-5 flex items-center gap-2 text-sm font-semibold text-purple-950 hover:text-purple-700"
              >
                <Phone className="h-4 w-4 text-cyan-500" />
                {MAIN_PHONE_DISPLAY}
              </a>
              <ul className="space-y-5">
                {KEY_CONTACTS.map((c) => (
                  <li key={c.id} className="text-sm">
                    <div className="font-semibold text-purple-950">
                      {c.name}
                    </div>
                    <div className="text-gray-500">{c.role}</div>
                    {c.email ? (
                      <a
                        href={`mailto:${c.email}`}
                        className="mt-2 inline-flex items-center gap-2 break-all text-purple-700 hover:underline"
                      >
                        <Mail className="h-3.5 w-3.5 flex-shrink-0 text-emerald-500" />
                        {c.email}
                      </a>
                    ) : null}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-gradient-to-br from-purple-600 to-violet-800 p-6 text-white">
              <h3 className="mb-2 font-display text-lg font-bold">
                Ready to refer?
              </h3>
              <p className="text-sm leading-relaxed text-purple-200">
                Start with{" "}
                <a
                  href={`mailto:${REFERRALS_EMAIL}`}
                  className="font-semibold text-white underline-offset-2 hover:underline"
                >
                  {REFERRALS_EMAIL}
                </a>{" "}
                or call one of the contacts above.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-3"
          >
            {sent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex h-full flex-col items-center justify-center py-20 text-center"
              >
                <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100">
                  <CheckCircle className="h-10 w-10 text-emerald-500" />
                </div>
                <h3 className="mb-2 font-display text-2xl font-bold text-purple-950">
                  Message sent
                </h3>
                <p className="mb-6 text-gray-500">
                  Thank you for reaching out. Our team will respond as soon as
                  possible.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="btn-outline-custom text-sm"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="rounded-3xl border border-purple-100 bg-white p-8 shadow-xl shadow-purple-100/30 lg:p-10"
              >
                <h3 className="mb-7 font-display text-2xl font-bold text-purple-950">
                  Send us a message
                </h3>

                <div className="mb-5 grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-gray-500">
                      Your name
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, name: e.target.value }))
                      }
                      placeholder="Full name"
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm transition-all focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-100"
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-gray-500">
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, email: e.target.value }))
                      }
                      placeholder="your@email.com"
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm transition-all focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-100"
                    />
                  </div>
                </div>

                <div className="mb-5 grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-gray-500">
                      Phone
                    </label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, phone: e.target.value }))
                      }
                      placeholder="085 …"
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm transition-all focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-100"
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-gray-500">
                      Enquiry type
                    </label>
                    <select
                      value={form.type}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, type: e.target.value }))
                      }
                      className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-600 transition-all focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-100"
                    >
                      <option value="">Select…</option>
                      <option>Make a referral</option>
                      <option>Respite enquiry (Longfield House)</option>
                      <option>Career opportunities</option>
                      <option>General enquiry</option>
                    </select>
                  </div>
                </div>

                <div className="mb-7">
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-gray-500">
                    Message
                  </label>
                  <textarea
                    rows={5}
                    required
                    value={form.message}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, message: e.target.value }))
                    }
                    placeholder="How can we help?"
                    className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 text-sm transition-all focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-100"
                  />
                </div>

                <button
                  type="submit"
                  className="btn-primary-custom flex w-full items-center justify-center gap-2 py-4"
                >
                  <Send className="h-4 w-4" />
                  Send message
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
