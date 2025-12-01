export default function TokenizedDebt() {
    return (
        <div className="pt-20">
            <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-4xl mx-auto">
                        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
                            Tokenized <span className="text-primary-600">Debt</span>
                        </h1>
                        <p className="text-xl text-gray-600 mb-8">
                            Issue and manage tokenized bonds, loans, and debt instruments on blockchain
                        </p>
                    </div>
                </div>
            </section>

            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
                        Debt <span className="text-primary-600">Instruments</span>
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[
                            { title: 'Corporate Bonds', description: 'Issue tokenized corporate bonds with automated coupon payments' },
                            { title: 'Government Bonds', description: 'Sovereign debt instruments on blockchain infrastructure' },
                            { title: 'Syndicated Loans', description: 'Streamline loan syndication with tokenized loan participations' },
                            { title: 'Asset-Backed Securities', description: 'Tokenize ABS with transparent underlying asset tracking' },
                            { title: 'Green Bonds', description: 'ESG-compliant bonds with on-chain impact reporting' },
                            { title: 'Convertible Notes', description: 'Smart contract-based convertible debt instruments' },
                        ].map((instrument, index) => (
                            <div key={index} className="p-6 rounded-xl bg-gradient-to-br from-gray-50 to-white border border-gray-200 hover:border-primary-300 hover:shadow-lg transition-all">
                                <h3 className="text-xl font-bold text-gray-900 mb-3">{instrument.title}</h3>
                                <p className="text-gray-600">{instrument.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-20 gradient-dark text-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-4xl font-bold mb-6">Modernize Debt Issuance</h2>
                    <p className="text-xl mb-8 text-gray-300">
                        Discover how tokenization can transform your debt capital markets
                    </p>
                    <a href="/contact" className="inline-block px-8 py-4 bg-primary-600 text-white text-lg font-semibold rounded-lg hover:bg-primary-700 transition-all duration-300 transform hover:scale-105">
                        Learn More
                    </a>
                </div>
            </section>
        </div>
    );
}
