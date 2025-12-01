'use client';

import Link from 'next/link';
import { useLanguage } from '@/lib/LanguageContext';

export default function HeroSection() {
    const { t } = useLanguage();

    return (
        <section className="pt-32 pb-20 bg-gradient-to-br from-gray-50 to-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    {/* Main Headline */}
                    <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 animate-fadeIn">
                        {t('hero.title')}
                    </h1>

                    {/* Subheadline */}
                    <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto">
                        {t('hero.subtitle')}
                    </p>

                    {/* CTA Button */}
                    <Link
                        href="/contact"
                        className="inline-block px-8 py-4 bg-primary-600 text-white text-lg font-semibold rounded-lg hover:bg-primary-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
                    >
                        {t('hero.cta')}
                    </Link>

                    {/* Stats */}
                    <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
                        <div className="text-center">
                            <div className="text-4xl md:text-5xl font-bold text-primary-600 mb-2">
                                $32B+
                            </div>
                            <div className="text-gray-600 font-medium">{t('hero.stats.tokenized')}</div>
                        </div>
                        <div className="text-center">
                            <div className="text-4xl md:text-5xl font-bold text-primary-600 mb-2">
                                120+
                            </div>
                            <div className="text-gray-600 font-medium">{t('hero.stats.customers')}</div>
                        </div>
                        <div className="text-center">
                            <div className="text-4xl md:text-5xl font-bold text-primary-600 mb-2">
                                1M+
                            </div>
                            <div className="text-gray-600 font-medium">{t('hero.stats.events')}</div>
                        </div>
                    </div>

                    {/* Trusted By */}
                    <div className="mt-16">
                        <p className="text-sm text-gray-500 uppercase tracking-wider font-semibold mb-8">
                            Trusted by institutions since 2017
                        </p>
                        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12 opacity-60">
                            {/* Placeholder for partner logos */}
                            <div className="h-12 w-32 bg-gray-200 rounded"></div>
                            <div className="h-12 w-32 bg-gray-200 rounded"></div>
                            <div className="h-12 w-32 bg-gray-200 rounded"></div>
                            <div className="h-12 w-32 bg-gray-200 rounded"></div>
                            <div className="h-12 w-32 bg-gray-200 rounded"></div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
