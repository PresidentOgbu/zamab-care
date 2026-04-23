import { useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import { Calendar } from "lucide-react";
import imgNews from "../assets/6f02fdf85150b3c2af1418c06ad9b81f-kids_141_l.jpg";

const articles = [
  {
    date: "15 March 2026",
    title: "Longfield House: respite in Carrickmacross",
    body: "Longfield House offers emergency, long-stay, and weekend respite for children aged 6–18 with intellectual disability. Our two-storey, purpose-designed home includes sensory-friendly spaces, outdoor areas, and a child-led activity programme so every stay supports wellbeing and development.",
  },
  {
    date: "28 February 2026",
    title: "Trauma-informed practice at the heart of respite",
    body: "Children who access respite may have experienced adversity or disruption. Our staff are trained in trauma-informed care, Therapeutic Crisis Intervention (TCI), and communication strategies suited to additional needs—so children experience predictability, safety, and warm relationships.",
  },
  {
    date: "10 February 2026",
    title: "Referrals, TUSLA, and the HSE",
    body: "Referrals to Longfield House can come from TUSLA or the HSE. Each referral follows a thorough pre-admission process, including risk and compatibility assessment, input from our multidisciplinary team, and collaboration with families and social workers before a placement is agreed.",
  },
  {
    date: "22 January 2026",
    title: "Educational continuity during short breaks",
    body: "Although we are not a school, we support each child’s learning journey through school liaison, homework support where appropriate, and routines that mirror school-day expectations—helping children stay emotionally ready to learn when they return home.",
  },
];

export default function NewsPage() {
  useEffect(() => {
    document.title = "News | Zamab Care — Longfield House";
  }, []);

  return (
    <>
      <PageHero
        title="News & insights"
        subtitle="Updates on Longfield House, our respite model, and how we work with families and partners across Ireland."
        imageSrc={imgNews}
        imageAlt="Adult and child using a tablet together in a home setting"
      />

      <article className="bg-white pb-24 pt-16">
        <div className="mx-auto max-w-3xl px-6">
          <p className="mb-12 text-center text-gray-600">
            Stories and practical information from the Zamab Care team. For
            referrals and media enquiries, see{" "}
            <Link
              to="/contact"
              className="font-semibold text-purple-700 hover:underline"
            >
              Get in touch
            </Link>
            .
          </p>

          <ul className="space-y-12">
            {articles.map((a, i) => (
              <motion.li
                key={a.title}
                id={`article-${i}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="scroll-mt-28 border-b border-purple-100 pb-12 last:border-0"
              >
                <div className="mb-3 flex items-center gap-2 text-sm font-medium text-purple-600">
                  <Calendar className="h-4 w-4" />
                  {a.date}
                </div>
                <h2 className="font-display text-2xl font-bold text-purple-950">
                  {a.title}
                </h2>
                <p className="mt-4 leading-relaxed text-gray-700">{a.body}</p>
              </motion.li>
            ))}
          </ul>

          <div className="mt-14 flex flex-wrap justify-center gap-4 border-t border-purple-100 pt-12">
            <Link to="/" className="btn-outline-custom text-sm">
              Back to home
            </Link>
            <Link to="/longfield-house" className="btn-primary-custom text-sm">
              Longfield House
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}
