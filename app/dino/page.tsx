export default function DINO() {
    return (
        <div className="pt-20">
            <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-4xl mx-auto">
                        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
                            <span className="text-primary-600">DINO</span> Distribution Network
                        </h1>
                        <p className="text-xl text-gray-600 mb-8">
                            Decentralized Interoperable Network for Onchain securities distribution
                        </p>
                    </div>
                </div>
            </section>

            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
                        DINO <span className="text-primary-600">Features</span>
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[
                            { title: 'Cross-Chain Distribution', description: 'Distribute securities across multiple blockchain networks seamlessly' },
                            { title: 'Liquidity Pools', description: 'Access decentralized liquidity for tokenized securities' },
                            { title: 'Compliance Layer', description: 'Maintain regulatory compliance across all distribution channels' },
                            { title: 'Market Making', description: 'Automated market making for enhanced liquidity' },
                            { title: 'Settlement', description: 'Instant settlement with atomic swaps and DvP mechanisms' },
                            { title: 'Analytics', description: 'Real-time market data and analytics for informed decision-making' },
                        ].map((feature, index) => (
                            <div key={index} className="p-6 rounded-xl bg-gradient-to-br from-gray-50 to-white border border-gray-200 hover:border-primary-300 hover:shadow-lg transition-all">
                                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                                <p className="text-gray-600">{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-20 gradient-dark text-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-4xl font-bold mb-6">Join the DINO Network</h2>
                    <p className="text-xl mb-8 text-gray-300">
                        Connect with the future of securities distribution
                    </p>
                    <a href="/contact" className="inline-block px-8 py-4 bg-primary-600 text-white text-lg font-semibold rounded-lg hover:bg-primary-700 transition-all duration-300 transform hover:scale-105">
                        Get Started
                    </a>
                </div>
            </section>
        </div>
    );
}
