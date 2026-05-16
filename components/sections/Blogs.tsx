'use client';

import { motion } from 'motion/react';
import { ArrowRight, Calendar, User, Clock } from 'lucide-react';
import Image from 'next/image';

const blogs = [
  {
    title: "10 SEO Strategies to Dominate Local Search in 2026",
    excerpt: "Discover the latest algorithm updates and how local businesses in Andhra Pradesh can leverage them for maximum visibility.",
    category: "SEO",
    author: "Marketing Team",
    date: "May 12, 2026",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1432821596592-e2c18b78144f?q=80&w=800&auto=format&fit=crop"
  },
  {
    title: "The Role of AI in Modern Performance Marketing",
    excerpt: "How artificial intelligence is reshaping ad targeting, campaign optimization, and ROI for small to medium enterprises.",
    category: "AI & Ads",
    author: "Tech Team",
    date: "May 5, 2026",
    readTime: "7 min read",
    image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=800&auto=format&fit=crop"
  },
  {
    title: "Why Your Website Needs to be More Than Just a Digital Brochure",
    excerpt: "Transforming your online presence into a lead generation machine using user-centric design and CRO tactics.",
    category: "Web Development",
    author: "Design Team",
    date: "April 28, 2026",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop"
  }
];

export default function Blogs() {
  return (
    <section id="blogs" className="relative py-24 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-[#F8F9FA]/50" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 text-[#0066FF] font-semibold uppercase tracking-wider text-sm mb-4"
          >
            <span className="w-8 h-[2px] bg-[#0066FF]"></span>
            Latest Insights
            <span className="w-8 h-[2px] bg-[#0066FF]"></span>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-[#0A2540] mb-6"
          >
            Our Latest <span className="text-gradient">Articles</span>
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-[#0A2540]/60 max-w-2xl mx-auto font-medium"
          >
            Stay updated with the latest trends, strategies, and insights in digital marketing, SEO, and technology.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.map((blog, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card rounded-[2rem] overflow-hidden group hover:shadow-xl transition-all border border-[#0A2540]/5 flex flex-col h-full bg-white"
            >
              <div className="relative h-60 w-full overflow-hidden">
                <Image 
                  src={blog.image} 
                  alt={blog.title} 
                  fill 
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-4 py-1.5 bg-white/90 backdrop-blur-md rounded-full text-xs font-bold tracking-wider uppercase text-[#0066FF] shadow-sm">
                    {blog.category}
                  </span>
                </div>
              </div>
              
              <div className="p-8 flex flex-col flex-1">
                <div className="flex items-center gap-4 text-xs font-semibold text-[#0A2540]/50 mb-4 uppercase tracking-wider">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    {blog.date}
                  </div>
                  <div className="w-1 h-1 rounded-full bg-[#0A2540]/20" />
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    {blog.readTime}
                  </div>
                </div>
                
                <h3 className="text-xl font-bold text-[#0A2540] mb-4 group-hover:text-[#0066FF] transition-colors line-clamp-2">
                  {blog.title}
                </h3>
                
                <p className="text-[#0A2540]/70 mb-8 line-clamp-3 flex-1 text-sm leading-relaxed">
                  {blog.excerpt}
                </p>
                
                <div className="pt-6 border-t border-[#0A2540]/10 flex items-center justify-between mt-auto">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-[#0066FF]/10 flex items-center justify-center text-[#0066FF]">
                      <User className="w-4 h-4" />
                    </div>
                    <span className="text-sm font-bold text-[#0A2540]/80">{blog.author}</span>
                  </div>
                  
                  <button className="text-[#0066FF] font-semibold text-sm flex items-center gap-1 opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all">
                    Read More <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <button className="px-8 py-4 rounded-full bg-white border border-[#0A2540]/10 text-[#0A2540] font-semibold hover:bg-gray-50 transition-all inline-flex items-center gap-2 group shadow-sm hover:shadow-md">
            View All Articles
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
}
