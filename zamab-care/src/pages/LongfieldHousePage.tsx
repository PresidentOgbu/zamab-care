import { useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import { LONGFIELD_LOCATION } from "../site/contact";
import imgHeroTherapy from "../assets/birlesim-ozel-egitim-rehabilitasyon-merkezi-XWSh8Z-r5Rg-unsplash.jpg";
import imgExterior from "../assets/longfield-house.jpeg";

const weDo = [
  "Offer consistent, child-friendly, trauma-informed support that complements each child's home life and family care arrangements.",
  "Involve children in planning their routines, meals, and activities during respite, encouraging choice and independence.",
  "Work closely with families, guardians, and professionals to ensure that respite care enhances the child's development and wellbeing.",
  "Provide a calm, structured, and welcoming setting that supports regulation, trust, and positive social experiences.",
  "Uphold safeguarding, advocacy, and child protection standards in every aspect of care.",
];

const respiteTypes = [
  {
    title: "Emergency respite",
    text: "Short-notice support when families need urgent help—without compromising on assessment, safety, or therapeutic care.",
  },
  {
    title: "Long-stay respite",
    text: "Extended respite stays when a longer break supports the child and family.",
  },
  {
    title: "Weekend respite",
    text: "Regular weekend breaks and planned short stays in a homely, structured setting.",
  },
];

export default function LongfieldHousePage() {
  useEffect(() => {
    document.title =
      "Longfield House | Respite in Carrickmacross | Zamab Care";
  }, []);

  return (
    <>
      <PageHero
        title="Longfield House"
        subtitle={`Respite home for children with intellectual disability, ages 6–18. Emergency, long-stay, and weekend respite in ${LONGFIELD_LOCATION}.`}
        imageSrc={imgHeroTherapy}
        imageAlt="Caregiver smiling and playing with a young child using colourful stacking cups in a bright therapy-style room"
      />

      <article className="bg-white pb-24 pt-16">
        <div className="mx-auto max-w-3xl px-6">
          <motion.figure
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-14 overflow-hidden rounded-3xl border border-purple-100 shadow-lg"
          >
            <img
              src={imgExterior}
              alt="Longfield House exterior in Carrickmacross, Co. Monaghan, with accessible ramp to the entrance"
              className="h-auto w-full object-cover"
            />
            <figcaption className="border-t border-purple-100 bg-purple-50/50 px-4 py-3 text-center text-xs text-gray-600">
              Longfield House — {LONGFIELD_LOCATION}
            </figcaption>
          </motion.figure>

          <motion.section
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-14"
          >
            <div className="section-tag mb-4">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-purple-500" />
              About Longfield House
            </div>
            <p className="text-lg leading-relaxed text-gray-700">
              Longfield House is a respite home for children with intellectual
              disability. We provide emergency respite, long-stay respite, and
              weekend respite for children between the ages of 6 and 18. The
              house offers multiple bedrooms, sensory-friendly spaces, outdoor
              areas, and a child-led activity programme shaped around each
              child&apos;s interests—so every stay feels positive, safe, and
              developmentally appropriate.
            </p>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-14"
          >
            <h2 className="font-display text-2xl font-bold text-purple-950">
              What we provide
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-1">
              {respiteTypes.map((r) => (
                <div
                  key={r.title}
                  className="rounded-2xl border border-purple-100 bg-fuchsia-50/40 p-6"
                >
                  <h3 className="font-display font-bold text-purple-900">
                    {r.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600">
                    {r.text}
                  </p>
                </div>
              ))}
            </div>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-14"
          >
            <h2 className="font-display text-2xl font-bold text-purple-950">
              Objectives and ethos
            </h2>
            <p className="mt-4 leading-relaxed text-gray-600">
              At Longfield House, we:
            </p>
            <ul className="mt-6 space-y-4">
              {weDo.map((item) => (
                <li
                  key={item.slice(0, 48)}
                  className="flex gap-3 text-gray-700"
                >
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-purple-500" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl border border-purple-100 bg-gradient-to-br from-purple-50 to-white p-8"
          >
            <h2 className="font-display text-xl font-bold text-purple-950">
              Person-centred respite
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-gray-600">
              Every stay is planned around the child&apos;s communication,
              sensory, health, and educational needs—with regular review so
              respite remains a positive fit for them, for other children in the
              house, and for family life. See our{" "}
              <Link
                to="/care-approach"
                className="font-semibold text-purple-700 underline-offset-2 hover:underline"
              >
                care &amp; support approach
              </Link>{" "}
              and{" "}
              <Link
                to="/referrals"
                className="font-semibold text-purple-700 underline-offset-2 hover:underline"
              >
                referral process
              </Link>
              .
            </p>
          </motion.section>

          <div className="mt-12 flex flex-wrap gap-4">
            <Link to="/contact" className="btn-primary-custom text-sm">
              Make a referral
            </Link>
            <Link to="/about" className="btn-outline-custom text-sm">
              Mission &amp; values
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}
