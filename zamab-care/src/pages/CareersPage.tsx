import { useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import { REFERRALS_EMAIL } from "../site/contact";
import imgCareers from "../assets/gettyimages-2166780646.jpg";

const rolesWeValue = [
  "Respite support workers and keyworkers",
  "Clinical and behavioural specialists",
  "House coordinators and overnight staff",
  "Students and graduates seeking meaningful placements",
];

const expectations = [
  "Commitment to safeguarding, child protection, and trauma-informed practice",
  "Respect for each child’s voice, identity, and family connections",
  "Willingness to train in TCI and communication approaches for additional needs",
  "Collaboration with our multidisciplinary team and external partners",
];

export default function CareersPage() {
  useEffect(() => {
    document.title = "Careers | Zamab Care — Longfield House";
  }, []);

  return (
    <>
      <PageHero
        title="Careers"
        subtitle="Join a team dedicated to safe, therapeutic respite for children with intellectual disability at Longfield House and across Zamab Care."
        imageSrc={imgCareers}
        imageAlt="Diverse group of children smiling together outdoors"
      />

      <article className="bg-[#faf5ff] pb-24 pt-16">
        <div className="mx-auto max-w-3xl px-6">
          <motion.section
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-14"
          >
            <div className="section-tag mb-4">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-purple-500" />
              Why Zamab Care
            </div>
            <p className="text-lg leading-relaxed text-gray-700">
              We look for people who share our values—respect, compassion,
              quality, hope, development, and uniqueness—and who want their work
              to make a real difference in children’s lives. Longfield House is
              a fast-paced, nurturing environment where consistency and empathy
              matter every shift.
            </p>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-14 rounded-3xl border border-purple-100 bg-white p-8 shadow-lg shadow-purple-100/20"
          >
            <h2 className="font-display text-2xl font-bold text-purple-950">
              Who we&apos;re looking for
            </h2>
            <ul className="mt-6 space-y-3">
              {rolesWeValue.map((r) => (
                <li key={r} className="flex gap-3 text-gray-700">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-emerald-400" />
                  {r}
                </li>
              ))}
            </ul>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-14"
          >
            <h2 className="font-display text-2xl font-bold text-purple-950">
              What we expect
            </h2>
            <ul className="mt-6 space-y-3">
              {expectations.map((e) => (
                <li key={e} className="flex gap-3 text-gray-700">
                  <span className="text-purple-500">—</span>
                  {e}
                </li>
              ))}
            </ul>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl border border-cyan-100 bg-gradient-to-br from-cyan-50/80 to-white p-8"
          >
            <h2 className="font-display text-xl font-bold text-purple-950">
              How to apply
            </h2>
            <p className="mt-4 leading-relaxed text-gray-700">
              Send a CV and brief cover letter to{" "}
              <a
                href={`mailto:${REFERRALS_EMAIL}?subject=Careers%20enquiry`}
                className="font-semibold text-purple-700 hover:underline"
              >
                {REFERRALS_EMAIL}
              </a>{" "}
              with the subject line &quot;Careers enquiry&quot;, or use our{" "}
              <Link
                to="/contact"
                className="font-semibold text-purple-700 hover:underline"
              >
                contact form
              </Link>{" "}
              and choose &quot;Career opportunities&quot;. We welcome
              speculative applications and will keep suitable candidates on
              file for upcoming roles.
            </p>
          </motion.section>

          <div className="mt-12 flex flex-wrap gap-4">
            <Link to="/contact" className="btn-primary-custom text-sm">
              Apply or enquire
            </Link>
            <Link to="/about" className="btn-outline-custom text-sm">
              Our mission &amp; values
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}
