import Link from 'next/link';
import { FiArrowRight } from 'react-icons/fi';

export default function ResourcesSection() {
    const resources = [
        {
            title: 'Apex Group\'s TokenSec & AMINA Bank combine tokenisation innovation with regulated banking',
            category: 'Partnership',
            date: 'Nov 2024',
        },
        {
            title: 'Are markets ready for tokenised stocks\' global impact?',
            category: 'Industry Insights',
            date: 'Nov 2024',
        },
        {
            title: 'SkyBridge Tokenises $300m Hedge Funds with TokenSec and Apex Group',
            category: 'Case Study',
            date: 'Oct 2024',
        },
    ];

    return (
        <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-end mb-12">
                    <div>
                        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                            Latest <span className="text-primary-600">Resources</span>
                        </h2>
                        <p className="text-lg text-gray-600">
                            Expertise forged through tokenizing $32 billion across 120+ successful use cases.
                        </p>
                    </div>
                    <Link
                        href="/resource-center"
                        className="hidden md:flex items-center space-x-2 text-primary-600 hover:text-primary-700 font-semibold transition-colors"
                    >
                        <span>View all</span>
                        <FiArrowRight className="w-5 h-5" />
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {resources.map((resource, index) => (
                        <article
                            key={index}
                            className="group bg-white rounded-2xl p-6 border border-gray-200 hover:border-primary-300 hover:shadow-xl transition-all duration-300 cursor-pointer"
                        >
                            <div className="flex items-center space-x-2 text-sm text-gray-500 mb-3">
                                <span className="px-3 py-1 bg-primary-50 text-primary-600 rounded-full font-medium">
                                    {resource.category}
                                </span>
                                <span>{resource.date}</span>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-primary-600 transition-colors">
                                {resource.title}
                            </h3>
                            <div className="flex items-center text-primary-600 font-semibold group-hover:translate-x-2 transition-transform">
                                <span>Read more</span>
                                <FiArrowRight className="w-5 h-5 ml-2" />
                            </div>
                        </article>
                    ))}
                </div>

                <Link
                    href="/resource-center"
                    className="md:hidden flex items-center justify-center space-x-2 text-primary-600 hover:text-primary-700 font-semibold transition-colors mt-8"
                >
                    <span>View all resources</span>
                    <FiArrowRight className="w-5 h-5" />
                </Link>
            </div>
        </section>
    );
}
