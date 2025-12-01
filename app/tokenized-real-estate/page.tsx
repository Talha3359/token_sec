export default function TokenizedRealEstate() {
    return (
        <div className="pt-20">
            {/* Hero Section */}
            <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-4xl mx-auto">
                        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
                            Tokenized <span className="text-primary-600">Real Estate</span>
                        </h1>
                        <p className="text-xl text-gray-600 mb-8">
                            Unlock liquidity and democratize access to real estate investments through compliant tokenization
                        </p>
                    </div>
                </div>
            </section>

            {/* Benefits Section */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
                        Transform Real Estate <span className="text-primary-600">Investment</span>
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[
                            {
                                title: 'Fractional Ownership',
                                description: 'Enable investors to own fractions of high-value properties, lowering entry barriers',
                            },
                            {
                                title: 'Enhanced Liquidity',
                                description: 'Trade real estate tokens 24/7 on secondary markets with instant settlement',
                            },
                            {
                                title: 'Global Access',
                                description: 'Attract international investors while maintaining regulatory compliance',
                            },
                            {
                                title: 'Automated Distributions',
                                description: 'Streamline rental income and profit distributions through smart contracts',
                            },
                            {
                                title: 'Transparent Ownership',
                                description: 'Immutable blockchain records provide clear ownership and transaction history',
                            },
                            {
                                title: 'Reduced Costs',
                                description: 'Eliminate intermediaries and reduce transaction costs significantly',
                            },
                        ].map((benefit, index) => (
                            <div
                                key={index}
                                className="p-6 rounded-xl bg-gradient-to-br from-gray-50 to-white border border-gray-200 hover:border-primary-300 hover:shadow-lg transition-all"
                            >
                                <h3 className="text-xl font-bold text-gray-900 mb-3">{benefit.title}</h3>
                                <p className="text-gray-600">{benefit.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Use Cases Section */}
            <section className="py-20 gradient-dark text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold text-center mb-16">Real Estate Use Cases</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {[
                            {
                                title: 'Commercial Properties',
                                description: 'Office buildings, retail spaces, and mixed-use developments',
                            },
                            {
                                title: 'Residential Properties',
                                description: 'Apartment complexes, condominiums, and single-family homes',
                            },
                            {
                                title: 'REITs',
                                description: 'Real Estate Investment Trusts with enhanced liquidity and accessibility',
                            },
                            {
                                title: 'Development Projects',
                                description: 'Fund new construction and development through tokenized equity',
                            },
                        ].map((useCase, index) => (
                            <div
                                key={index}
                                className="p-8 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all"
                            >
                                <h3 className="text-2xl font-bold mb-4">{useCase.title}</h3>
                                <p className="text-gray-300 text-lg">{useCase.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-4xl font-bold text-gray-900 mb-6">Ready to Tokenize Real Estate?</h2>
                    <p className="text-xl text-gray-600 mb-8">
                        Discover how TokenSec can help you unlock the potential of real estate tokenization
                    </p>
                    <a
                        href="/contact"
                        className="inline-block px-8 py-4 bg-primary-600 text-white text-lg font-semibold rounded-lg hover:bg-primary-700 transition-all duration-300 transform hover:scale-105"
                    >
                        Get Started
                    </a>
                </div>
            </section>
        </div>
    );
}
