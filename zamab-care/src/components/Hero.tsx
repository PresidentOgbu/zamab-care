import { motion } from "framer-motion";
import {
  ArrowRight,
  Shield,
  Star,
  Users,
  ChevronDown,
  Home,
  Moon,
  Sparkles,
  BookOpen,
  HandHeart,
} from "lucide-react";
import { Link } from "react-router-dom";
import heroPhoto from "../assets/HERO-baby-with-mother-1600x1000.avif";
import { LONGFIELD_LOCATION } from "../site/contact";

const floatingCards = [
  { Icon: Home, label: "Longfield House", value: "Respite", delay: 0 },
  { Icon: Users, label: "TUSLA & HSE", value: "Referrals", delay: 0.2 },
  { Icon: Star, label: "Ages 6–18", value: "Supported", delay: 0.4 },
];

const orbit = [
  { Icon: Moon, angle: 0, label: "Respite" },
  { Icon: BookOpen, angle: 72, label: "Support plans" },
  { Icon: Sparkles, angle: 144, label: "Development" },
  { Icon: HandHeart, angle: 216, label: "Inclusion" },
  { Icon: Star, angle: 288, label: "Quality" },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col overflow-hidden mesh-hero"
    >
      <div className="pointer-events-none absolute inset-0 opacity-40">
        <img
          src={heroPhoto}
          alt=""
          className="h-full w-full object-cover object-center"
          aria-hidden
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0f0521]/95 via-[#1e0a47]/88 to-[#0d1f47]/75" />
      </div>

      <div className="pointer-events-none absolute left-1/4 top-1/4 h-96 w-96 rounded-full bg-purple-600/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-1/4 right-1/4 h-80 w-80 rounded-full bg-cyan-500/10 blur-3xl" />

      <div
        className="pointer-events-none absolute inset-0 opacity-5"
        style={{
          backgroundImage: `linear-gradient(rgba(147,51,234,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(147,51,234,0.5) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 flex flex-1 items-center">
        <div className="mx-auto w-full max-w-7xl px-6 py-24">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                className="mb-6"
              >
                <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-purple-200 backdrop-blur-sm">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                  Longfield House — Zamab Care
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="mb-6 font-display text-5xl font-bold leading-[1.08] text-white lg:text-6xl xl:text-7xl"
              >
                Nurturing respite
                <br />
                <span
                  className="italic text-transparent bg-clip-text"
                  style={{
                    background:
                      "linear-gradient(135deg, #c084fc 0%, #22d3ee 60%, #34d399 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  for every child
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="mb-10 max-w-lg text-lg leading-relaxed text-white/75"
              >
                Longfield House in {LONGFIELD_LOCATION} offers emergency,
                long-stay, and weekend respite for children aged 6–18 with
                intellectual disability—a homely, structured break that
                reinforces autonomy, safety, and connection.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.35 }}
                className="mb-14 flex flex-wrap gap-4"
              >
                <Link
                  to="/contact"
                  className="btn-primary-custom flex items-center gap-2"
                >
                  Make a Referral
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/longfield-house"
                  className="btn-outline-custom flex items-center gap-2 border-white/30 text-white hover:border-white/50 hover:bg-white/10"
                >
                  Longfield House
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="flex flex-wrap gap-6"
              >
                {[
                  { icon: Shield, label: "Safeguarding & child protection" },
                  { icon: Star, label: "Trauma-informed care" },
                  { icon: Users, label: "MDT & family partnership" },
                ].map(({ icon: Icon, label }) => (
                  <div
                    key={label}
                    className="flex items-center gap-2 text-sm text-white/65"
                  >
                    <Icon className="h-4 w-4 text-emerald-400" />
                    <span>{label}</span>
                  </div>
                ))}
              </motion.div>
            </div>

            <div className="relative hidden lg:block">
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{
                  duration: 1,
                  delay: 0.2,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative"
              >
                <div className="float-anim relative mx-auto h-80 w-80">
                  <div
                    className="absolute inset-0 animate-spin rounded-full border-2 border-dashed border-purple-500/30"
                    style={{ animationDuration: "20s" }}
                  />
                  <div
                    className="absolute inset-6 animate-spin rounded-full border border-cyan-400/20"
                    style={{
                      animationDuration: "12s",
                      animationDirection: "reverse",
                    }}
                  />

                  <div className="absolute inset-10 overflow-hidden rounded-full border border-white/20 bg-gradient-to-br from-purple-600/40 to-cyan-500/25 shadow-2xl backdrop-blur-sm">
                    <img
                      src={heroPhoto}
                      alt="Parent gently holding a baby—representing family-centred respite support"
                      className="h-full w-full object-cover"
                    />
                  </div>

                  {orbit.map(({ Icon, angle, label }) => {
                    const rad = (angle - 90) * (Math.PI / 180);
                    const r = 138;
                    const x = 160 + r * Math.cos(rad);
                    const y = 160 + r * Math.sin(rad);
                    return (
                      <div
                        key={label}
                        className="absolute -translate-x-1/2 -translate-y-1/2"
                        style={{ left: x, top: y }}
                      >
                        <div className="flex h-12 w-12 cursor-default items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-white shadow-lg backdrop-blur-md transition-transform hover:scale-110">
                          <Icon className="h-5 w-5" />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>

              {floatingCards.map(({ Icon, label, value, delay }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, x: i === 0 ? -30 : 30, y: 20 }}
                  animate={{ opacity: 1, x: 0, y: 0 }}
                  transition={{ delay: 0.6 + delay, duration: 0.7 }}
                  className={`absolute rounded-2xl border border-white/20 bg-white/10 px-5 py-3 shadow-xl backdrop-blur-md
                    ${i === 0 ? "left-0 top-10" : i === 1 ? "right-0 top-1/2 -translate-y-1/2" : "bottom-10 left-8"}`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className="h-8 w-8 text-white" strokeWidth={1.5} />
                    <div>
                      <div className="text-lg font-bold leading-none text-white">
                        {value}
                      </div>
                      <div className="mt-0.5 text-xs text-white/60">{label}</div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <motion.div
        className="relative z-10 flex flex-col items-center gap-2 pb-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        <span className="text-xs uppercase tracking-widest text-white/40">
          Scroll to explore
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <ChevronDown className="h-5 w-5 text-white/40" />
        </motion.div>
      </motion.div>

      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 40C360 80 720 0 1440 40V80H0V40Z" fill="#faf5ff" />
        </svg>
      </div>
    </section>
  );
}
