'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import { Phone, MessageCircle, Mail, ArrowRight, Loader2, CheckCircle2 } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    service: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');
    
    try {
      const response = await fetch('https://formspree.io/f/xbdwnvaj', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        setSuccess(true);
        setFormData({ name: '', email: '', phone: '', date: '', service: '', message: '' });
      } else {
        const data = await response.json();
        if (Object.hasOwn(data, 'errors')) {
          throw new Error(data.errors.map((error: any) => error.message).join(', '));
        } else {
          throw new Error('Failed to submit appointment.');
        }
      }
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Failed to submit appointment. Please try again or contact us directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative pt-24 pb-12 px-6 overflow-hidden bg-[#F8F9FA]">
      <div className="absolute inset-0 mesh-bg opacity-30" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-7xl font-bold tracking-tight text-[#0A2540] mb-6">
            Let&apos;s <span className="text-gradient">Grow Together</span>
          </h2>
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 text-lg font-medium text-[#0A2540]/60">
            <span>Elevating Brands</span>
            <span className="hidden md:block w-1.5 h-1.5 rounded-full bg-[#0A2540]/20" />
            <span>Inspiring Audiences</span>
            <span className="hidden md:block w-1.5 h-1.5 rounded-full bg-[#0A2540]/20" />
            <span>Achieving Success</span>
          </div>
        </div>

        <div className="grid lg:grid-cols-5 gap-12 lg:gap-8 items-start">
          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-6">
            <h3 className="text-3xl font-bold text-[#0A2540] mb-2">Get in Touch</h3>
            <p className="text-[#0A2540]/70 mb-8 leading-relaxed">Ready to transform your digital presence? Reach out to us for a free consultation or to book your next project service.</p>
            
            <a href="tel:9392450422" className="group glass-card p-6 rounded-3xl flex items-center gap-6 hover:border-[#0066FF]/30 hover:shadow-xl transition-all">
              <div className="w-14 h-14 shrink-0 rounded-full bg-[#0066FF]/10 text-[#0066FF] flex items-center justify-center group-hover:scale-110 group-hover:bg-[#0066FF] group-hover:text-white transition-all">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <div className="text-sm font-bold text-[#0A2540]/50 uppercase tracking-widest mb-1">Phone</div>
                <div className="text-lg font-bold text-[#0A2540]">9392450422</div>
              </div>
            </a>

            <a href="https://wa.me/9392450422" target="_blank" rel="noreferrer" className="group glass-card p-6 rounded-3xl flex items-center gap-6 hover:border-[#25D366]/30 hover:shadow-xl transition-all">
              <div className="w-14 h-14 shrink-0 rounded-full bg-[#25D366]/10 text-[#25D366] flex items-center justify-center group-hover:scale-110 group-hover:bg-[#25D366] group-hover:text-white transition-all">
                <MessageCircle className="w-6 h-6" />
              </div>
              <div>
                <div className="text-sm font-bold text-[#0A2540]/50 uppercase tracking-widest mb-1">WhatsApp</div>
                <div className="text-lg font-bold text-[#0A2540]">9392450422</div>
              </div>
            </a>

            <a href="mailto:ushadevdigitalmarketingagency@gmail.com" className="group glass-card p-6 rounded-3xl flex items-center gap-6 hover:border-[#ea4335]/30 hover:shadow-xl transition-all overflow-hidden">
              <div className="w-14 h-14 shrink-0 rounded-full bg-[#ea4335]/10 text-[#ea4335] flex items-center justify-center group-hover:scale-110 group-hover:bg-[#ea4335] group-hover:text-white transition-all">
                <Mail className="w-6 h-6" />
              </div>
              <div className="overflow-hidden">
                <div className="text-sm font-bold text-[#0A2540]/50 uppercase tracking-widest mb-1">Email</div>
                <div className="text-sm sm:text-base font-bold text-[#0A2540] truncate w-full" title="ushadevdigitalmarketingagency@gmail.com">ushadev...agency@gmail.com</div>
              </div>
            </a>
          </div>

          {/* Booking Form */}
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-3 glass-panel p-8 md:p-12 rounded-[2.5rem] shadow-[0_20px_80px_rgba(0,102,255,0.07)] relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#0066FF] rounded-full blur-[120px] opacity-[0.05] pointer-events-none" />
            
            <h3 className="text-2xl font-bold text-[#0A2540] mb-8">Book a Consultation</h3>

            {success ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center"
              >
                <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <h4 className="text-xl font-bold text-green-900 mb-2">Request Received!</h4>
                <p className="text-green-800">Thank you for reaching out. We will review your appointment request and contact you shortly to confirm the details.</p>
                <button onClick={() => setSuccess(false)} className="mt-6 px-6 py-2 bg-green-600 text-white rounded-full font-semibold hover:bg-green-700 transition-colors">
                  Book Another
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-[#0A2540]/70 uppercase tracking-wider">Full Name *</label>
                    <input required type="text" name="name" value={formData.name} onChange={handleChange} className="w-full bg-white/50 border border-[#0A2540]/10 rounded-xl px-4 py-3 outline-none focus:border-[#0066FF] focus:bg-white transition-all text-[#0A2540]" placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-[#0A2540]/70 uppercase tracking-wider">Email Address *</label>
                    <input required type="email" name="email" value={formData.email} onChange={handleChange} className="w-full bg-white/50 border border-[#0A2540]/10 rounded-xl px-4 py-3 outline-none focus:border-[#0066FF] focus:bg-white transition-all text-[#0A2540]" placeholder="john@example.com" />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-[#0A2540]/70 uppercase tracking-wider">Phone Number *</label>
                    <input required type="tel" name="phone" value={formData.phone} onChange={handleChange} className="w-full bg-white/50 border border-[#0A2540]/10 rounded-xl px-4 py-3 outline-none focus:border-[#0066FF] focus:bg-white transition-all text-[#0A2540]" placeholder="+91 90000 00000" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-[#0A2540]/70 uppercase tracking-wider">Preferred Date *</label>
                    <input required min={new Date().toISOString().split('T')[0]} type="date" name="date" value={formData.date} onChange={handleChange} className="w-full bg-white/50 border border-[#0A2540]/10 rounded-xl px-4 py-3 outline-none focus:border-[#0066FF] focus:bg-white transition-all text-[#0A2540]" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-[#0A2540]/70 uppercase tracking-wider">Service of Interest</label>
                  <select name="service" value={formData.service} onChange={handleChange} className="w-full bg-white/50 border border-[#0A2540]/10 rounded-xl px-4 py-3 outline-none focus:border-[#0066FF] focus:bg-white transition-all text-[#0A2540]">
                    <option value="">Select a service</option>
                    <option value="SEO">SEO & Organic Growth</option>
                    <option value="Social Media">Social Media Management</option>
                    <option value="Web Development">Web Design & Development</option>
                    <option value="Performance Marketing">Performance Marketing (Ads)</option>
                    <option value="AI Automation">AI & Automation Services</option>
                    <option value="Other">Other Consultation</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-[#0A2540]/70 uppercase tracking-wider">Message (Optional)</label>
                  <textarea name="message" value={formData.message} onChange={handleChange} rows={3} className="w-full bg-white/50 border border-[#0A2540]/10 rounded-xl px-4 py-3 outline-none focus:border-[#0066FF] focus:bg-white transition-all text-[#0A2540] resize-none" placeholder="Tell us about your project goals..." />
                </div>

                {error && (
                  <div className="text-red-500 text-sm font-medium p-3 bg-red-50 rounded-lg">{error}</div>
                )}

                <button 
                  disabled={isSubmitting}
                  type="submit" 
                  className="w-full py-4 rounded-xl bg-[#0066FF] text-white font-bold text-lg hover:bg-[#0052cc] transition-all shadow-[0_8px_30px_rgb(0,102,255,0.2)] hover:shadow-[0_12px_40px_rgb(0,102,255,0.3)] flex items-center justify-center gap-2 group disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <Loader2 className="w-6 h-6 animate-spin" />
                  ) : (
                    <>
                      Submit Request
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-24 border-t border-[#0A2540]/10 pt-12 pb-6 max-w-7xl mx-auto w-full relative z-10 flex flex-col md:flex-row items-center justify-between gap-6 px-6">
        <div className="flex flex-col items-center md:items-start gap-1">
          <span className="text-2xl font-bold tracking-tighter text-[#0A2540]">USHADEV</span>
          <span className="text-[10px] uppercase tracking-widest font-semibold text-[#0066FF]">we plan you grow</span>
        </div>
        
        <div className="flex flex-col md:flex-row items-center gap-4 text-sm font-medium text-[#0A2540]/50 text-center md:text-right">
          <a href="/admin" className="hover:text-[#0066FF] transition-colors">Admin Login</a>
          <span className="hidden md:block w-1 h-1 rounded-full bg-[#0A2540]/20" />
          &copy; {new Date().getFullYear()} USHADEV Digital Marketing Agency. All rights reserved.
        </div>
      </footer>
    </section>
  );
}
