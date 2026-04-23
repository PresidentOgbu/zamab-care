import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  ArrowUpRight,
  Home,
  Moon,
  ClipboardList,
  Heart,
  GraduationCap,
  UsersRound,
  type LucideIcon,
} from "lucide-react";
import { Link } from "react-router-dom";

const services: {
  icon: LucideIcon;
  title: string;
  desc: string;
  color: string;
  lightColor: string;
  borderColor: string;
  tag: string;
}[] = [
  {
    icon: Home,
    title: "Weekend & long-stay respite",
    desc: "Weekend breaks and longer respite stays at Longfield House, Carrickmacross—in a calm, structured, homely setting with a child-led activity programme shaped around each young person's interests.",
    color: "from-purple-500 to-violet-700",
    lightColor: "bg-purple-50",
    borderColor: "border-purple-100",
    tag: "Longfield House",
  },
  {
    icon: Moon,
    title: "Emergency respite",
    desc: "Short-notice support when families face crisis, illness, or a breakdown in existing supports—without compromising on safety, assessment, or therapeutic care.",
    color: "from-cyan-500 to-blue-600",
    lightColor: "bg-cyan-50",
    borderColor: "border-cyan-100",
    tag: "Crisis support",
  },
  {
    icon: ClipboardList,
    title: "Respite support plans",
    desc: "Individual plans co-created with keyworkers, families, and professionals—covering communication, sensory needs, health, education, and behavioural strategies.",
    color: "from-violet-500 to-purple-700",
    lightColor: "bg-violet-50",
    borderColor: "border-violet-100",
    tag: "Personalised",
  },
  {
    icon: Heart,
    title: "Trauma-informed care",
    desc: "Staff trained in trauma-informed practice, child protection, TCI, and communication approaches suited to children with additional needs.",
    color: "from-emerald-500 to-teal-600",
    lightColor: "bg-emerald-50",
    borderColor: "border-emerald-100",
    tag: "Therapeutic",
  },
  {
    icon: GraduationCap,
    title: "Educational continuity",
    desc: "School liaison, homework support where appropriate, and routines that mirror school-day expectations—so learning stays connected to respite.",
    color: "from-indigo-500 to-blue-600",
    lightColor: "bg-indigo-50",
    borderColor: "border-indigo-100",
    tag: "Learning",
  },
  {
    icon: UsersRound,
    title: "Family & MDT partnership",
    desc: "Close work with guardians, social workers, and our multidisciplinary team—including clinical psychology and behaviour specialists—for safe, compatible placements.",
    color: "from-pink-500 to-rose-600",
    lightColor: "bg-pink-50",
    borderColor: "border-pink-100",
    tag: "Collaboration",
  },
];

export default function Services() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="services"
      ref={ref}
      className="relative overflow-hidden bg-gradient-to-b from-fuchsia-50/30 via-white to-purple-50/40 py-28"
    >
      <div className="absolute left-1/2 top-0 h-24 w-px -translate-x-1/2 bg-gradient-to-b from-transparent to-purple-300 opacity-40" />

      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <div className="section-tag mx-auto mb-5">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-purple-500" />
            Longfield House
          </div>
          <h2 className="mb-5 font-display text-4xl font-bold text-purple-950 lg:text-5xl">
            Respite services{" "}
            <span className="gradient-text">built around each child</span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-gray-500">
            Longfield House in Carrickmacross, Co. Monaghan, is a respite home
            for children with intellectual disability (ages 6–18). We offer
            emergency, long-stay, and weekend respite—with sensory-friendly
            spaces, outdoor play, and care that upholds dignity and inclusion.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map(
            (
              { icon: Icon, title, desc, color, lightColor, borderColor, tag },
              i,
            ) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className={`group relative rounded-3xl border ${borderColor} bg-white p-7 card-lift`}
              >
                <div
                  className={`mb-5 inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${lightColor}`}
                >
                  <span
                    className={`mr-2 inline-block h-1.5 w-1.5 rounded-full bg-gradient-to-r ${color}`}
                  />
                  <span className="text-gray-600">{tag}</span>
                </div>

                <div
                  className={`mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${color} text-white shadow-md transition-transform duration-300 group-hover:scale-110`}
                >
                  <Icon className="h-7 w-7" strokeWidth={1.75} />
                </div>

                <h3 className="mb-3 font-display text-xl font-bold text-purple-950">
                  {title}
                </h3>
                <p className="text-sm leading-relaxed text-gray-500">{desc}</p>

                <div
                  className={`mt-5 flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br ${color} opacity-0 shadow-sm transition-opacity duration-300 group-hover:opacity-100`}
                >
                  <ArrowUpRight className="h-4 w-4 text-white" />
                </div>

                <div
                  className={`absolute bottom-0 left-6 right-6 h-0.5 scale-x-0 rounded-full bg-gradient-to-r ${color} transition-transform duration-500 group-hover:scale-x-100`}
                />
              </motion.div>
            ),
          )}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
          className="mt-14 flex flex-wrap justify-center gap-4"
        >
          <Link to="/care-approach" className="btn-primary-custom text-sm">
            Care &amp; support approach
          </Link>
          <Link to="/referrals" className="btn-outline-custom text-sm">
            Referrals &amp; admissions
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
