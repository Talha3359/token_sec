'use client';

import { FiCheckCircle, FiTrendingUp, FiGlobe } from 'react-icons/fi';
import { useLanguage } from '@/lib/LanguageContext';

export default function FeaturesSection() {
    const { t } = useLanguage();

    const features = [
        {
            icon: <FiCheckCircle className="w-12 h-12" />,
            titleKey: 'features.issue.title',
            descKey: 'features.issue.description',
        },
        {
            icon: <FiTrendingUp className="w-12 h-12" />,
            titleKey: 'features.manage.title',
            descKey: 'features.manage.description',
        },
        {
            icon: <FiGlobe className="w-12 h-12" />,
            titleKey: 'features.distribute.title',
            descKey: 'features.distribute.description',
        },
    ];

    return (
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                        {t('features.title')}
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        {t('features.subtitle')}
                    </p>
                </div>

                {/* Features Grid */}
                <div className="grid md:grid-cols-3 gap-12">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="text-center group hover:transform hover:scale-105 transition-all duration-300"
                        >
                            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary-100 text-primary-600 mb-6 group-hover:bg-primary-600 group-hover:text-white transition-colors">
                                {feature.icon}
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-4">
                                {t(feature.titleKey)}
                            </h3>
                            <p className="text-gray-600 leading-relaxed">
                                {t(feature.descKey)}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
