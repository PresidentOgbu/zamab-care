import { useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import imgHero from "../assets/HERO-baby-with-mother-1600x1000.avif";
import {
  REFERRALS_EMAIL,
  KEY_CONTACTS,
  MAIN_PHONE_DISPLAY,
  MAIN_PHONE_TEL,
} from "../site/contact";

const operationsManager = KEY_CONTACTS.find(
  (c) => c.role === "Operations Manager",
)!;

const referralSources = ["Social workers", "TUSLA", "HSE"];

const preAdmission = [
  "A compatibility and risk assessment",
  "Input from our Multi-Disciplinary Team (MDT), including a Clinical Psychologist and Behaviour Specialist",
  "Collaboration with families or guardians and social workers",
  "Final approval from the Director of Services or Managing Director",
];

export default function ReferralsPage() {
  useEffect(() => {
    document.title = "Referrals & Admissions | Longfield House | Zamab Care";
  }, []);

  return (
    <>
      <PageHero
        title="Referral & admission"
        subtitle="Every referral is carefully assessed so Longfield House can offer safe, therapeutic respite that fits each child and the wider household."
        imageSrc={imgHero}
        imageAlt="Parent holding a baby in a gentle, nurturing moment"
      />

      <article className="bg-[#faf5ff] pb-24 pt-16">
        <div className="mx-auto max-w-3xl px-6">
          <motion.section
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-14 rounded-3xl border border-purple-200 bg-white p-8 shadow-md shadow-purple-100/30"
          >
            <div className="section-tag mb-4">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-purple-500" />
              Our services &amp; referrals
            </div>
            <p className="text-lg leading-relaxed text-gray-700">
              We offer <strong className="text-purple-950">respite</strong> and{" "}
              <strong className="text-purple-950">residential</strong> services.
              We accept referrals from{" "}
              <strong className="text-purple-950">social workers</strong>,{" "}
              <strong className="text-purple-950">TUSLA</strong>, and the{" "}
              <strong className="text-purple-950">HSE</strong>.
            </p>
            <p className="mt-4 leading-relaxed text-gray-700">
              A referral form can be requested from{" "}
              <strong className="text-purple-950">Operations</strong>. Please
              contact{" "}
              <strong className="text-purple-950">{operationsManager.name}</strong>{" "}
              (Operations Manager) at{" "}
              <a
                href={`mailto:${operationsManager.email}`}
                className="font-semibold text-purple-700 underline-offset-2 hover:underline"
              >
                {operationsManager.email}
              </a>
              .
            </p>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-14"
          >
            <div className="section-tag mb-4">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Who can refer
            </div>
            <p className="leading-relaxed text-gray-700">
              Referrals may come from:
            </p>
            <ul className="mt-4 flex flex-wrap gap-3">
              {referralSources.map((s) => (
                <li
                  key={s}
                  className="rounded-full border border-purple-200 bg-white px-5 py-2 text-sm font-semibold text-purple-900"
                >
                  {s}
                </li>
              ))}
            </ul>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-14 rounded-3xl border border-purple-100 bg-white p-8 shadow-lg shadow-purple-100/20"
          >
            <h2 className="font-display text-2xl font-bold text-purple-950">
              Pre-admission process
            </h2>
            <p className="mt-4 leading-relaxed text-gray-600">
              All referrals undergo a comprehensive pre-admission process,
              including:
            </p>
            <ul className="mt-6 space-y-4">
              {preAdmission.map((step) => (
                <li key={step} className="flex gap-3 text-gray-700">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-cyan-500" />
                  {step}
                </li>
              ))}
            </ul>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h2 className="font-display text-2xl font-bold text-purple-950">
              Ongoing respite planning
            </h2>
            <p className="mt-4 leading-relaxed text-gray-600">
              Each child&apos;s respite plan is reviewed regularly and designed
              to ensure a positive fit with current service users, house
              dynamics, and their own needs.
            </p>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 rounded-3xl border border-purple-200 bg-white p-8"
          >
            <h2 className="font-display text-2xl font-bold text-purple-950">
              For more information
            </h2>
            <p className="mt-3 text-gray-600">
              Email{" "}
              <a
                href={`mailto:${REFERRALS_EMAIL}`}
                className="font-semibold text-purple-700 hover:underline"
              >
                {REFERRALS_EMAIL}
              </a>{" "}
              for referrals and general queries, call{" "}
              <a
                href={`tel:${MAIN_PHONE_TEL}`}
                className="font-semibold text-purple-700 hover:underline"
              >
                {MAIN_PHONE_DISPLAY}
              </a>
              , or contact:
            </p>
            <ul className="mt-6 space-y-5 text-sm">
              {KEY_CONTACTS.map((c) => (
                <li
                  key={c.id}
                  className="border-t border-purple-100 pt-4 first:border-0 first:pt-0"
                >
                  <div className="font-semibold text-purple-950">{c.name}</div>
                  <div className="text-gray-600">{c.role}</div>
                  {c.email ? (
                    <a
                      href={`mailto:${c.email}`}
                      className="mt-1 block break-all text-purple-700 hover:underline"
                    >
                      {c.email}
                    </a>
                  ) : null}
                </li>
              ))}
            </ul>
          </motion.section>

          <div className="flex flex-wrap gap-4 border-t border-purple-100 pt-10">
            <Link to="/contact" className="btn-primary-custom text-sm">
              Contact our team
            </Link>
            <Link to="/longfield-house" className="btn-outline-custom text-sm">
              About Longfield House
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}
