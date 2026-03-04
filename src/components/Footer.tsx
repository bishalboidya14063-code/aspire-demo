import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, ArrowUpRight, Linkedin, Twitter } from 'lucide-react';

export default function Footer() {
    return (
        <footer id="site-footer" className="bg-navy text-white">
            {/* CTA Banner */}
            <div className="border-b border-white/10">
                <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 flex flex-col md:flex-row items-center justify-between gap-8">
                    <div>
                        <h3 className="font-serif text-2xl md:text-3xl font-bold mb-2">
                            Ready to Elevate Your Business?
                        </h3>
                        <p className="text-slate-400 text-sm md:text-base max-w-lg">
                            Let's discuss how strategic planning can transform your organization's trajectory.
                        </p>
                    </div>
                    <Link
                        to="/contact"
                        id="footer-cta"
                        className="inline-flex items-center gap-2 px-8 py-4 bg-white text-navy font-semibold rounded-lg hover:bg-slate-100 transition-all duration-300 shadow-lg shadow-black/20 hover:shadow-xl group whitespace-nowrap"
                    >
                        Schedule a Consultation
                        <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </Link>
                </div>
            </div>

            {/* Main Footer */}
            <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                    {/* Brand */}
                    <div className="lg:col-span-1">
                        <div className="flex items-center gap-3 mb-5">
                            <div className="w-10 h-10 rounded-lg bg-white text-navy flex items-center justify-center font-serif font-bold text-lg">
                                A
                            </div>
                            <div>
                                <div className="font-serif font-bold text-lg leading-tight">Aspire</div>
                                <div className="text-[10px] font-medium tracking-[0.2em] uppercase text-slate-400">Business Planning</div>
                            </div>
                        </div>
                        <p className="text-slate-400 text-sm leading-relaxed mb-6">
                            Strategic consulting services helping Toronto's enterprises make data-driven decisions for sustainable growth.
                        </p>
                        <div className="flex gap-3">
                            <a href="#" className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center text-slate-400 hover:bg-white/10 hover:text-white transition-all" aria-label="LinkedIn">
                                <Linkedin size={16} />
                            </a>
                            <a href="#" className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center text-slate-400 hover:bg-white/10 hover:text-white transition-all" aria-label="Twitter">
                                <Twitter size={16} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-xs font-semibold tracking-[0.15em] uppercase text-slate-400 mb-5">Navigation</h4>
                        <ul className="space-y-3">
                            {[
                                { to: '/', label: 'Home' },
                                { to: '/services', label: 'Services' },
                                { to: '/about', label: 'About Us' },
                                { to: '/contact', label: 'Contact' },
                            ].map((link) => (
                                <li key={link.to}>
                                    <Link
                                        to={link.to}
                                        className="text-sm text-slate-300 hover:text-white transition-colors duration-200 inline-flex items-center gap-1 group"
                                    >
                                        {link.label}
                                        <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h4 className="text-xs font-semibold tracking-[0.15em] uppercase text-slate-400 mb-5">Services</h4>
                        <ul className="space-y-3">
                            {[
                                'Business Plan Development',
                                'Business Counseling',
                                'Market Research',
                                'Financial Projections',
                                'Government Proposals',
                            ].map((service) => (
                                <li key={service}>
                                    <Link
                                        to="/services"
                                        className="text-sm text-slate-300 hover:text-white transition-colors duration-200"
                                    >
                                        {service}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-xs font-semibold tracking-[0.15em] uppercase text-slate-400 mb-5">Contact</h4>
                        <ul className="space-y-4">
                            <li className="flex gap-3 items-start">
                                <MapPin size={16} className="text-slate-400 mt-0.5 shrink-0" />
                                <span className="text-sm text-slate-300 leading-relaxed">
                                    132 Castlefield Ave., Suite 108<br />
                                    Toronto, ON M4R 1G7
                                </span>
                            </li>
                            <li className="flex gap-3 items-center">
                                <Phone size={16} className="text-slate-400 shrink-0" />
                                <a href="tel:4167715982" className="text-sm text-slate-300 hover:text-white transition-colors">
                                    416-771-5982
                                </a>
                            </li>
                            <li className="flex gap-3 items-center">
                                <Mail size={16} className="text-slate-400 shrink-0" />
                                <a href="mailto:info@aspireplanning.ca" className="text-sm text-slate-300 hover:text-white transition-colors">
                                    info@aspireplanning.ca
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Bottom bar */}
            <div className="border-t border-white/10">
                <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-xs text-slate-500">
                        © {new Date().getFullYear()} Aspire Business Planning Services. All rights reserved.
                    </p>
                    <div className="flex gap-6">
                        <a href="#" className="text-xs text-slate-500 hover:text-slate-300 transition-colors">Privacy Policy</a>
                        <a href="#" className="text-xs text-slate-500 hover:text-slate-300 transition-colors">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
