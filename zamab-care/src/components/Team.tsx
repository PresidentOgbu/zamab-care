import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, Mail } from 'lucide-react';
import jacquieImg from '../assets/jacqie.jpg';
import luciusImg from '../assets/lucius oraifo.jpg';
import isabelImg from '../assets/isabel.jpeg';

type TeamMember = {
  name: string;
  role: string;
  specialty: string;
  bio: string;
  gradient: string;
  image?: string;
  initials?: string;
};

const team: TeamMember[] = [
  {
    name: 'Queen Soyemi',
    role: 'MD / CEO',
    specialty: 'Leadership',
    bio: 'Leading Zamab Care\'s vision for safe, compassionate residential and respite services for children and families.',
    gradient: 'from-amber-500 to-orange-700',
    initials: 'QS',
  },
  {
    name: 'Jacquie Cotter',
    role: 'Director of Services',
    specialty: 'Service delivery',
    bio: 'Oversees care quality, safeguarding, and how our homes support each child\'s plan and outcomes.',
    gradient: 'from-cyan-500 to-blue-700',
    image: jacquieImg,
  },
  {
    name: 'Lucius Oriaifo',
    role: 'Operations Manager',
    specialty: 'Operations & referrals',
    bio: 'Coordinates day-to-day operations, referrals, and standards across Longfield House and our wider services.',
    gradient: 'from-purple-500 to-violet-700',
    image: luciusImg,
  },
  {
    name: 'Isabelle Danes',
    role: 'HR',
    specialty: 'People & culture',
    bio: 'Supports recruitment, training, and a positive workplace so our teams can focus on great care.',
    gradient: 'from-emerald-500 to-teal-700',
    image: isabelImg,
  },
];

export default function Team() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="team" ref={ref} className="py-28 bg-gradient-to-b from-purple-50/50 to-white relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-purple-100/40 translate-x-1/2 translate-y-1/2 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <div className="section-tag mx-auto mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-purple-500 inline-block" />
            Our team
          </div>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-purple-950 mb-5">
            Meet Our <span className="gradient-text">Dedicated Team</span>
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto leading-relaxed">
            Passionate leaders and professionals united by a commitment to outstanding care for every child in our homes.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map(({ name, role, specialty, gradient, bio, image, initials }, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="group bg-white rounded-3xl p-6 border border-purple-100/60 card-lift shadow-sm hover:shadow-xl hover:shadow-purple-100/50"
            >
              <div className="relative mb-5">
                {image ? (
                  <img
                    src={image}
                    alt={`${name}, ${role}`}
                    className="w-20 h-20 rounded-2xl object-cover shadow-lg"
                  />
                ) : (
                  <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${gradient} flex items-center justify-center text-lg font-bold text-white shadow-lg tracking-tight`}>
                    {initials}
                  </div>
                )}
                <div className="absolute -bottom-2 -right-2 w-6 h-6 rounded-full bg-emerald-400 border-2 border-white flex items-center justify-center">
                  <span className="text-[8px] text-white font-bold">✓</span>
                </div>
              </div>

              <h3 className="font-display font-bold text-lg text-purple-950 mb-0.5">{name}</h3>
              <div className={`text-sm font-semibold bg-gradient-to-r ${gradient} bg-clip-text text-transparent mb-1`}>{role}</div>
              <div className="text-xs text-gray-400 mb-3 font-medium">{specialty}</div>
              <p className="text-gray-500 text-xs leading-relaxed mb-5">{bio}</p>

              <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <button type="button" className="w-8 h-8 rounded-lg bg-purple-50 hover:bg-purple-100 flex items-center justify-center transition-colors">
                  <ExternalLink className="w-3.5 h-3.5 text-purple-600" />
                </button>
                <button type="button" className="w-8 h-8 rounded-lg bg-cyan-50 hover:bg-cyan-100 flex items-center justify-center transition-colors">
                  <Mail className="w-3.5 h-3.5 text-cyan-600" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
          className="mt-14 text-center"
        >
          <p className="text-gray-500 mb-4">Interested in joining our caring team?</p>
          <Link to="/careers" className="btn-outline-custom text-sm inline-flex items-center gap-2">
            View career opportunities →
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
