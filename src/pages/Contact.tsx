import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, ArrowUpRight } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';

const inquiryTypes = [
    'Business Plan Development',
    'Business Counseling',
    'Market Research',
    'Financial Projections',
    'Government Proposals',
    'General Inquiry',
];

export default function Contact() {
    const [submitted, setSubmitted] = useState(false);
    const [formData, setFormData] = useState({
        firstName: '', lastName: '', email: '', phone: '', company: '', inquiryType: '', message: '',
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitted(true);
    };

    return (
        <main>
            {/* HERO */}
            <section className="relative bg-navy overflow-hidden">
                <div className="absolute inset-0">
                    <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&q=80&fit=crop" alt="Toronto skyline" className="w-full h-full object-cover opacity-15" />
                    <div className="absolute inset-0 bg-gradient-to-b from-navy/80 to-navy" />
                </div>
                <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
                <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-32 pt-40">
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm text-white/80 text-xs font-medium tracking-wide uppercase mb-6 border border-white/10">Get in Touch</span>
                        <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold text-white mb-5 leading-tight">Let's Start a<br /><span className="text-gold-light italic">Conversation</span></h1>
                        <p className="text-lg text-slate-300 max-w-2xl leading-relaxed">Ready to transform your business strategy? Reach out to schedule a complimentary discovery consultation with our team.</p>
                    </motion.div>
                </div>
            </section>

            {/* FORM + SIDEBAR */}
            <section id="contact-form-section" className="bg-white py-24 md:py-32">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <div className="grid lg:grid-cols-3 gap-12 lg:gap-16">
                        {/* FORM */}
                        <div className="lg:col-span-2">
                            <ScrollReveal>
                                <h2 className="font-serif text-2xl md:text-3xl font-bold text-navy mb-2">Send Us a Message</h2>
                                <p className="text-slate-500 mb-8">Fill out the form below and a consultant will be in touch within one business day.</p>

                                {submitted ? (
                                    <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-emerald-50 border border-emerald-100 rounded-2xl p-12 text-center">
                                        <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-6"><CheckCircle2 size={32} className="text-emerald-600" /></div>
                                        <h3 className="font-serif text-2xl font-bold text-navy mb-3">Message Received</h3>
                                        <p className="text-slate-500 max-w-md mx-auto">Thank you for reaching out. A member of our consulting team will contact you within one business day to discuss your needs.</p>
                                    </motion.div>
                                ) : (
                                    <form onSubmit={handleSubmit} className="space-y-6" id="contact-form">
                                        <div className="grid sm:grid-cols-2 gap-6">
                                            <div>
                                                <label htmlFor="firstName" className="block text-sm font-medium text-navy mb-2">First Name *</label>
                                                <input type="text" id="firstName" name="firstName" required value={formData.firstName} onChange={handleChange} className="w-full px-4 py-3 rounded-lg border border-slate-200 bg-white text-navy placeholder:text-slate-400 focus:border-accent focus:ring-2 focus:ring-accent/10 transition-all text-sm" placeholder="John" />
                                            </div>
                                            <div>
                                                <label htmlFor="lastName" className="block text-sm font-medium text-navy mb-2">Last Name *</label>
                                                <input type="text" id="lastName" name="lastName" required value={formData.lastName} onChange={handleChange} className="w-full px-4 py-3 rounded-lg border border-slate-200 bg-white text-navy placeholder:text-slate-400 focus:border-accent focus:ring-2 focus:ring-accent/10 transition-all text-sm" placeholder="Smith" />
                                            </div>
                                        </div>
                                        <div className="grid sm:grid-cols-2 gap-6">
                                            <div>
                                                <label htmlFor="email" className="block text-sm font-medium text-navy mb-2">Email Address *</label>
                                                <input type="email" id="email" name="email" required value={formData.email} onChange={handleChange} className="w-full px-4 py-3 rounded-lg border border-slate-200 bg-white text-navy placeholder:text-slate-400 focus:border-accent focus:ring-2 focus:ring-accent/10 transition-all text-sm" placeholder="john@company.com" />
                                            </div>
                                            <div>
                                                <label htmlFor="phone" className="block text-sm font-medium text-navy mb-2">Phone Number</label>
                                                <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} className="w-full px-4 py-3 rounded-lg border border-slate-200 bg-white text-navy placeholder:text-slate-400 focus:border-accent focus:ring-2 focus:ring-accent/10 transition-all text-sm" placeholder="(416) 000-0000" />
                                            </div>
                                        </div>
                                        <div>
                                            <label htmlFor="company" className="block text-sm font-medium text-navy mb-2">Company / Organization</label>
                                            <input type="text" id="company" name="company" value={formData.company} onChange={handleChange} className="w-full px-4 py-3 rounded-lg border border-slate-200 bg-white text-navy placeholder:text-slate-400 focus:border-accent focus:ring-2 focus:ring-accent/10 transition-all text-sm" placeholder="Your Company Name" />
                                        </div>
                                        <div>
                                            <label htmlFor="inquiryType" className="block text-sm font-medium text-navy mb-2">Service Interest *</label>
                                            <select id="inquiryType" name="inquiryType" required value={formData.inquiryType} onChange={handleChange} className="w-full px-4 py-3 rounded-lg border border-slate-200 bg-white text-navy focus:border-accent focus:ring-2 focus:ring-accent/10 transition-all text-sm">
                                                <option value="">Select a service...</option>
                                                {inquiryTypes.map((type) => (<option key={type} value={type}>{type}</option>))}
                                            </select>
                                        </div>
                                        <div>
                                            <label htmlFor="message" className="block text-sm font-medium text-navy mb-2">Your Message *</label>
                                            <textarea id="message" name="message" required rows={5} value={formData.message} onChange={handleChange} className="w-full px-4 py-3 rounded-lg border border-slate-200 bg-white text-navy placeholder:text-slate-400 focus:border-accent focus:ring-2 focus:ring-accent/10 transition-all text-sm resize-none" placeholder="Tell us about your project, goals, and timeline..." />
                                        </div>
                                        <button type="submit" id="contact-submit" className="inline-flex items-center gap-2 px-8 py-4 bg-navy text-white font-semibold rounded-lg hover:bg-navy-light transition-all duration-300 shadow-lg shadow-navy/20 hover:shadow-xl group">
                                            Send Message <Send size={16} className="transition-transform group-hover:translate-x-0.5" />
                                        </button>
                                    </form>
                                )}
                            </ScrollReveal>
                        </div>

                        {/* SIDEBAR */}
                        <div className="lg:col-span-1">
                            <ScrollReveal delay={0.2}>
                                <div className="bg-slate-section rounded-2xl border border-slate-100 p-8 lg:p-10 sticky top-28">
                                    <h3 className="font-serif text-xl font-bold text-navy mb-6">Contact Information</h3>
                                    <div className="space-y-6">
                                        <div className="flex gap-4 items-start">
                                            <div className="w-10 h-10 rounded-lg bg-navy/5 flex items-center justify-center text-navy shrink-0"><MapPin size={18} /></div>
                                            <div>
                                                <div className="text-sm font-semibold text-navy mb-1">Office Address</div>
                                                <p className="text-sm text-slate-500 leading-relaxed">132 Castlefield Ave., Suite 108<br />Toronto, ON M4R 1G7</p>
                                            </div>
                                        </div>
                                        <div className="flex gap-4 items-start">
                                            <div className="w-10 h-10 rounded-lg bg-navy/5 flex items-center justify-center text-navy shrink-0"><Phone size={18} /></div>
                                            <div>
                                                <div className="text-sm font-semibold text-navy mb-1">Phone</div>
                                                <a href="tel:4167715982" className="text-sm text-slate-500 hover:text-accent transition-colors">416-771-5982</a>
                                            </div>
                                        </div>
                                        <div className="flex gap-4 items-start">
                                            <div className="w-10 h-10 rounded-lg bg-navy/5 flex items-center justify-center text-navy shrink-0"><Mail size={18} /></div>
                                            <div>
                                                <div className="text-sm font-semibold text-navy mb-1">Email</div>
                                                <a href="mailto:info@aspireplanning.ca" className="text-sm text-slate-500 hover:text-accent transition-colors">info@aspireplanning.ca</a>
                                            </div>
                                        </div>
                                        <div className="flex gap-4 items-start">
                                            <div className="w-10 h-10 rounded-lg bg-navy/5 flex items-center justify-center text-navy shrink-0"><Clock size={18} /></div>
                                            <div>
                                                <div className="text-sm font-semibold text-navy mb-1">Business Hours</div>
                                                <p className="text-sm text-slate-500">Mon - Fri: 9:00 AM - 5:00 PM<br />Sat - Sun: Closed</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="mt-8 pt-8 border-t border-slate-200">
                                        <h4 className="text-sm font-semibold text-navy mb-3">Prefer to call directly?</h4>
                                        <a href="tel:4167715982" className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-accent-dark transition-colors group">
                                            416-771-5982 <ArrowUpRight size={14} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                                        </a>
                                    </div>
                                </div>
                            </ScrollReveal>
                        </div>
                    </div>
                </div>
            </section>

            {/* MAP / LOCATION */}
            <section id="contact-location" className="bg-slate-section py-24 md:py-32">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <ScrollReveal>
                        <div className="text-center mb-12">
                            <span className="inline-block px-3 py-1 text-[11px] tracking-[0.15em] uppercase font-semibold text-accent bg-accent/5 rounded-full mb-4">Our Location</span>
                            <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy mb-3">Visit Our Toronto Office</h2>
                            <p className="text-slate-500">Conveniently located in the Castlefield Design District.</p>
                        </div>
                        <div className="rounded-2xl overflow-hidden shadow-xl shadow-slate-900/5 border border-slate-100 aspect-[21/9]">
                            <iframe
                                title="Aspire Business Planning Office Location"
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2884.0!2d-79.3986!3d43.7088!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDPCsDQyJzMxLjciTiA3OcKwMjMnNTQuOSJX!5e0!3m2!1sen!2sca!4v1"
                                width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="w-full h-full"
                            />
                        </div>
                    </ScrollReveal>
                </div>
            </section>
        </main>
    );
}
