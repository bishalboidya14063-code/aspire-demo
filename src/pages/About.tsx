import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Target, Eye, Compass, Award, Users, Building2, ArrowUpRight } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';

const values = [
    { icon: Target, title: 'Precision', description: 'Every recommendation is backed by rigorous data analysis and deep market intelligence. We don\'t guess — we model, validate, and verify.' },
    { icon: Eye, title: 'Transparency', description: 'Open communication, clear deliverables, and honest assessments form the basis of every client relationship we build.' },
    { icon: Compass, title: 'Impact', description: 'We measure success by the outcomes we generate — funding secured, markets captured, and organizations transformed.' },
];

const milestones = [
    { year: '2009', event: 'Founded in Toronto', detail: 'Established to serve Ontario\'s growing SMB ecosystem' },
    { year: '2013', event: 'Government Partnerships', detail: 'Expanded into public sector consulting and proposals' },
    { year: '2017', event: '250 Clients Milestone', detail: 'Recognized as a top-tier consulting firm in the GTA' },
    { year: '2020', event: 'Digital Transformation', detail: 'Launched virtual consulting to serve clients nationwide' },
    { year: '2024', event: '500+ Clients Served', detail: 'Over $2B in cumulative funding secured for clients' },
];

const team = [
    { name: 'Michael Torres', title: 'Managing Director', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80&fit=crop&crop=face', bio: '20+ years in corporate strategy and finance across Ontario\'s key sectors.' },
    { name: 'Priya Sharma', title: 'Head of Market Research', image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&q=80&fit=crop&crop=face', bio: 'Former Deloitte analyst specializing in competitive intelligence and market sizing.' },
    { name: 'James Richardson', title: 'Senior Financial Consultant', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80&fit=crop&crop=face', bio: 'CPA with deep expertise in financial modeling, projections, and investor relations.' },
];

export default function About() {
    return (
        <main>
            {/* HERO */}
            <section className="relative bg-navy overflow-hidden">
                <div className="absolute inset-0">
                    <img src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=1920&q=80&fit=crop" alt="Team collaboration" className="w-full h-full object-cover opacity-20" />
                    <div className="absolute inset-0 bg-gradient-to-b from-navy/80 to-navy" />
                </div>
                <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
                <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-32 pt-40">
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm text-white/80 text-xs font-medium tracking-wide uppercase mb-6 border border-white/10">About Our Firm</span>
                        <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold text-white mb-5 leading-tight">Built on Expertise.<br /><span className="text-gold-light italic">Driven by Results.</span></h1>
                        <p className="text-lg text-slate-300 max-w-2xl leading-relaxed">Since 2009, Aspire Business Planning Services has been the trusted strategic partner for enterprises across Ontario seeking clarity, growth, and competitive advantage.</p>
                    </motion.div>
                </div>
            </section>

            {/* OVERVIEW */}
            <section id="about-overview" className="bg-white py-24 md:py-32">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                        <ScrollReveal direction="left">
                            <div className="relative">
                                <img src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&q=80&fit=crop" alt="Toronto office" className="rounded-2xl shadow-2xl shadow-slate-900/10 w-full object-cover aspect-[4/3]" />
                                <div className="absolute -bottom-6 -right-4 lg:-right-8 bg-white rounded-xl shadow-xl shadow-slate-900/10 p-6 border border-slate-100">
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="text-center"><div className="text-2xl font-serif font-bold text-navy">15+</div><div className="text-[10px] text-slate-500 uppercase tracking-wide">Years</div></div>
                                        <div className="text-center"><div className="text-2xl font-serif font-bold text-navy">500+</div><div className="text-[10px] text-slate-500 uppercase tracking-wide">Clients</div></div>
                                    </div>
                                </div>
                            </div>
                        </ScrollReveal>
                        <ScrollReveal direction="right">
                            <span className="inline-block px-3 py-1 text-[11px] tracking-[0.15em] uppercase font-semibold text-accent bg-accent/5 rounded-full mb-4">Our Story</span>
                            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-navy mb-6">A Commitment to Data-Driven Growth in Ontario</h2>
                            <p className="text-slate-500 leading-relaxed mb-6">Aspire Business Planning Services was founded with a singular mission: to democratize access to the kind of rigorous strategic thinking that was once the exclusive domain of Fortune 500 companies. Based in the heart of Toronto, we serve a diverse clientele — from ambitious startups seeking seed funding to established enterprises navigating digital transformation, and government organizations requiring precision-crafted proposals.</p>
                            <p className="text-slate-500 leading-relaxed mb-8">Our approach is rooted in the belief that great strategy is built on great data. Every engagement begins with deep research, moves through disciplined analysis, and culminates in actionable recommendations that drive measurable outcomes.</p>
                            <div className="flex items-center gap-6 flex-wrap">
                                <div className="flex items-center gap-2 text-sm text-slate-600"><Building2 size={16} className="text-accent" /><span>Toronto-Based</span></div>
                                <div className="flex items-center gap-2 text-sm text-slate-600"><Users size={16} className="text-accent" /><span>15+ Consultants</span></div>
                                <div className="flex items-center gap-2 text-sm text-slate-600"><Award size={16} className="text-accent" /><span>Certified Firm</span></div>
                            </div>
                        </ScrollReveal>
                    </div>
                </div>
            </section>

            {/* VALUES */}
            <section id="about-values" className="bg-slate-section py-24 md:py-32">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <ScrollReveal><div className="text-center max-w-2xl mx-auto mb-16">
                        <span className="inline-block px-3 py-1 text-[11px] tracking-[0.15em] uppercase font-semibold text-accent bg-accent/5 rounded-full mb-4">Our Values</span>
                        <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy mb-5">The Principles That Guide Us</h2>
                        <p className="text-slate-500 text-base leading-relaxed">Every engagement, every deliverable, and every recommendation is filtered through a set of non-negotiable principles.</p>
                    </div></ScrollReveal>
                    <div className="grid md:grid-cols-3 gap-8">
                        {values.map((value, index) => (
                            <ScrollReveal key={value.title} delay={index * 0.15}>
                                <div className="bg-white rounded-2xl border border-slate-100 p-8 lg:p-10 hover:shadow-xl hover:shadow-slate-900/5 hover:border-slate-200 transition-all duration-500 text-center group">
                                    <div className="w-14 h-14 rounded-xl bg-navy/5 flex items-center justify-center text-navy mx-auto mb-6 group-hover:bg-navy group-hover:text-white transition-all duration-500"><value.icon size={26} /></div>
                                    <h3 className="font-serif text-xl font-bold text-navy mb-3">{value.title}</h3>
                                    <p className="text-slate-500 text-sm leading-relaxed">{value.description}</p>
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* TIMELINE */}
            <section id="about-timeline" className="bg-white py-24 md:py-32">
                <div className="max-w-4xl mx-auto px-6 lg:px-8">
                    <ScrollReveal><div className="text-center mb-16">
                        <span className="inline-block px-3 py-1 text-[11px] tracking-[0.15em] uppercase font-semibold text-accent bg-accent/5 rounded-full mb-4">Our Journey</span>
                        <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy">Milestones Along the Way</h2>
                    </div></ScrollReveal>
                    <div className="relative">
                        <div className="absolute left-[21px] md:left-1/2 md:-translate-x-px top-0 bottom-0 w-px bg-slate-200" />
                        <div className="space-y-12">
                            {milestones.map((m, index) => (
                                <ScrollReveal key={m.year} delay={index * 0.1}>
                                    <div className={`relative flex items-start gap-6 md:gap-0 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                                        <div className="absolute left-[14px] md:left-1/2 md:-translate-x-1/2 w-4 h-4 rounded-full bg-white border-[3px] border-accent z-10" />
                                        <div className={`ml-12 md:ml-0 md:w-1/2 ${index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                                            <span className="text-sm font-bold text-accent">{m.year}</span>
                                            <h3 className="font-serif text-lg font-bold text-navy mt-1">{m.event}</h3>
                                            <p className="text-sm text-slate-500 mt-1">{m.detail}</p>
                                        </div>
                                    </div>
                                </ScrollReveal>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* TEAM */}
            <section id="about-team" className="bg-slate-section py-24 md:py-32">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <ScrollReveal><div className="text-center max-w-2xl mx-auto mb-16">
                        <span className="inline-block px-3 py-1 text-[11px] tracking-[0.15em] uppercase font-semibold text-accent bg-accent/5 rounded-full mb-4">Leadership</span>
                        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-navy mb-5">Meet the Team</h2>
                        <p className="text-slate-500 text-base leading-relaxed">Our leadership team brings together decades of combined experience across finance, strategy, and market intelligence.</p>
                    </div></ScrollReveal>
                    <div className="grid md:grid-cols-3 gap-8">
                        {team.map((member, index) => (
                            <ScrollReveal key={member.name} delay={index * 0.15}>
                                <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden group hover:shadow-xl hover:shadow-slate-900/5 hover:border-slate-200 transition-all duration-500">
                                    <div className="aspect-[4/5] overflow-hidden"><img src={member.image} alt={member.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" /></div>
                                    <div className="p-6 lg:p-8">
                                        <h3 className="font-serif text-lg font-bold text-navy">{member.name}</h3>
                                        <p className="text-sm font-medium text-accent mt-1">{member.title}</p>
                                        <p className="text-sm text-slate-500 leading-relaxed mt-3">{member.bio}</p>
                                    </div>
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section id="about-cta" className="bg-navy py-24 md:py-32">
                <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
                    <ScrollReveal>
                        <h2 className="font-serif text-3xl md:text-4xl font-bold text-white mb-5">Let's Build Your Strategy Together</h2>
                        <p className="text-slate-400 text-lg leading-relaxed mb-10 max-w-2xl mx-auto">Ready to work with a firm that treats your success as its own? Let's schedule a no-obligation discovery call.</p>
                        <Link to="/contact" id="about-cta-button" className="inline-flex items-center gap-2 px-8 py-4 bg-white text-navy font-semibold rounded-lg hover:bg-slate-100 transition-all duration-300 shadow-lg shadow-black/20 group">
                            Get in Touch <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </Link>
                    </ScrollReveal>
                </div>
            </section>
        </main>
    );
}
