import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
    ArrowRight,
    FileText,
    Users,
    BarChart3,
    CheckCircle2,
    Building2,
    TrendingUp,
    Shield,
    Award,
    ArrowUpRight,
} from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';

const pillars = [
    {
        icon: FileText,
        title: 'Business Plan Development',
        description:
            'Comprehensive, investor-ready business plans engineered with financial projections, market analysis, and strategic roadmaps that position your venture for sustainable growth.',
        features: ['Financial Modeling', 'Revenue Forecasting', 'Risk Assessment'],
    },
    {
        icon: Users,
        title: 'Business Counseling',
        description:
            'One-on-one strategic advisory sessions with seasoned consultants who bring decades of cross-industry expertise to help navigate complex business challenges.',
        features: ['Growth Strategy', 'Operational Efficiency', 'Leadership Coaching'],
    },
    {
        icon: BarChart3,
        title: 'Market Research',
        description:
            'Data-driven market intelligence and competitive analysis that uncover opportunities, validate assumptions, and empower confident decision-making.',
        features: ['Competitive Analysis', 'Consumer Insights', 'Industry Trends'],
    },
];

const stats = [
    { value: '500+', label: 'Clients Served', icon: Building2 },
    { value: '98%', label: 'Success Rate', icon: TrendingUp },
    { value: '15+', label: 'Years of Experience', icon: Shield },
    { value: '$2B+', label: 'Funding Secured', icon: Award },
];

const trustedLogos = [
    'Government of Ontario',
    'City of Toronto',
    'BDC',
    'SBEC',
    'StartUp Canada',
];

export default function Home() {
    return (
        <main>
            {/* ━━━ HERO SECTION ━━━ */}
            <section
                id="hero-section"
                className="relative min-h-screen flex items-center overflow-hidden"
            >
                {/* Background */}
                <div className="absolute inset-0">
                    <img
                        src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&q=80&fit=crop"
                        alt="Toronto financial district skyline"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-navy/95 via-navy/80 to-navy/40" />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent" />
                </div>

                {/* Subtle grid pattern */}
                <div
                    className="absolute inset-0 opacity-[0.03]"
                    style={{
                        backgroundImage:
                            'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
                        backgroundSize: '60px 60px',
                    }}
                />

                {/* Content */}
                <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-32 pt-40">
                    <div className="max-w-3xl">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm text-white/80 text-xs font-medium tracking-wide uppercase mb-8 border border-white/10"
                        >
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                            Toronto's Trusted Business Consultants
                        </motion.div>

                        <motion.h1
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.15 }}
                            className="font-serif text-3xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-[1.2] sm:leading-[1.1] mb-6"
                        >
                            Strategic Business Planning for Toronto's{' '}
                            <span className="text-gold-light italic">Forward-Thinking</span>{' '}
                            Enterprises
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.3 }}
                            className="text-lg md:text-xl text-slate-300 leading-relaxed max-w-2xl mb-10"
                        >
                            We partner with SMBs and Government Organizations across Ontario to develop
                            data-driven strategies, secure funding, and unlock sustainable growth through
                            rigorous market research and expert counseling.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.45 }}
                            className="flex flex-col sm:flex-row gap-4"
                        >
                            <Link
                                to="/contact"
                                id="hero-cta-primary"
                                className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-navy font-semibold rounded-lg hover:bg-slate-100 transition-all duration-300 shadow-xl shadow-black/20 hover:shadow-2xl"
                            >
                                Schedule a Consultation
                                <ArrowRight
                                    size={16}
                                    className="transition-transform group-hover:translate-x-1"
                                />
                            </Link>
                            <Link
                                to="/services"
                                id="hero-cta-secondary"
                                className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-lg border border-white/20 hover:bg-white/20 transition-all duration-300"
                            >
                                View Our Services
                                <ArrowUpRight
                                    size={16}
                                    className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                                />
                            </Link>
                        </motion.div>
                    </div>
                </div>

                {/* Scroll indicator */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.5, duration: 1 }}
                    className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
                >
                    <span className="text-white/40 text-[10px] tracking-[0.2em] uppercase">Scroll</span>
                    <div className="w-5 h-8 rounded-full border border-white/20 flex justify-center pt-1.5">
                        <motion.div
                            animate={{ y: [0, 8, 0] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                            className="w-1 h-1.5 rounded-full bg-white/60"
                        />
                    </div>
                </motion.div>
            </section>

            {/* ━━━ STATS BAR ━━━ */}
            <section id="stats-section" className="bg-white border-b border-slate-100 py-12 md:py-16">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                        {stats.map((stat, index) => (
                            <ScrollReveal key={stat.label} delay={index * 0.1}>
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center text-accent">
                                        <stat.icon size={22} />
                                    </div>
                                    <div>
                                        <div className="text-2xl lg:text-3xl font-serif font-bold text-navy">
                                            {stat.value}
                                        </div>
                                        <div className="text-xs text-slate-500 font-medium tracking-wide uppercase">
                                            {stat.label}
                                        </div>
                                    </div>
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* ━━━ PILLARS OF EXPERTISE ━━━ */}
            <section id="pillars-section" className="bg-white py-24 lg:py-32">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <ScrollReveal>
                        <div className="text-center max-w-2xl mx-auto mb-16">
                            <span className="inline-block px-3 py-1 text-[11px] tracking-[0.15em] uppercase font-semibold text-accent bg-accent/5 rounded-full mb-4">
                                What We Do
                            </span>
                            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-navy mb-5">
                                Pillars of Expertise
                            </h2>
                            <p className="text-slate-500 text-base md:text-lg leading-relaxed">
                                Three core disciplines that form the foundation of every engagement —
                                each tailored to drive measurable outcomes for your organization.
                            </p>
                        </div>
                    </ScrollReveal>

                    <div className="grid md:grid-cols-3 gap-8">
                        {pillars.map((pillar, index) => (
                            <ScrollReveal key={pillar.title} delay={index * 0.15}>
                                <div
                                    id={`pillar-card-${index}`}
                                    className="group relative bg-white rounded-2xl border border-slate-100 p-8 lg:p-10 hover:border-slate-200 hover:shadow-xl hover:shadow-slate-900/5 transition-all duration-500"
                                >
                                    {/* Icon */}
                                    <div className="w-14 h-14 rounded-xl bg-navy/5 flex items-center justify-center text-navy mb-6 group-hover:bg-navy group-hover:text-white transition-all duration-500">
                                        <pillar.icon size={26} />
                                    </div>

                                    <h3 className="font-serif text-xl font-bold text-navy mb-3">
                                        {pillar.title}
                                    </h3>

                                    <p className="text-slate-500 text-sm leading-relaxed mb-6">
                                        {pillar.description}
                                    </p>

                                    {/* Features */}
                                    <ul className="space-y-2 mb-8">
                                        {pillar.features.map((feature) => (
                                            <li key={feature} className="flex items-center gap-2 text-sm text-slate-600">
                                                <CheckCircle2 size={14} className="text-emerald-500 shrink-0" />
                                                {feature}
                                            </li>
                                        ))}
                                    </ul>

                                    <Link
                                        to="/services"
                                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-dark transition-colors group/link"
                                    >
                                        Learn More
                                        <ArrowRight size={14} className="transition-transform group-hover/link:translate-x-1" />
                                    </Link>

                                    {/* Top accent line */}
                                    <div className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-accent/0 to-transparent group-hover:via-accent/40 transition-all duration-500" />
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* ━━━ FEATURED IMAGE SECTION ━━━ */}
            <section id="featured-section" className="bg-slate-section py-24 lg:py-32">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                        <ScrollReveal direction="left">
                            <div className="relative">
                                <img
                                    src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=1200"
                                    alt="Professional, modern leadership team collaborating"
                                    className="rounded-2xl shadow-2xl shadow-slate-900/10 w-full object-cover aspect-[4/3]"
                                />
                                {/* Floating card */}
                                <div className="absolute -bottom-6 -right-4 lg:-right-8 bg-white rounded-xl shadow-xl shadow-slate-900/10 p-5 border border-slate-100">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-lg bg-emerald-50 flex items-center justify-center">
                                            <TrendingUp size={18} className="text-emerald-600" />
                                        </div>
                                        <div>
                                            <div className="text-lg font-serif font-bold text-navy">94%</div>
                                            <div className="text-xs text-slate-500">Client Growth Rate</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </ScrollReveal>

                        <ScrollReveal direction="right">
                            <span className="inline-block px-3 py-1 text-[11px] tracking-[0.15em] uppercase font-semibold text-accent bg-accent/5 rounded-full mb-4">
                                Why Choose Aspire
                            </span>
                            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-navy mb-6">
                                Data-Driven Strategies That Deliver Measurable Results
                            </h2>
                            <p className="text-slate-500 leading-relaxed mb-8">
                                Since our founding, Aspire Business Planning Services has been the trusted
                                partner for organizations seeking clarity in complex markets. We combine deep
                                industry knowledge with rigorous analytics to craft strategies that don't just
                                look good on paper — they drive real-world outcomes.
                            </p>

                            <div className="space-y-4 mb-8">
                                {[
                                    'Tailored strategies for SMBs and Government Organizations',
                                    'Proven track record securing $2B+ in client funding',
                                    'Deep expertise across Ontario\'s diverse economic sectors',
                                    'Collaborative approach with transparent reporting',
                                ].map((item) => (
                                    <div key={item} className="flex items-start gap-3">
                                        <CheckCircle2 size={18} className="text-emerald-500 mt-0.5 shrink-0" />
                                        <span className="text-sm text-slate-600">{item}</span>
                                    </div>
                                ))}
                            </div>

                            <Link
                                to="/about"
                                id="featured-learn-more"
                                className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-accent-dark transition-colors group"
                            >
                                Learn About Our Firm
                                <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                            </Link>
                        </ScrollReveal>
                    </div>
                </div>
            </section>

            {/* ━━━ TRUSTED BY ━━━ */}
            <section id="trusted-section" className="bg-white py-16 border-t border-slate-100">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <ScrollReveal>
                        <div className="text-center">
                            <p className="text-xs tracking-[0.2em] uppercase font-semibold text-slate-400 mb-8">
                                Trusted by Leading Organizations Across Ontario
                            </p>
                            <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
                                {trustedLogos.map((logo) => (
                                    <div
                                        key={logo}
                                        className="px-6 py-3 bg-slate-50 rounded-lg text-sm font-semibold text-slate-400 tracking-wide"
                                    >
                                        {logo}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </ScrollReveal>
                </div>
            </section>

            {/* ━━━ TESTIMONIAL ━━━ */}
            <section id="testimonial-section" className="bg-slate-section py-24 md:py-32">
                <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
                    <ScrollReveal>
                        <div className="w-16 h-16 rounded-2xl bg-navy/5 flex items-center justify-center mx-auto mb-8">
                            <svg className="w-8 h-8 text-navy/30" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                            </svg>
                        </div>
                        <blockquote className="font-serif text-2xl md:text-3xl text-navy leading-relaxed mb-8 italic">
                            "Aspire transformed our approach to market entry. Their business plan wasn't just
                            a document — it was a strategic roadmap that secured our Series A funding within
                            three months."
                        </blockquote>
                        <div>
                            <div className="font-semibold text-navy">Sarah Chen</div>
                            <div className="text-sm text-slate-500">CEO, NovaTech Solutions — Toronto</div>
                        </div>
                    </ScrollReveal>
                </div>
            </section>
        </main>
    );
}
