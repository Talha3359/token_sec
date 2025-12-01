export default function Partners() {
    const partnerCategories = [
        {
            category: 'Technology Partners',
            partners: ['Blockchain Networks', 'Cloud Infrastructure', 'Security Providers'],
        },
        {
            category: 'Financial Partners',
            partners: ['Banks & Custodians', 'Payment Processors', 'Exchanges'],
        },
        {
            category: 'Compliance Partners',
            partners: ['KYC/AML Providers', 'Legal Advisors', 'Regulatory Consultants'],
        },
        {
            category: 'Ecosystem Partners',
            partners: ['Industry Associations', 'Standards Bodies', 'Research Institutions'],
        },
    ];

    return (
        <div className="pt-20">
            <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-4xl mx-auto mb-16">
                        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
                            Our <span className="text-primary-600">Partners</span>
                        </h1>
                        <p className="text-xl text-gray-600">
                            Collaborating with industry leaders to build the tokenization ecosystem
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {partnerCategories.map((category, index) => (
                            <div key={index} className="p-8 rounded-xl bg-white border border-gray-200">
                                <h3 className="text-2xl font-bold text-gray-900 mb-6">{category.category}</h3>
                                <ul className="space-y-3">
                                    {category.partners.map((partner, pIndex) => (
                                        <li key={pIndex} className="flex items-center text-gray-700">
                                            <span className="w-2 h-2 bg-primary-600 rounded-full mr-3"></span>
                                            {partner}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-20 gradient-dark text-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-4xl font-bold mb-6">Become a Partner</h2>
                    <p className="text-xl mb-8 text-gray-300">
                        Join our ecosystem and help shape the future of tokenization
                    </p>
                    <a href="/contact" className="inline-block px-8 py-4 bg-primary-600 text-white text-lg font-semibold rounded-lg hover:bg-primary-700 transition-all duration-300 transform hover:scale-105">
                        Partner With Us
                    </a>
                </div>
            </section>
        </div>
    );
}
