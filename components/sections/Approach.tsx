'use client';

import { motion } from 'motion/react';
import { Search, Compass, Zap, Activity, TrendingUp } from 'lucide-react';
import clsx from 'clsx';

const processSteps = [
  { num: '01', title: 'Discover', icon: <Search className="w-6 h-6" />, desc: 'In-depth analysis of your brand, market, and technological gaps.' },
  { num: '02', title: 'Strategize', icon: <Compass className="w-6 h-6" />, desc: 'Architecting custom digital roadmaps and AI-driven blueprints.' },
  { num: '03', title: 'Execute', icon: <Zap className="w-6 h-6" />, desc: 'Agile development, premium content creation, and campaign launch.' },
  { num: '04', title: 'Optimize', icon: <Activity className="w-6 h-6" />, desc: 'Data-backed refinements and continuous performance scaling.' },
  { num: '05', title: 'Grow', icon: <TrendingUp className="w-6 h-6" />, desc: 'Achieving exponential ROI and expanding market dominance.' },
];

export default function Approach() {
  return (
    <section id="approach" className="relative py-24 px-6 overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-[#0066FF]/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#0A2540]/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 text-[#0066FF] font-semibold uppercase tracking-wider text-sm mb-4"
          >
            Methodology
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-[#0A2540] mb-6"
          >
            ushadev digital marketing <span className="text-gradient">process</span>
          </motion.h2>
        </div>

        <div className="relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden lg:block absolute top-[60px] left-[10%] right-[10%] h-[2px] bg-gradient-to-r from-transparent via-[#0066FF]/20 to-transparent" />
          
          <div className="grid lg:grid-cols-5 gap-8 lg:gap-4 relative z-10">
            {processSteps.map((step, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15, duration: 0.6 }}
                className="flex flex-row lg:flex-col items-center gap-6 lg:gap-8 relative"
              >
                {/* Visual Icon Node */}
                <div className="relative shrink-0">
                  <div className="w-[80px] h-[80px] lg:w-[120px] lg:h-[120px] rounded-full glass-card border-none bg-white/60 shadow-[0_8px_30px_rgb(0,102,255,0.08)] flex items-center justify-center relative z-10 group hover:scale-110 transition-transform duration-500 cursor-default">
                    {/* Inner glowing ring */}
                    <div className="absolute inset-2 rounded-full border border-[#0066FF]/20 group-hover:border-[#0066FF]/60 transition-colors" />
                    
                    {/* Expanding ping effect */}
                    <div className="absolute inset-0 rounded-full bg-[#0066FF]/5 animate-ping opacity-75" style={{ animationDuration: '3s', animationDelay: `${idx * 0.5}s` }} />
                    
                    <div className="text-[#0066FF] group-hover:text-[#0A2540] transition-colors">
                      {step.icon}
                    </div>
                  </div>
                  {/* Timeline connector for mobile (vertical) */}
                  {idx !== processSteps.length - 1 && (
                    <div className="lg:hidden absolute top-full left-1/2 -translate-x-1/2 w-[2px] h-[40px] bg-gradient-to-b from-[#0066FF]/20 to-transparent" />
                  )}
                </div>

                {/* Content */}
                <div className="lg:text-center">
                  <div className="text-4xl font-extrabold text-[#0A2540]/5 mb-2 lg:mb-4 tracking-tighter">
                    {step.num}
                  </div>
                  <h3 className="text-xl font-bold text-[#0A2540] mb-2">{step.title}</h3>
                  <p className="text-sm text-[#0A2540]/60 leading-relaxed font-medium">
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
