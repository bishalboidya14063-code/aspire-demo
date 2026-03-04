import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
    FileText,
    Users,
    BarChart3,
    LineChart,
    Landmark,
    Presentation,
    ArrowRight,
    CheckCircle2,
    ArrowUpRight,
} from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';

const services = [
    {
        icon: FileText,
        title: 'Business Plan Development',
        subtitle: 'Investor-Ready Strategic Documents',
        description:
            'We craft comprehensive business plans that go beyond templates. Each plan is a bespoke strategic document built on rigorous financial modeling, market validation, and competitive intelligence — designed to satisfy the most demanding investors, lenders, and government agencies.',
        features: [
            'Detailed financial projections (3-5 year horizons)',
            'Market sizing and TAM/SAM/SOM analysis',
            'Competitive landscape mapping',
            'Revenue model architecture',
            'Risk assessment and mitigation strategies',
            'Executive summaries tailored for stakeholders',
        ],
        image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=700&q=80&fit=crop',
        imageAlt: 'Business plan development and financial analysis',
    },
    {
        icon: Users,
        title: 'Business Counseling',
        subtitle: 'Expert-Led Strategic Advisory',
        description:
            'Our seasoned consultants bring decades of cross-industry expertise to every engagement. Through structured advisory sessions, we help founders, executives, and leadership teams navigate complex challenges — from operational inefficiencies to market pivots and scaling strategies.',
        features: [
            'One-on-one executive coaching sessions',
            'Operational efficiency audits',
            'Growth strategy development',
            'Leadership and team structure advisory',
            'Change management support',
            'Strategic partnership facilitation',
        ],
        image: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=700&q=80&fit=crop',
        imageAlt: 'Corporate boardroom counseling session',
    },
    {
        icon: BarChart3,
        title: 'Market Research',
        subtitle: 'Data-Driven Intelligence',
        description:
            'We turn raw data into actionable intelligence. Our research practice delivers deep market insights through primary and secondary research methodologies — equipping your organization with the clarity needed to make high-stakes decisions with confidence.',
        features: [
            'Primary and secondary research',
            'Consumer behavior analysis',
            'Industry trend forecasting',
            'Competitive intelligence reports',
            'Focus group facilitation',
            'Market entry feasibility studies',
        ],
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=700&q=80&fit=crop',
        imageAlt: 'Data analysis and market research charts',
    },
    {
        icon: LineChart,
        title: 'Financial Projections & Modeling',
        subtitle: 'Precision Financial Engineering',
        description:
            'Our financial modeling practice builds sophisticated projection models that withstand scrutiny from banks, investors, and regulatory bodies. We analyze unit economics, build scenario models, and create financial dashboards that serve as ongoing strategic tools.',
        features: [
            'Pro forma financial statements',
            'Sensitivity and scenario analysis',
            'Cash flow forecasting',
            'Unit economics optimization',
            'Valuation modeling',
            'Investor pitch deck financials',
        ],
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=700&q=80&fit=crop',
        imageAlt: 'Financial modeling and projection analysis',
    },
    {
        icon: Landmark,
        title: 'Government Contract Proposals',
        subtitle: 'Winning Bid Development',
        description:
            'Navigating government procurement requires specialized expertise. We help organizations prepare compelling proposals that meet stringent compliance requirements while effectively communicating value propositions to public sector decision-makers.',
        features: [
            'RFP response preparation',
            'Compliance documentation',
            'Bid strategy development',
            'Government grant applications',
            'Crown corporation proposals',
            'Public sector partnership frameworks',
        ],
        image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200',
        imageAlt: 'Modern corporate architecture representing government and public sector consulting',
    },
    {
        icon: Presentation,
        title: 'Pitch Deck & Presentation Design',
        subtitle: 'Compelling Visual Narratives',
        description:
            'Your story deserves to be told with impact. We design executive-grade pitch decks and presentations that distill complex strategies into compelling visual narratives — helping you command the room and close the deal.',
        features: [
            'Investor pitch deck design',
            'Board presentation materials',
            'Strategic narrative development',
            'Data visualization and infographics',
            'Stakeholder communication packages',
            'Competition and demo day prep',
        ],
        image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=700&q=80&fit=crop',
        imageAlt: 'Business strategy presentation and pitch deck',
    },
];

export default function Services() {
    return (
        <main>
            {/* ━━━ PAGE HERO ━━━ */}
            <section className="relative bg-navy overflow-hidden">
                <div className="absolute inset-0">
                    <img
                        src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&q=80&fit=crop"
                        alt="Modern corporate office environment"
                        className="w-full h-full object-cover opacity-20"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-navy/80 to-navy" />
                </div>
                <div
                    className="absolute inset-0 opacity-[0.03]"
                    style={{
                        backgroundImage:
                            'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
                        backgroundSize: '60px 60px',
                    }}
                />
                <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-32 pt-40">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm text-white/80 text-xs font-medium tracking-wide uppercase mb-6 border border-white/10">
                            Our Expertise
                        </span>
                        <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold text-white mb-5 leading-tight">
                            Consulting Services
                        </h1>
                        <p className="text-lg text-slate-300 max-w-2xl leading-relaxed">
                            A comprehensive suite of strategic consulting services engineered for
                            organizations that demand excellence, precision, and measurable outcomes.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* ━━━ SERVICES LIST ━━━ */}
            <section id="services-list" className="py-24 md:py-32 bg-white">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <div className="space-y-24 lg:space-y-32">
                        {services.map((service, index) => {
                            const isReversed = index % 2 !== 0;
                            return (
                                <div
                                    key={service.title}
                                    id={`service-${index}`}
                                    className={`grid lg:grid-cols-2 gap-12 lg:gap-20 items-center ${isReversed ? 'lg:direction-rtl' : ''
                                        }`}
                                >
                                    {/* Text */}
                                    <ScrollReveal
                                        direction={isReversed ? 'right' : 'left'}
                                        className={`${isReversed ? 'lg:order-2 lg:direction-ltr' : ''}`}
                                    >
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="w-11 h-11 rounded-xl bg-navy/5 flex items-center justify-center text-navy">
                                                <service.icon size={22} />
                                            </div>
                                            <span className="text-xs tracking-[0.15em] uppercase font-semibold text-accent">
                                                {service.subtitle}
                                            </span>
                                        </div>
                                        <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy mb-4">
                                            {service.title}
                                        </h2>
                                        <p className="text-slate-500 leading-relaxed mb-8">
                                            {service.description}
                                        </p>
                                        <ul className="grid sm:grid-cols-2 gap-3 mb-8">
                                            {service.features.map((feature) => (
                                                <li
                                                    key={feature}
                                                    className="flex items-center gap-2 text-sm text-slate-600"
                                                >
                                                    <CheckCircle2
                                                        size={14}
                                                        className="text-emerald-500 shrink-0"
                                                    />
                                                    {feature}
                                                </li>
                                            ))}
                                        </ul>
                                        <Link
                                            to="/contact"
                                            className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-accent-dark transition-colors group"
                                        >
                                            Discuss This Service
                                            <ArrowRight
                                                size={14}
                                                className="transition-transform group-hover:translate-x-1"
                                            />
                                        </Link>
                                    </ScrollReveal>

                                    {/* Image */}
                                    <ScrollReveal
                                        direction={isReversed ? 'left' : 'right'}
                                        className={`${isReversed ? 'lg:order-1 lg:direction-ltr' : ''}`}
                                    >
                                        <div className="relative group">
                                            <img
                                                src={service.image}
                                                alt={service.imageAlt}
                                                className="rounded-2xl shadow-xl shadow-slate-900/8 w-full object-cover aspect-[4/3] transition-transform duration-700 group-hover:scale-[1.02]"
                                            />
                                            <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-black/5" />
                                        </div>
                                    </ScrollReveal>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* ━━━ CTA SECTION ━━━ */}
            <section id="services-cta" className="bg-slate-section py-24 md:py-32">
                <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
                    <ScrollReveal>
                        <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy mb-5">
                            Need a Tailored Solution?
                        </h2>
                        <p className="text-slate-500 text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
                            Every organization is unique. Let's discuss your specific challenges and
                            craft a consulting engagement that delivers precisely the outcomes you need.
                        </p>
                        <Link
                            to="/contact"
                            id="services-cta-button"
                            className="inline-flex items-center gap-2 px-8 py-4 bg-navy text-white font-semibold rounded-lg hover:bg-navy-light transition-all duration-300 shadow-lg shadow-navy/20 hover:shadow-xl group"
                        >
                            Start a Conversation
                            <ArrowUpRight
                                size={16}
                                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                            />
                        </Link>
                    </ScrollReveal>
                </div>
            </section>
        </main>
    );
}
