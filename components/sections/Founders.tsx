'use client';

import { motion } from 'motion/react';
import { Code, Sparkles, Monitor, Smartphone, Search, Bot, Megaphone, Video, Layers, Hexagon } from 'lucide-react';

const founders = [
  {
    name: 'Pondara Suneel',
    role: 'Technology & Creative Systems',
    desc: 'Specialized in 2D animation, website development, app building, SEO, AI automation systems, AI agents, and modern digital technology solutions.',
    icon: <Code className="w-8 h-8 text-[#0066FF]" />,
    gradient: 'from-[#0066FF] to-[#0A2540]',
    delay: 0.2
  },
  {
    name: 'Himarika Sudha',
    role: 'Social Media & Creative Marketing',
    desc: 'Focused on social media handling, audience growth, social media advertising, video editing, content creativity, and brand engagement strategies.',
    icon: <Sparkles className="w-8 h-8 text-[#0066FF]" />,
    gradient: 'from-[#0A2540] to-[#0066FF]',
    delay: 0.4
  }
];

const showcaseItems = [
  { name: 'Website Development', icon: <Monitor className="w-5 h-5" /> },
  { name: 'App Development', icon: <Smartphone className="w-5 h-5" /> },
  { name: 'SEO Optimization', icon: <Search className="w-5 h-5" /> },
  { name: 'AI Automation Agents', icon: <Bot className="w-5 h-5" /> },
  { name: 'Digital Marketing', icon: <Megaphone className="w-5 h-5" /> },
  { name: 'Video Editing', icon: <Video className="w-5 h-5" /> },
  { name: '2D Animation', icon: <Layers className="w-5 h-5" /> },
];

export default function Founders() {
  return (
    <section id="founders" className="relative py-24 px-6 overflow-hidden bg-gradient-to-b from-white via-[#F8F9FA] to-white">
      {/* Background Lighting & Overlays */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#0066FF]/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#0A2540]/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[800px] mesh-bg opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16 text-balance">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 text-[#0066FF] font-semibold uppercase tracking-wider text-sm mb-4"
          >
            Leadership
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-[#0A2540] mb-6"
          >
            Meet The <span className="text-gradient">Founders</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-[#0A2540]/70 max-w-2xl mx-auto font-medium"
          >
            The creative minds building HERON Digital Marketing.
          </motion.p>
        </div>

        {/* Founders Cards */}
        <div className="grid md:grid-cols-2 gap-8 mb-24 max-w-5xl mx-auto">
          {founders.map((founder, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: founder.delay, duration: 0.8 }}
              className="group relative rounded-[2rem] glass-panel p-8 md:p-10 border border-white/60 hover:border-[#0066FF]/30 transition-all duration-500 shadow-xl hover:shadow-[0_20px_60px_rgba(0,102,255,0.1)] flex flex-col items-center text-center overflow-hidden"
            >
              {/* Inner ambient glow */}
              <div className="absolute inset-0 bg-gradient-to-tr from-white/40 to-transparent pointer-events-none" />
              
              {/* Abstract Avatar Representation */}
              <div className="relative w-32 h-32 mb-8 flex items-center justify-center">
                <motion.div 
                  className={`absolute inset-0 rounded-full bg-gradient-to-tr ${founder.gradient} opacity-20 blur-xl group-hover:opacity-40 group-hover:scale-125 transition-all duration-500`} 
                />
                <div className="absolute inset-2 rounded-full border border-[#0066FF]/20 group-hover:border-[#0066FF]/50 transition-colors duration-500" />
                <div className="absolute inset-4 rounded-full border border-dashed border-[#0066FF]/30 animate-[spin_20s_linear_infinite]" />
                <div className="w-16 h-16 rounded-full bg-white shadow-xl flex items-center justify-center z-10 relative">
                  {founder.icon}
                </div>
              </div>

              <h3 className="text-2xl font-bold text-[#0A2540] mb-2">{founder.name}</h3>
              <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#0066FF]/10 text-[#0066FF] text-xs font-bold uppercase tracking-widest mb-6 border border-[#0066FF]/10">
                {founder.role}
              </div>
              <p className="text-[#0A2540]/70 leading-relaxed font-medium relative z-10">
                {founder.desc}
              </p>

              {/* Decorative Corner Elements */}
              <Hexagon className="absolute -bottom-4 -right-4 w-24 h-24 text-[#0066FF] opacity-[0.03] rotate-12 pointer-events-none group-hover:opacity-[0.08] transition-opacity" />
            </motion.div>
          ))}
        </div>

        {/* Bottom Showcase - Floating UI Cards */}
        <div className="relative">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center text-sm font-bold text-[#0A2540]/40 uppercase tracking-widest mb-10"
          >
            Core Competencies
          </motion.div>
          
          <div className="flex flex-wrap justify-center gap-4 lg:gap-6 max-w-6xl mx-auto">
            {showcaseItems.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                animate={{ y: [0, -8, 0] }}
                transition={{ 
                  duration: 4 + (idx % 3), 
                  repeat: Infinity, 
                  ease: "easeInOut",
                  delay: idx * 0.1 // initial entrance delay
                }}
                className="relative group"
              >
                {/* Neon Glow under each card */}
                <div className="absolute inset-0 bg-[#0066FF] blur-md opacity-0 group-hover:opacity-20 transition-opacity rounded-2xl" />
                
                <div className="relative flex items-center gap-3 px-6 py-4 glass-card rounded-2xl border border-white/80 shadow-md group-hover:border-[#0066FF]/40 group-hover:shadow-[0_8px_30px_rgba(0,102,255,0.12)] transition-all bg-white/70">
                  <div className="text-[#0066FF]">
                    {item.icon}
                  </div>
                  <span className="font-semibold text-[#0A2540] text-sm">
                    {item.name}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Cinematic lighting bar */}
          <div className="absolute top-1/2 left-[10%] right-[10%] h-[1px] bg-gradient-to-r from-transparent via-[#0066FF]/20 to-transparent -z-10" />
        </div>
      </div>
    </section>
  );
}
