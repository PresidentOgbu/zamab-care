import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin, Users, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { LONGFIELD_LOCATION } from "../site/contact";
import imgLongfield from "../assets/longfield-house.jpeg";

const longfieldFeatures = [
  "Emergency, long-stay & weekend respite",
  "Children aged 6–18 with intellectual disability",
  "Multiple bedrooms & sensory-friendly spaces",
  "Outdoor areas & child-led activities",
  "Trauma-informed, consistent staffing",
];

export default function OurHomes() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="homes" ref={ref} className="relative overflow-hidden bg-white py-28">
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 select-none whitespace-nowrap text-[20vw] font-display font-black leading-none text-purple-50">
        HOME
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="mb-16 flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div>
            <div className="section-tag mb-5">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-cyan-500" />
              Respite home
            </div>
            <h2 className="font-display text-4xl font-bold text-purple-950 lg:text-5xl">
              Longfield <span className="gradient-text">House</span>
            </h2>
          </div>
          <p className="max-w-md leading-relaxed text-gray-500">
            Respite for children with intellectual disability in{" "}
            {LONGFIELD_LOCATION}. Emergency, long-stay, and weekend respite for
            ages 6–18—planned for safety, inclusion, and developmental fit.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-lg shadow-purple-100/30 transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-purple-200/40"
        >
          <div className="grid gap-0 lg:grid-cols-2">
            <div className="relative min-h-[240px] lg:min-h-[320px]">
              <img
                src={imgLongfield}
                alt="Longfield House exterior, two-storey respite home with accessibility ramp, Carrickmacross"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
            <div className="relative overflow-hidden bg-gradient-to-br from-purple-600 to-violet-800 p-8 lg:p-10">
              <div
                className="pointer-events-none absolute inset-0 opacity-10"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 80% 20%, white 0%, transparent 60%)",
                }}
              />
              <div className="relative">
                <span className="mb-3 inline-block rounded-full bg-white/20 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                  Emergency · long-stay · weekend
                </span>
                <h3 className="font-display text-3xl font-bold text-white lg:text-4xl">
                  Longfield House
                </h3>
                <div className="mt-3 flex items-center gap-1.5 text-sm text-white/85">
                  <MapPin className="h-3.5 w-3.5 flex-shrink-0" />
                  {LONGFIELD_LOCATION}
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <div className="flex items-center gap-1.5 rounded-lg bg-white/15 px-3 py-1.5 backdrop-blur-sm">
                    <Users className="h-3.5 w-3.5 text-white/80" />
                    <span className="text-xs font-medium text-white">
                      Ages 6–18
                    </span>
                  </div>
                </div>
                <p className="relative mt-6 text-sm leading-relaxed text-white/85">
                  A purpose-designed setting where children are involved in
                  routines and activities, families and professionals stay
                  connected, and safeguarding guides every decision.
                </p>
              </div>
            </div>
          </div>

          <div className="p-6 lg:p-8">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
              Facilities &amp; approach
            </p>
            <div className="mb-8 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {longfieldFeatures.map((f) => (
                <div key={f} className="flex items-center gap-2 text-sm text-gray-600">
                  <div className="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-emerald-400" />
                  {f}
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/longfield-house"
                className="inline-flex min-w-[140px] flex-1 items-center justify-center gap-2 rounded-xl border-2 border-purple-100 py-3 text-sm font-semibold text-purple-700 transition-all duration-200 hover:border-purple-300 hover:bg-purple-50 sm:flex-none"
              >
                Full service overview
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                className="btn-primary-custom inline-flex min-w-[140px] flex-1 items-center justify-center text-center text-sm sm:flex-none"
              >
                Enquire or refer
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
