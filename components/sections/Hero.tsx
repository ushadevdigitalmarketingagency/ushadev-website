'use client';

import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, Sparkles, Code, TrendingUp, Cpu, Database, Network } from 'lucide-react';
import { useEffect, useState, useRef } from 'react';

const Particles = () => {
  const [mounted, setMounted] = useState(false);
  const [particles, setParticles] = useState<any[]>([]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
    setParticles(
      Array.from({ length: 25 }).map(() => ({
        top: Math.random() * 100,
        left: Math.random() * 100,
        yPoints: [Math.random() * 100 - 50, Math.random() * -100 - 50, Math.random() * 100 - 50],
        xPoints: [Math.random() * 100 - 50, Math.random() * 100 - 50, Math.random() * -100 - 50],
        scalePoint: Math.random() * 1.5 + 0.5,
        duration: Math.random() * 10 + 10,
        delay: Math.random() * 10,
      }))
    );
  }, []);

  if (!mounted) return null;

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p, i) => (
        <motion.div
          key={i}
          animate={{
            y: p.yPoints,
            x: p.xPoints,
            opacity: [0, 0.6, 0],
            scale: [0, p.scalePoint, 0],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            ease: 'linear',
            delay: p.delay,
          }}
          className="absolute w-1.5 h-1.5 bg-[#0066FF]/60 rounded-full"
          style={{
            top: `${p.top}%`,
            left: `${p.left}%`,
            boxShadow: '0 0 12px 2px rgba(0, 102, 255, 0.4)',
          }}
        />
      ))}
    </div>
  );
};

export default function Hero() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, 300]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -250]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const y4 = useTransform(scrollYProgress, [0, 1], [0, -150]);

  return (
    <section ref={containerRef} id="hero" className="relative min-h-[100vh] flex items-center justify-center pt-24 pb-12 px-6 overflow-hidden">
      
      {/* Dynamic Background Elements */}
      <motion.div 
        animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        style={{ y: y1 }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#0066FF] rounded-full blur-[140px] pointer-events-none" 
      />
      <motion.div 
        animate={{ scale: [1, 1.3, 1], x: [0, 100, 0], opacity: [0.1, 0.15, 0.1] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        style={{ y: y2 }}
        className="absolute top-1/4 -right-[10%] w-[600px] h-[600px] bg-[#0A2540] rounded-full blur-[120px] pointer-events-none" 
      />
      <motion.div 
        animate={{ scale: [1, 1.4, 1], x: [0, -100, 0], opacity: [0.05, 0.1, 0.05] }}
        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut", delay: 4 }}
        style={{ y: y3 }}
        className="absolute bottom-1/4 -left-[10%] w-[500px] h-[500px] bg-[#00bfff] rounded-full blur-[100px] pointer-events-none" 
      />

      <Particles />

      {/* Floating Elements */}
      <motion.div 
        animate={{ y: [0, -25, 0], rotate: [0, 10, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        style={{ y: y1 }}
        className="absolute top-1/4 left-[10%] hidden xl:flex items-center justify-center w-20 h-20 rounded-3xl glass-card text-[#0066FF] border border-white/40 shadow-[0_10px_40px_rgba(0,102,255,0.15)] backdrop-blur-xl"
      >
        <Sparkles size={32} />
      </motion.div>
      
      <motion.div 
        animate={{ y: [0, 30, 0], rotate: [0, -15, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        style={{ y: y4 }}
        className="absolute bottom-1/4 right-[10%] hidden xl:flex items-center justify-center w-20 h-20 rounded-3xl glass-card text-[#0A2540] border border-white/40 shadow-[0_10px_40px_rgba(10,37,64,0.1)] backdrop-blur-xl"
      >
        <Code size={32} />
      </motion.div>
      
      <motion.div 
        animate={{ y: [0, -20, 0], rotate: [0, 5, 0], scale: [1, 1.05, 1] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        style={{ y: y2 }}
        className="absolute top-1/3 right-[15%] hidden lg:flex items-center justify-center w-16 h-16 rounded-2xl glass-card text-[#0066FF] border border-white/50 backdrop-blur-lg"
      >
        <TrendingUp size={28} />
      </motion.div>

      <motion.div 
        animate={{ y: [0, 15, 0], rotate: [0, -8, 0], scale: [1, 1.1, 1] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 3 }}
        style={{ y: y3 }}
        className="absolute bottom-1/3 left-[15%] hidden lg:flex items-center justify-center w-14 h-14 rounded-2xl glass-card text-[#00bfff] border border-white/50 backdrop-blur-lg shadow-lg"
      >
        <Cpu size={24} />
      </motion.div>

      <motion.div 
        animate={{ y: [0, -10, 0], x: [0, 15, 0] }}
        transition={{ duration: 13, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        style={{ y: y1 }}
        className="absolute top-1/2 left-[5%] hidden 2xl:flex items-center justify-center w-12 h-12 rounded-xl glass-card text-white/40 backdrop-blur-sm"
      >
        <Network size={20} className="text-[#0A2540]/40" />
      </motion.div>

      <div className="max-w-5xl mx-auto w-full relative z-10 perspective-[1000px]">
        <motion.div
          initial={{ opacity: 0, y: 50, rotateX: 10 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="glass-panel rounded-[2.5rem] p-8 md:p-16 text-center shadow-[0_30px_100px_-20px_rgba(0,102,255,0.25)] relative overflow-hidden backdrop-blur-2xl border border-white/80"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Holographic Overlays */}
          <div className="absolute inset-0 bg-gradient-to-tr from-white/60 via-transparent to-white/40 pointer-events-none" />
          <motion.div 
            animate={{ 
              backgroundPosition: ['0% 0%', '100% 100%'],
              opacity: [0.3, 0.5, 0.3]
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 bg-[linear-gradient(45deg,rgba(0,102,255,0.05)_25%,transparent_25%,transparent_50%,rgba(0,102,255,0.05)_50%,rgba(0,102,255,0.05)_75%,transparent_75%,transparent)] bg-[length:40px_40px] pointer-events-none mix-blend-overlay"
          />
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent pointer-events-none" />
          <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent pointer-events-none" />
          
          <div className="relative z-10 flex flex-col items-center">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8, type: "spring" }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/60 bg-white/70 text-[#0066FF] text-sm font-bold tracking-wide uppercase mb-10 shadow-[0_4px_20px_rgba(0,102,255,0.1)] backdrop-blur-md relative overflow-hidden group"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
              <Sparkles size={16} className="relative z-10" />
              <span className="relative z-10">AI-Powered Digital Agency</span>
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="text-5xl md:text-7xl font-extrabold tracking-tight text-[#0A2540] leading-[1.1] mb-8"
            >
              Modern Digital Marketing <br className="hidden md:block" />
              <span className="text-gradient relative inline-block">
                &amp; Technology Company
                <motion.span 
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -inset-1 bg-gradient-to-r from-[#0066FF]/20 to-transparent blur-xl -z-10"
                />
              </span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.8 }}
              className="text-lg md:text-xl text-[#0A2540]/75 max-w-2xl mx-auto mb-12 leading-relaxed font-medium"
            >
              ushadev helps businesses scale through powerful digital strategies, modern technology, AI-driven automation, and creative execution.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.8 }}
              className="flex flex-col sm:flex-row items-center gap-5 w-full sm:w-auto"
            >
              <a 
                href="#services" 
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#0066FF] text-white font-bold text-lg hover:bg-[#0052cc] hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2 shadow-[0_8px_30px_rgb(0,102,255,0.3)] hover:shadow-[0_12px_40px_rgb(0,102,255,0.4)] relative overflow-hidden group"
              >
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                <span className="relative z-10 flex items-center gap-2">
                  Explore Services
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </span>
              </a>
              <a 
                href="#contact" 
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-white/80 text-[#0A2540] border border-white/60 font-bold text-lg hover:bg-white hover:scale-105 active:scale-95 transition-all flex items-center justify-center shadow-md backdrop-blur-md hover:shadow-xl"
              >
                Book a Consultation
              </a>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
