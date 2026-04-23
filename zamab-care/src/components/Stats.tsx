import { motion, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';

const stats = [
  { value: 10, suffix: '+', label: 'Areas in every Respite Support Plan', icon: '📋', color: 'from-purple-500 to-purple-700' },
  { value: 6, suffix: '', label: 'Values that shape our service', icon: '❤️', color: 'from-violet-500 to-purple-600' },
  { value: 1, suffix: '', label: 'Purpose-designed respite home', icon: '🏠', color: 'from-cyan-500 to-blue-600' },
  { value: 4, suffix: '', label: 'Guiding principles', icon: '✨', color: 'from-emerald-500 to-teal-600' },
];

function Counter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    const duration = 1800;
    const start = Date.now();
    const tick = () => {
      const elapsed = Date.now() - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [inView, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {count}{suffix}
    </span>
  );
}

export default function Stats() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section ref={ref} className="py-20 bg-gradient-to-br from-purple-950 via-purple-900 to-indigo-950 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10" style={{
        backgroundImage: 'radial-gradient(circle at 25% 50%, rgba(147,51,234,0.8) 0%, transparent 50%), radial-gradient(circle at 75% 50%, rgba(6,182,212,0.6) 0%, transparent 50%)'
      }} />
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: `linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)`,
        backgroundSize: '40px 40px'
      }} />

      <div className="relative max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-purple-300 text-sm font-semibold uppercase tracking-widest">Longfield House</p>
          <h2 className="font-display text-4xl font-bold text-white mt-2">Care in numbers</h2>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map(({ value, suffix, label, icon, color }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="relative group"
            >
              <div className="bg-white/8 backdrop-blur-sm border border-white/10 rounded-2xl p-8 text-center hover:bg-white/12 transition-all duration-300 hover:-translate-y-1">
                {/* Icon */}
                <div className={`w-14 h-14 mx-auto mb-4 rounded-2xl bg-gradient-to-br ${color} flex items-center justify-center text-2xl shadow-lg`}>
                  {icon}
                </div>
                {/* Number */}
                <div className="text-4xl font-bold text-white font-display mb-1">
                  <Counter target={value} suffix={suffix} />
                </div>
                <div className="text-purple-300 text-sm font-medium">{label}</div>
                
                {/* Hover line */}
                <div className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 w-0 group-hover:w-1/2 transition-all duration-500 rounded-full bg-gradient-to-r ${color}`} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
