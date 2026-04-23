import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    text: "Zamab Care has been a lifeline for our family. The team genuinely cares about our son's wellbeing and has helped him make remarkable progress. We feel like partners in his care journey.",
    author: 'Mary & Conor D.',
    role: 'Parents of Resident Child',
    emoji: '👨‍👩‍👦',
    stars: 5,
  },
  {
    text: "The professionalism and dedication of every staff member is exceptional. Our daughter has flourished since joining their residential home — she's more confident, happier, and developing every day.",
    author: 'Patricia O\'Sullivan',
    role: 'Mother of Resident Child',
    emoji: '👩',
    stars: 5,
  },
  {
    text: "As a referring social worker, I consistently recommend Zamab Care. Their person-centred approach, communication with families, and clinical oversight sets them apart from other providers.",
    author: 'Sinéad Kelly',
    role: 'Senior Social Worker, HSE',
    emoji: '👩‍💼',
    stars: 5,
  },
  {
    text: "The respite service gives us essential breaks knowing our child is in safe, experienced hands. The team always goes above and beyond — the consistency of care is truly remarkable.",
    author: 'Thomas & Aoife B.',
    role: 'Family Using Respite Services',
    emoji: '👨‍👩‍👧',
    stars: 5,
  },
];

export default function Testimonials() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [active, setActive] = useState(0);

  const prev = () => setActive(i => (i - 1 + testimonials.length) % testimonials.length);
  const next = () => setActive(i => (i + 1) % testimonials.length);

  return (
    <section id="testimonials" ref={ref} className="py-28 relative overflow-hidden" style={{
      background: 'linear-gradient(160deg, #1e0a47 0%, #0f172a 50%, #0d2b47 100%)'
    }}>
      {/* Decorative blobs */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] rounded-full opacity-10 pointer-events-none" style={{
        background: 'radial-gradient(circle, #9333ea 0%, transparent 70%)'
      }} />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full opacity-10 pointer-events-none" style={{
        background: 'radial-gradient(circle, #06b6d4 0%, transparent 70%)'
      }} />

      <div className="relative max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/15 rounded-full px-4 py-2 text-xs font-semibold text-purple-300 uppercase tracking-widest mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-purple-400 inline-block" />
            Testimonials
          </div>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-white mb-4">
            Voices of <span style={{
              background: 'linear-gradient(135deg, #c084fc, #22d3ee)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>Trust & Care</span>
          </h2>
          <p className="text-white/50 max-w-lg mx-auto">
            Real words from the families, professionals, and partners who experience Zamab Care first-hand.
          </p>
        </motion.div>

        {/* Main testimonial card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.2 }}
          className="relative"
        >
          <div className="bg-white/8 backdrop-blur-md border border-white/15 rounded-3xl p-10 lg:p-14 relative overflow-hidden">
            {/* Big quote mark */}
            <Quote className="absolute top-8 right-8 w-24 h-24 text-white/5" />

            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.4 }}
              >
                {/* Stars */}
                <div className="flex gap-1 mb-6">
                  {Array.from({ length: testimonials[active].stars }).map((_, i) => (
                    <span key={i} className="text-yellow-400 text-lg">★</span>
                  ))}
                </div>

                <p className="text-white/85 text-xl lg:text-2xl font-display italic leading-relaxed mb-10">
                  "{testimonials[active].text}"
                </p>

                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-600 to-violet-700 flex items-center justify-center text-2xl shadow-lg">
                    {testimonials[active].emoji}
                  </div>
                  <div>
                    <div className="font-semibold text-white">{testimonials[active].author}</div>
                    <div className="text-purple-300 text-sm">{testimonials[active].role}</div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-8">
            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${i === active ? 'w-8 bg-purple-400' : 'w-1.5 bg-white/25 hover:bg-white/40'}`}
                />
              ))}
            </div>

            {/* Arrows */}
            <div className="flex gap-3">
              <button
                onClick={prev}
                className="w-11 h-11 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 flex items-center justify-center text-white transition-all duration-200 hover:-translate-x-0.5"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={next}
                className="w-11 h-11 rounded-xl bg-gradient-to-br from-purple-600 to-violet-700 hover:from-purple-500 hover:to-violet-600 flex items-center justify-center text-white transition-all duration-200 hover:translate-x-0.5 shadow-lg"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
