import { useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import imgInclusion from "../assets/gettyimages-2166780646.jpg";
import { LONGFIELD_LOCATION } from "../site/contact";

const conditions = [
  "Autism Spectrum Disorder (ASD)",
  "Attention Deficit Hyperactivity Disorder (ADHD)",
  "Sensory Processing Disorder (SPD)",
  "Global Developmental Delay (GDD)",
  "Other associated diagnoses",
];

const weBelieve = [
  "Every child has the right to feel safe, empowered, and included.",
  "Short-term care should reinforce, not replace, family and community connections.",
  "Each child brings their own perspectives, gifts, and contributions to our service.",
  "True care is based on relationships, empathy, and understanding.",
];

const values = [
  {
    title: "Respect",
    text: "We treat every child with dignity, honouring their individuality, preferences, and rights.",
  },
  {
    title: "Compassion",
    text: "We respond to each child's needs with empathy, understanding, and kindness.",
  },
  {
    title: "Quality",
    text: "We are committed to delivering the highest standard of care, consistency, and professionalism.",
  },
  {
    title: "Hope",
    text: "We foster belief in every child's potential and support them to explore what is possible, even in short stays.",
  },
  {
    title: "Development",
    text: "We nurture each child's personal growth, skill-building, and learning in age-appropriate ways.",
  },
  {
    title: "Uniqueness",
    text: "We celebrate the individuality and distinct qualities each child brings to our service.",
  },
];

const guidingPrinciples = [
  {
    title: "Child-led self-determination",
    text: "Each child is supported to make age-appropriate choices and have input into their daily routines, activities, and experiences during their stay.",
  },
  {
    title: "Relationship and belonging",
    text: "We foster genuine relationships with children and respect their family and peer connections. Friendships are encouraged and supported during respite visits.",
  },
  {
    title: "Community inclusion",
    text: "Longfield House supports participation in the local community, fostering a sense of identity and belonging outside the family home.",
  },
  {
    title: "Equity and fairness",
    text: "We ensure that each child accessing respite has equal access to opportunities, resources, and care regardless of diagnosis, background, or complexity of need.",
  },
];

export default function AboutPage() {
  useEffect(() => {
    document.title = "Our Purpose, Mission & Values | Zamab Care — Longfield House";
  }, []);

  return (
    <>
      <PageHero
        title="Who we are"
        subtitle="Zamab Care at Longfield House supports every child to live a meaningful, valued, and joyful life."
        imageSrc={imgInclusion}
        imageAlt="Group of diverse children laughing together outdoors; a young boy in a wheelchair smiles at the centre"
      />

      <article className="bg-[#faf5ff] pb-24 pt-16">
        <div className="mx-auto max-w-3xl px-6">
          <motion.section
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <div className="section-tag mb-4">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-purple-500" />
              Our purpose
            </div>
            <p className="text-lg leading-relaxed text-gray-700">
              At Longfield House, we support every child to live a meaningful,
              valued, and joyful life by recognising their individual voice,
              perspectives, and abilities. Our respite service offers a
              nurturing, therapeutic break for children with additional needs,
              while reinforcing their autonomy, safety, and development in a
              homely and structured environment. We aim to provide not just
              care—but connection, consistency, and celebration of who each
              child truly is.
            </p>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16 rounded-3xl border border-purple-100 bg-white p-8 shadow-lg shadow-purple-100/30"
          >
            <h2 className="font-display text-2xl font-bold text-purple-950">
              Who we support
            </h2>
            <p className="mt-4 leading-relaxed text-gray-600">
              Longfield House provides high-quality planned and emergency
              respite care to children aged 6 to 18 years with mild to moderate
              intellectual disabilities and a range of neurodevelopmental
              conditions. These include:
            </p>
            <ul className="mt-5 space-y-2">
              {conditions.map((c) => (
                <li key={c} className="flex gap-2 text-gray-700">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-emerald-400" />
                  {c}
                </li>
              ))}
            </ul>
            <p className="mt-6 leading-relaxed text-gray-600">
              Our aim is to offer a short-term, supportive, and inclusive
              environment that promotes each child&apos;s emotional wellbeing,
              social development, and personal growth—while also offering
              essential rest and support to families and caregivers.
            </p>
            <p className="mt-4 leading-relaxed text-gray-600">
              Longfield House is in {LONGFIELD_LOCATION}. We provide emergency
              respite, long-stay respite, and weekend respite for children with
              intellectual disability.
            </p>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="font-display text-2xl font-bold text-purple-950">
              Disability Act 2005
            </h2>
            <p className="mt-4 leading-relaxed text-gray-600">
              In line with the Disability Act 2005, Zamab Care is committed to
              upholding the rights of children with disabilities to access
              services appropriate to their needs. We actively promote equal
              participation, inclusion, and respect for every child, ensuring
              that no child is disadvantaged in accessing support due to the
              nature or complexity of their needs.
            </p>
            <p className="mt-4 leading-relaxed text-gray-600">
              We work to create an environment where respite care empowers each
              child, supports their development, and contributes meaningfully to
              their overall quality of life.
            </p>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <div className="section-tag mb-4">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-cyan-500" />
              Mission
            </div>
            <p className="leading-relaxed text-gray-700">
              Zamab Care is committed to providing every child who accesses our
              respite service with a personalised and respectful experience that
              honours their strengths, preferences, and needs. Our mission is to
              create a safe, consistent, and therapeutic environment where every
              child feels seen, heard, and valued.
            </p>
            <h3 className="mt-8 font-display text-xl font-bold text-purple-950">
              We believe
            </h3>
            <ul className="mt-4 space-y-3">
              {weBelieve.map((b) => (
                <li key={b} className="flex gap-3 text-gray-700">
                  <span className="text-purple-500">—</span>
                  {b}
                </li>
              ))}
            </ul>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16 rounded-3xl border border-cyan-100 bg-gradient-to-br from-cyan-50/80 to-white p-8"
          >
            <h2 className="font-display text-2xl font-bold text-purple-950">
              Vision
            </h2>
            <p className="mt-4 leading-relaxed text-gray-700">
              Our vision is of a service where all children, regardless of
              ability, are welcomed with pride and supported with purpose.
              Longfield House is a place where every child&apos;s rights are
              upheld, their identity is celebrated, and their time with us
              contributes positively to their overall development and
              wellbeing.
            </p>
            <p className="mt-4 leading-relaxed text-gray-700">
              We strive to be a trusted respite setting where families feel
              confident, and children return home feeling confident, safe, and
              empowered.
            </p>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="font-display text-2xl font-bold text-purple-950">
              Values
            </h2>
            <p className="mt-2 text-gray-600">
              Zamab Care operates according to values that shape all we do:
            </p>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {values.map((v) => (
                <div
                  key={v.title}
                  className="rounded-2xl border border-purple-100 bg-white p-6 shadow-sm"
                >
                  <h3 className="font-display font-bold text-purple-900">
                    {v.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600">
                    {v.text}
                  </p>
                </div>
              ))}
            </div>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h2 className="font-display text-2xl font-bold text-purple-950">
              Guiding principles
            </h2>
            <div className="mt-8 space-y-6">
              {guidingPrinciples.map((g, i) => (
                <div key={g.title} className="flex gap-4">
                  <span className="font-display text-2xl font-bold text-purple-200">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-semibold text-purple-950">{g.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-gray-600">
                      {g.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.section>

          <div className="flex flex-wrap gap-4 border-t border-purple-100 pt-10">
            <Link to="/longfield-house" className="btn-primary-custom text-sm">
              Longfield House service
            </Link>
            <Link to="/referrals" className="btn-outline-custom text-sm">
              Referrals &amp; admissions
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}
