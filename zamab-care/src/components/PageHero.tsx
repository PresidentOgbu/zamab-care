import { motion } from "framer-motion";

type PageHeroProps = {
  title: string;
  subtitle?: string;
  imageSrc?: string;
  imageAlt?: string;
};

export default function PageHero({
  title,
  subtitle,
  imageSrc,
  imageAlt = "",
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#0f0521] via-[#1e0a47] to-[#0d1f47] pb-16 pt-28 text-white lg:pb-20 lg:pt-32">
      <div className="pointer-events-none absolute inset-0 opacity-30">
        <div className="absolute left-1/4 top-1/4 h-96 w-96 rounded-full bg-purple-600/20 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 h-80 w-80 rounded-full bg-cyan-500/15 blur-3xl" />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="font-display text-4xl font-bold leading-tight lg:text-5xl">
            {title}
          </h1>
          {subtitle ? (
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/70">
              {subtitle}
            </p>
          ) : null}
        </motion.div>

        {imageSrc ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="relative"
          >
            <div className="aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 shadow-2xl shadow-purple-900/40">
              <img
                src={imageSrc}
                alt={imageAlt}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="pointer-events-none absolute -bottom-4 -left-4 h-24 w-24 rounded-2xl border border-white/10 bg-gradient-to-br from-purple-500/30 to-cyan-500/20 blur-0" />
          </motion.div>
        ) : null}
      </div>

      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 48" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 24C360 48 720 0 1440 24V48H0V24Z" fill="#faf5ff" />
        </svg>
      </div>
    </section>
  );
}
