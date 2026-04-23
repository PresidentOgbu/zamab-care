import { useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import imgLearning from "../assets/6f02fdf85150b3c2af1418c06ad9b81f-kids_141_l.jpg";

const planAreas = [
  "Communication style and support needs",
  "Sensory profile and regulation strategies",
  "Behavioural support needs and preferred coping tools",
  "Food, nutrition, and eating preferences",
  "Health, medication, and medical supports",
  "Mobility and personal care needs",
  "Sleep routines and night-time strategies",
  "Life skills and independence-building goals",
  "Interests, preferred activities, and community access",
  "Education supports (for example homework routines and school liaisons)",
];

const educationalSupport = [
  "Liaising with schools where needed",
  "Supporting homework, reading, and structured learning if required",
  "Providing routines that match school-day expectations",
  "Supporting transitions for school-goers and those engaging with home tuition",
];

const traumaInformed = [
  "Understand the impact of early adversity",
  "Support emotional regulation and coping skills",
  "Promote predictability, safety, and secure relationships",
  "Are trained in Therapeutic Crisis Intervention (TCI) and other evidence-based approaches",
  "Engage children using warmth, playfulness, structure, and trust",
];

export default function CareApproachPage() {
  useEffect(() => {
    document.title =
      "Individualised Support & Therapeutic Care | Zamab Care — Longfield House";
  }, []);

  return (
    <>
      <PageHero
        title="Care & support approach"
        subtitle="Individualised respite support plans, educational continuity, and trauma-informed practice at Longfield House."
        imageSrc={imgLearning}
        imageAlt="Adult and young girl with headphones looking at a tablet together on a sofa in a bright home setting"
      />

      <article className="bg-white pb-24 pt-16">
        <div className="mx-auto max-w-3xl px-6">
          <motion.section
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-14"
          >
            <div className="section-tag mb-4">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-purple-500" />
              Individualised support &amp; personal planning
            </div>
            <p className="leading-relaxed text-gray-700">
              Every child has an individual{" "}
              <strong className="text-purple-950">Respite Support Plan</strong>{" "}
              developed with their keyworker, family or guardian, and relevant
              professionals (for example behaviour specialists, psychologists,
              and education teams).
            </p>
            <p className="mt-4 text-sm font-medium text-gray-600">
              This plan draws on the following areas:
            </p>
            <ul className="mt-6 grid gap-2 sm:grid-cols-2">
              {planAreas.map((a) => (
                <li
                  key={a}
                  className="flex gap-2 rounded-xl border border-purple-50 bg-purple-50/50 px-3 py-2 text-sm text-gray-700"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-purple-400" />
                  {a}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm leading-relaxed text-gray-600">
              All support plans are underpinned by risk assessments and updated
              after each stay.
            </p>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-14 rounded-3xl border border-cyan-100 bg-gradient-to-br from-cyan-50/60 to-white p-8"
          >
            <h2 className="font-display text-2xl font-bold text-purple-950">
              Educational support
            </h2>
            <p className="mt-4 leading-relaxed text-gray-700">
              Although Longfield House is not an educational setting, we
              support each child&apos;s educational journey by:
            </p>
            <ul className="mt-6 space-y-3">
              {educationalSupport.map((e) => (
                <li key={e} className="flex gap-3 text-gray-700">
                  <span className="text-cyan-600">—</span>
                  {e}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm italic text-gray-600">
              We recognise the importance of educational continuity and
              emotional readiness to learn.
            </p>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 rounded-3xl border border-purple-100 bg-purple-950 p-8 text-white"
          >
            <h2 className="font-display text-2xl font-bold text-white">
              Therapeutic &amp; trauma-informed practice
            </h2>
            <p className="mt-4 leading-relaxed text-purple-100">
              Zamab Care recognises that many children accessing respite may
              have experienced adversity, trauma, or disruption. Longfield House
              adopts a trauma-informed, therapeutic model of care, where staff:
            </p>
            <ul className="mt-6 space-y-3 text-purple-50/95">
              {traumaInformed.map((t) => (
                <li key={t} className="flex gap-3">
                  <span className="text-emerald-400">●</span>
                  {t}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-purple-200/90">
              All staff are trained in trauma-informed practice, child
              protection, and communication strategies suited to children with
              additional needs.
            </p>
          </motion.section>

          <div className="flex flex-wrap gap-4 border-t border-purple-100 pt-10">
            <Link to="/referrals" className="btn-primary-custom text-sm">
              Referral information
            </Link>
            <Link to="/about" className="btn-outline-custom text-sm">
              Our values
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}
