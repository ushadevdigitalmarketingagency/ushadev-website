'use client';

import { motion } from 'motion/react';
import { CheckCircle2, TrendingUp, Sparkles, Code2, Users } from 'lucide-react';

const reasons = [
  { icon: <TrendingUp />, title: 'Affordable Premium Quality', desc: 'Enterprise-grade solutions scaled for ambitious startups without the exorbitant agency fees.' },
  { icon: <CheckCircle2 />, title: 'Transparent Process', desc: 'No black boxes. Full visibility into our methodologies, progress, and performance metrics.' },
  { icon: <Sparkles />, title: 'Latest AI Tools', desc: 'Leveraging cutting-edge artificial intelligence to automate, optimize, and outpace the competition.' },
  { icon: <Code2 />, title: 'Creative + Technical', desc: 'Where beautiful aesthetic design meets rigorous software engineering and data science.' },
  { icon: <Users />, title: 'Client-First Mindset', desc: 'We operate as an extension of your team, deeply invested in your long-term success.' },
];

export default function WhyChooseUs() {
  return (
    <section id="whyus" className="relative py-24 px-6 overflow-hidden bg-[#0A2540] text-white">
      {/* Premium Dark Glass Background Effect */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-overlay" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A2540] via-[#0A2540]/90 to-[#0A2540]" />
      
      {/* Glowing Accents */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#0066FF] rounded-full blur-[150px] opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 text-[#0066FF] font-semibold uppercase tracking-wider text-sm mb-4">
              <span className="w-8 h-[2px] bg-[#0066FF]"></span>
              Why Choose USHADEV
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              The Startup Advantage in an <span className="text-[#0066FF]">Enterprise World</span>
            </h2>
            <p className="text-lg text-white/60 leading-relaxed mb-10">
              We bridge the gap between high-end digital agencies and accessible pricing. By utilizing advanced AI tech stacks, we deliver superior results faster.
            </p>

            <div className="flex flex-col gap-5">
              {reasons.map((reason, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1, duration: 0.5 }}
                  className="flex items-start gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors backdrop-blur-md"
                >
                  <div className="mt-1 text-[#0066FF]">
                    {reason.icon}
                  </div>
                  <div>
                    <h4 className="text-lg font-bold mb-1">{reason.title}</h4>
                    <p className="text-sm text-white/60 leading-relaxed">{reason.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative h-[600px] rounded-3xl border border-white/10 overflow-hidden bg-gradient-to-br from-white/10 to-transparent backdrop-blur-xl p-8 hidden md:flex flex-col shadow-2xl"
          >
             <div className="flex justify-between items-center mb-8 border-b border-white/10 pb-4">
               <div className="text-sm font-medium text-white/60 uppercase tracking-widest">Growth Trajectory</div>
               <div className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-xs font-bold font-mono">+245% YTD</div>
             </div>

             {/* Fake abstract chart using gradients */}
             <div className="flex-1 relative flex items-end justify-between gap-4">
                {[40, 55, 45, 70, 60, 85, 100].map((height, i) => (
                  <motion.div 
                    key={i}
                    initial={{ height: 0 }}
                    whileInView={{ height: `${height}%` }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 + (i * 0.1), duration: 0.8, type: 'spring' }}
                    className="w-full bg-gradient-to-t from-[#0066FF]/20 to-[#0066FF] rounded-t-sm relative group"
                  >
                     <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-full mb-2 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap bg-white text-[#0A2540] text-xs font-bold py-1 px-2 rounded">Month {i+1}</div>
                     <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </motion.div>
                ))}
             </div>

             <div className="mt-8 p-6 bg-black/40 rounded-2xl border border-white/5 flex items-center justify-between">
                <div>
                  <div className="text-sm text-white/50 mb-1">Total Conversions</div>
                  <div className="text-3xl font-bold">12,482</div>
                </div>
                <div className="w-12 h-12 rounded-full bg-[#0066FF]/20 flex items-center justify-center">
                  <TrendingUp className="text-[#0066FF]" />
                </div>
             </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
