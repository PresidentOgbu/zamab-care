import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Newspaper } from "lucide-react";

const featured = [
  {
    date: "March 2026",
    title: "Longfield House: respite in the heart of Monaghan",
    excerpt:
      "How our Carrickmacross home combines emergency, long-stay, and weekend respite for children aged 6–18 with intellectual disability.",
    href: "/news#article-0",
  },
  {
    date: "February 2026",
    title: "Trauma-informed care in every stay",
    excerpt:
      "Why predictability, warm relationships, and staff training in TCI matter for children accessing short breaks.",
    href: "/news#article-1",
  },
  {
    date: "January 2026",
    title: "Referrals and partnership with families",
    excerpt:
      "Working with TUSLA, the HSE, and families to make respite a positive fit for each child and household.",
    href: "/news#article-2",
  },
];

export default function NewsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="news"
      ref={ref}
      className="bg-white py-28 relative overflow-hidden"
    >
      <div className="pointer-events-none absolute left-0 top-0 h-64 w-64 -translate-x-1/2 rounded-full bg-cyan-100/40 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="mb-14 text-center"
        >
          <div className="section-tag mx-auto mb-5">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-cyan-500" />
            News &amp; insights
          </div>
          <h2 className="font-display text-4xl font-bold text-purple-950 lg:text-5xl">
            Latest from <span className="gradient-text">Zamab Care</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-gray-600">
            Updates on Longfield House, our approach to respite, and how we
            work with families and statutory partners.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-3">
          {featured.map((item, i) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1 }}
              className="group flex flex-col rounded-3xl border border-purple-100 bg-gradient-to-b from-white to-purple-50/30 p-7 transition-shadow hover:shadow-lg hover:shadow-purple-100/50"
            >
              <div className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-purple-500">
                <Newspaper className="h-4 w-4" />
                {item.date}
              </div>
              <h3 className="font-display text-xl font-bold text-purple-950 group-hover:text-purple-700">
                {item.title}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-gray-600">
                {item.excerpt}
              </p>
              <Link
                to={item.href}
                className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-purple-700 hover:underline"
              >
                Read more
                <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.35 }}
          className="mt-12 text-center"
        >
          <Link to="/news" className="btn-outline-custom text-sm">
            View all news
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
