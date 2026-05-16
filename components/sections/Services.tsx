'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import { 
  Monitor, Smartphone, Share2, PenTool, 
  Search, Cpu, Video, Palette
} from 'lucide-react';

const services = [
  {
    title: 'Website Development',
    description: 'Ultra-fast, scalable, and beautifully designed web applications tailored to your enterprise.',
    icon: <Monitor className="w-6 h-6" />,
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop'
  },
  {
    title: 'Application Development',
    description: 'Native and cross-platform mobile experiences putting your business in users pockets.',
    icon: <Smartphone className="w-6 h-6" />,
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=800&auto=format&fit=crop'
  },
  {
    title: 'Social Media Handling',
    description: 'Data-driven social strategies and community growth management.',
    icon: <Share2 className="w-6 h-6" />,
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=800&auto=format&fit=crop'
  },
  {
    title: 'Social Media Content',
    description: 'High-end aesthetic content production including reels, posts, and visual storytelling.',
    icon: <PenTool className="w-6 h-6" />,
    image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=800&auto=format&fit=crop'
  },
  {
    title: 'SEO Optimization',
    description: 'Advanced organic growth frameworks to dominate search rankings.',
    icon: <Search className="w-6 h-6" />,
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop'
  },
  {
    title: 'AI Automation Systems',
    description: 'Intelligent workflows, smart chatbots, and AI agents transforming operations.',
    icon: <Cpu className="w-6 h-6" />,
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=800&auto=format&fit=crop'
  },
  {
    title: 'Video Editing',
    description: 'Cinematic post-production, color grading, and dynamic cuts for maximum engagement.',
    icon: <Video className="w-6 h-6" />,
    image: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?q=80&w=800&auto=format&fit=crop'
  },
  {
    title: 'Architectural & 2D Work',
    description: 'Modern 3D architectural renders and premium 2D motion graphics.',
    icon: <Palette className="w-6 h-6" />,
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop'
  }
];

export default function Services() {
  return (
    <section id="services" className="relative py-24 px-6 overflow-hidden bg-[#F8F9FA]/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 text-[#0066FF] font-semibold uppercase tracking-wider text-sm mb-4"
          >
            Our Capabilities
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-[#0A2540] mb-6"
          >
            Engineering <span className="text-gradient">Growth</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-[#0A2540]/70 max-w-2xl mx-auto"
          >
            Comprehensive digital services designed to elevate your brand to the next paradigm.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              className="group relative h-[380px] rounded-3xl overflow-hidden glass-panel border border-white/60 hover:border-[#0066FF]/40 transition-all duration-300 shadow-lg hover:shadow-[0_0_40px_rgba(0,102,255,0.15)] flex flex-col"
            >
              {/* Image Section */}
              <div className="relative h-48 w-full overflow-hidden">
                <div className="absolute inset-0 bg-[#0A2540]/20 z-10 group-hover:bg-transparent transition-colors duration-500" />
                <Image 
                  src={service.image} 
                  alt={service.title} 
                  fill 
                  className="object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
                  referrerPolicy="no-referrer"
                />
                
                {/* Icon Badge */}
                <div className="absolute bottom-[-20px] right-6 w-12 h-12 bg-white rounded-2xl shadow-xl z-20 flex items-center justify-center text-[#0066FF] border border-white/50 backdrop-blur-md">
                  {service.icon}
                </div>
              </div>

              {/* Content Section */}
              <div className="p-6 flex-1 flex flex-col bg-gradient-to-b from-white/80 to-white/40">
                <h3 className="text-xl font-bold text-[#0A2540] mb-3 group-hover:text-[#0066FF] transition-colors">{service.title}</h3>
                <p className="text-sm text-[#0A2540]/70 leading-relaxed">
                  {service.description}
                </p>
                <div className="mt-auto">
                  <span className="text-xs font-bold text-[#0066FF] uppercase tracking-wider flex items-center gap-1 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all">
                    Learn More <span className="text-lg leading-none">&rsaquo;</span>
                  </span>
                </div>
              </div>

              {/* Hover Glow Effect */}
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-[#0066FF]/20 rounded-3xl pointer-events-none transition-colors duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
