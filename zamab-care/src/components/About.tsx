import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { CheckCircle2, ArrowRight, Trophy } from "lucide-react";
import { Link } from "react-router-dom";
import imgInclusive from "../assets/gettyimages-2166780646.jpg";

const features = [
  "Child-led choices in routines & activities",
  "Relationship-centred, family-honouring care",
  "Community inclusion & equitable access",
  "Respite support plans updated after each stay",
  "Educational continuity & school liaison",
  "Trauma-informed practice & TCI-trained staff",
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" ref={ref} className="relative overflow-hidden bg-white py-28">
      <div className="pointer-events-none absolute right-0 top-0 h-96 w-96 -translate-y-1/2 translate-x-1/2 rounded-full bg-purple-50" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-64 w-64 -translate-x-1/2 translate-y-1/2 rounded-full bg-cyan-50/60" />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-20 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-2xl shadow-purple-200/50">
              <img
                src={imgInclusive}
                alt="Diverse group of children smiling together outdoors; a boy in a wheelchair laughs at the centre"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-purple-950/40 to-transparent" />
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.4, duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
              className="absolute -bottom-6 -right-6 rounded-2xl border border-purple-100 bg-white p-5 shadow-xl shadow-purple-200/40"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500 shadow-md">
                  <Trophy className="h-7 w-7 text-white" strokeWidth={1.75} />
                </div>
                <div>
                  <div className="text-xl font-bold text-purple-900">
                    Inclusion first
                  </div>
                  <div className="text-sm text-gray-500">
                    Equal participation &amp; respect
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="section-tag mb-5">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-purple-500" />
              Zamab Care — Longfield House
            </div>

            <h2 className="font-display mb-6 text-4xl font-bold leading-tight text-purple-950 lg:text-5xl">
              Connection, consistency &
              <span className="block gradient-text">celebration</span>
            </h2>

            <p className="mb-5 text-lg leading-relaxed text-gray-600">
              We support every child to live a meaningful, valued, and joyful
              life—recognising their voice, perspectives, and abilities. Our
              respite offers a therapeutic break that reinforces autonomy and
              development in a homely, structured environment.
            </p>
            <p className="mb-8 leading-relaxed text-gray-500">
              In line with the Disability Act 2005, we uphold children&apos;s
              rights to appropriate services and work to ensure no child is
              disadvantaged because of the nature or complexity of their needs.
            </p>

            <div className="mb-10 grid grid-cols-2 gap-3">
              {features.map((f, i) => (
                <motion.div
                  key={f}
                  initial={{ opacity: 0, x: -15 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.07 }}
                  className="flex items-start gap-2.5 text-sm text-gray-700"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-emerald-500" />
                  <span>{f}</span>
                </motion.div>
              ))}
            </div>

            <div className="flex flex-wrap gap-4">
              <Link
                to="/about"
                className="btn-primary-custom flex items-center gap-2 text-sm"
              >
                Mission, vision &amp; values <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/contact" className="btn-outline-custom text-sm">
                Get in touch
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
