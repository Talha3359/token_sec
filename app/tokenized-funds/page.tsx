export default function TokenizedFunds() {
    return (
        <div className="pt-20">
            <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-4xl mx-auto">
                        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
                            Tokenized <span className="text-primary-600">Funds</span>
                        </h1>
                        <p className="text-xl text-gray-600 mb-8">
                            Launch and manage tokenized investment funds with institutional-grade compliance
                        </p>
                    </div>
                </div>
            </section>

            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
                        Fund <span className="text-primary-600">Tokenization</span>
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {[
                            { title: 'Money Market Funds', description: 'Tokenized MMFs with instant settlement and 24/7 trading' },
                            { title: 'Hedge Funds', description: 'Bring hedge fund strategies on-chain with compliant tokenization' },
                            { title: 'Venture Capital Funds', description: 'Democratize access to VC investments through tokenized fund shares' },
                            { title: 'Index Funds', description: 'Create tokenized index funds with automated rebalancing' },
                        ].map((fund, index) => (
                            <div key={index} className="p-8 rounded-xl bg-gradient-to-br from-gray-50 to-white border border-gray-200 hover:border-primary-300 hover:shadow-lg transition-all">
                                <h3 className="text-2xl font-bold text-gray-900 mb-4">{fund.title}</h3>
                                <p className="text-gray-600 text-lg">{fund.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-20 gradient-dark text-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-4xl font-bold mb-6">Launch Your Tokenized Fund</h2>
                    <p className="text-xl mb-8 text-gray-300">
                        Get started with our comprehensive fund tokenization solution
                    </p>
                    <a href="/contact" className="inline-block px-8 py-4 bg-primary-600 text-white text-lg font-semibold rounded-lg hover:bg-primary-700 transition-all duration-300 transform hover:scale-105">
                        Contact Us
                    </a>
                </div>
            </section>
        </div>
    );
}
