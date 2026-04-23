import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Briefcase, Heart, GraduationCap } from "lucide-react";

const highlights = [
  {
    icon: Heart,
    title: "Purpose-led work",
    text: "Support children with intellectual disability in a trauma-informed, child-centred respite setting.",
  },
  {
    icon: GraduationCap,
    title: "Training & development",
    text: "Ongoing learning in safeguarding, TCI, and communication approaches suited to additional needs.",
  },
  {
    icon: Briefcase,
    title: "Multidisciplinary culture",
    text: "Work alongside clinical and behavioural specialists who share a commitment to quality care.",
  },
];

export default function CareersSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="careers"
      ref={ref}
      className="relative overflow-hidden bg-gradient-to-b from-white to-purple-50/40 py-28"
    >
      <div className="pointer-events-none absolute right-0 top-1/2 h-72 w-72 translate-x-1/2 rounded-full bg-purple-200/30 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div>
            <div className="section-tag mb-5">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-purple-500" />
              Careers
            </div>
            <h2 className="font-display text-4xl font-bold text-purple-950 lg:text-5xl">
              Build a career with{" "}
              <span className="gradient-text">purpose</span>
            </h2>
          </div>
          <p className="max-w-md text-gray-600 leading-relaxed">
            Join Zamab Care and help deliver exceptional respite at Longfield
            House—where every role contributes to children feeling safe, seen,
            and supported.
          </p>
        </motion.div>

        <div className="mb-12 grid gap-6 md:grid-cols-3">
          {highlights.map(({ icon: Icon, title, text }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1 }}
              className="rounded-3xl border border-purple-100 bg-white p-7 shadow-sm shadow-purple-100/40"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-600 to-violet-700 text-white">
                <Icon className="h-6 w-6" strokeWidth={1.75} />
              </div>
              <h3 className="font-display text-lg font-bold text-purple-950">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">
                {text}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.25 }}
          className="flex flex-wrap justify-center gap-4"
        >
          <Link to="/careers" className="btn-primary-custom inline-flex items-center gap-2 text-sm">
            View careers
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link to="/contact" className="btn-outline-custom text-sm">
            Send a speculative application
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
