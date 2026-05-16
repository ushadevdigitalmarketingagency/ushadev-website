'use client';

import { motion } from 'motion/react';
import { Target, Eye, ShieldCheck } from 'lucide-react';
import Image from 'next/image';

const aboutCards = [
  {
    icon: <Target className="w-8 h-8 text-[#0066FF]" />,
    title: 'Mission',
    description: 'To empower businesses with cutting-edge digital solutions, merging creative marketing with AI-driven technology to achieve exponential growth.',
    delay: 0.2
  },
  {
    icon: <Eye className="w-8 h-8 text-[#0066FF]" />,
    title: 'Vision',
    description: 'To be the global leader in digital transformation, creating intelligent, scalable, and beautifully crafted experiences for the modern web.',
    delay: 0.4
  },
  {
    icon: <ShieldCheck className="w-8 h-8 text-[#0066FF]" />,
    title: 'Core Values',
    description: 'Innovation, Transparency, Client Success, and Engineering Excellence. We build for the future with a relentless focus on quality.',
    delay: 0.6
  }
];

export default function About() {
  return (
    <section id="about" className="relative py-24 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="flex flex-col gap-6"
          >
            <div className="inline-flex items-center gap-2 text-[#0066FF] font-semibold uppercase tracking-wider text-sm mb-2">
              <span className="w-8 h-[2px] bg-[#0066FF]"></span>
              About USHADEV
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#0A2540] leading-[1.1] tracking-tight">
              A New Breed of Digital <br className="hidden sm:block" />
              <span className="text-gradient">Agency</span>
            </h2>
            <p className="text-xl text-[#0A2540]/70 leading-relaxed max-w-lg mb-6 font-medium">
              We operate at the intersection of imagination and logic. By leveraging artificial intelligence and modern frameworks, we architect digital ecosystems that not just function, but dominate.
            </p>

            <div className="flex flex-col gap-5 relative z-10">
              {aboutCards.map((card, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: card.delay }}
                  className="glass-card p-6 md:p-8 rounded-[2rem] flex gap-6 items-start group hover:bg-white/80 border border-white/60 hover:border-[#0066FF]/30 transition-all shadow-sm hover:shadow-[0_10px_40px_rgba(0,102,255,0.1)] relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#0066FF]/[0.03] to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                  <div className="w-14 h-14 shrink-0 bg-white rounded-2xl shadow-md border border-[#0A2540]/5 flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
                    {card.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-[#0A2540] mb-2 tracking-tight group-hover:text-[#0066FF] transition-colors">{card.title}</h3>
                    <p className="text-[#0A2540]/75 leading-relaxed text-sm md:text-base font-medium">{card.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Visual Side */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1 }}
            className="relative h-[650px] lg:h-[800px] w-full flex items-center justify-center hidden lg:flex perspective-[1200px]"
          >
            {/* Background elements */}
            <div className="absolute inset-0 bg-gradient-to-tr from-[#0066FF]/5 to-transparent rounded-full blur-[100px]" />
            <div className="absolute bg-[#0066FF]/10 w-[400px] h-[400px] rounded-full blur-[80px] -z-10 animate-pulse" />
            
            {/* Floating UI Elements */}
            <motion.div 
              animate={{ y: [-20, 20, -20], rotateY: [-5, 5, -5], rotateX: [5, -5, 5] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-[8%] right-[2%] w-[340px] rounded-[2rem] overflow-hidden glass-panel shadow-[0_20px_60px_-15px_rgba(0,102,255,0.3)] border border-white/80 z-20 backdrop-blur-2xl group hover:scale-[1.03] transition-transform duration-500"
              style={{ transformStyle: 'preserve-3d' }}
            >
              <div className="h-48 relative">
                <Image 
                  src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600&auto=format&fit=crop" 
                  alt="Dashboard Data" 
                  fill 
                  className="object-cover opacity-90 group-hover:scale-110 group-hover:rotate-1 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A2540] via-[#0A2540]/40 to-transparent opacity-90" />
                <div className="absolute bottom-5 left-5 right-5 flex justify-between items-end">
                  <div className="text-white">
                    <p className="text-sm font-semibold text-[#00bfff] mb-1 tracking-wider uppercase">Growth Rate</p>
                    <p className="text-4xl font-black bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70">+145%</p>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-[#0066FF] flex items-center justify-center shadow-lg transform group-hover:rotate-12 transition-transform">
                    <Target className="w-5 h-5 text-white" />
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div 
              animate={{ y: [25, -25, 25], rotateY: [8, -8, 8], rotateX: [-5, 5, -5] }}
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-[10%] left-[-5%] w-[320px] rounded-[2rem] overflow-hidden glass-panel shadow-[0_30px_60px_-15px_rgba(10,37,64,0.25)] border border-white/80 z-30 backdrop-blur-2xl group hover:scale-[1.03] transition-transform duration-500"
              style={{ transformStyle: 'preserve-3d' }}
            >
              <div className="p-7 bg-white/50 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[#0066FF]/10 to-transparent rounded-bl-full" />
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-[#0A2540] to-[#1a3a5a] flex items-center justify-center shadow-xl">
                     <ShieldCheck className="w-7 h-7 text-[#00bfff]" />
                  </div>
                  <div>
                    <p className="text-base font-extrabold text-[#0A2540] tracking-tight">AI Driven SEO</p>
                    <p className="text-sm font-semibold text-[#0066FF]">Maximum Visibility</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-xs font-bold text-[#0A2540]/60 mb-1.5 uppercase"><span>Visibility</span> <span>98%</span></div>
                    <div className="h-2.5 w-full bg-black/5 rounded-full overflow-hidden shadow-inner">
                      <motion.div animate={{ width: ["0%", "98%"] }} transition={{ duration: 2, ease: "easeOut" }} className="h-full bg-gradient-to-r from-[#0066FF] to-[#00bfff] relative">
                         <div className="absolute inset-0 bg-white/20 w-1/2 -skew-x-12 translate-x-full animate-shimmer" />
                      </motion.div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs font-bold text-[#0A2540]/60 mb-1.5 uppercase"><span>Traffic</span> <span>85%</span></div>
                    <div className="h-2.5 w-full bg-black/5 rounded-full overflow-hidden shadow-inner">
                      <motion.div animate={{ width: ["0%", "85%"] }} transition={{ duration: 2, ease: "easeOut", delay: 0.2 }} className="h-full bg-gradient-to-r from-[#0A2540] to-[#1a3a5a] relative">
                        <div className="absolute inset-0 bg-white/20 w-1/2 -skew-x-12 translate-x-full animate-shimmer" />
                      </motion.div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div 
              animate={{ scale: [0.95, 1.05, 0.95], y: [-8, 8, -8] }}
              transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[260px] h-[260px] rounded-full border border-white/60 bg-white/30 backdrop-blur-3xl z-10 flex items-center justify-center p-5 shadow-[0_0_80px_rgba(0,102,255,0.2)]"
            >
              <div className="w-full h-full rounded-full border border-white/80 flex items-center justify-center bg-gradient-to-tr from-white/60 to-white/20 relative overflow-hidden shadow-inner group">
                 <div className="absolute inset-0 bg-gradient-to-tr from-[#0066FF]/20 to-[#0A2540]/20 mix-blend-overlay group-hover:opacity-50 transition-opacity duration-500" />
                 <Image 
                  src="https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=400&auto=format&fit=crop" 
                  alt="AI Network" 
                  fill 
                  className="object-cover opacity-50 mix-blend-overlay scale-110 group-hover:scale-125 group-hover:rotate-6 transition-transform duration-1000"
                  referrerPolicy="no-referrer"
                />
                <div className="relative text-center z-10 flex flex-col items-center justify-center">
                   <p className="text-6xl font-black text-[#0A2540] tracking-tighter drop-shadow-md">AI</p>
                   <p className="text-sm font-extrabold text-[#0066FF] tracking-widest uppercase mt-1 bg-white/80 px-3 py-1 rounded-full shadow-sm backdrop-blur-md">Powered</p>
                </div>
              </div>
            </motion.div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}
