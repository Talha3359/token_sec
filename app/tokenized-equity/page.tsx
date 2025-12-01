export default function TokenizedEquity() {
    return (
        <div className="pt-20">
            <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-4xl mx-auto">
                        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
                            Tokenized <span className="text-primary-600">Private Equity</span>
                        </h1>
                        <p className="text-xl text-gray-600 mb-8">
                            Modernize private equity fundraising and management with blockchain technology
                        </p>
                    </div>
                </div>
            </section>

            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
                        Private Equity <span className="text-primary-600">Benefits</span>
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[
                            { title: 'Faster Fundraising', description: 'Accelerate capital raising with automated compliance and global investor access' },
                            { title: 'Lower Minimums', description: 'Reduce minimum investment amounts to attract a broader investor base' },
                            { title: 'Secondary Trading', description: 'Enable liquidity through compliant secondary market trading' },
                            { title: 'Cap Table Management', description: 'Automated cap table updates and shareholder management' },
                            { title: 'Investor Relations', description: 'Streamlined communication and reporting to stakeholders' },
                            { title: 'Exit Flexibility', description: 'Multiple exit options including token sales and traditional M&A' },
                        ].map((benefit, index) => (
                            <div key={index} className="p-6 rounded-xl bg-gradient-to-br from-gray-50 to-white border border-gray-200 hover:border-primary-300 hover:shadow-lg transition-all">
                                <h3 className="text-xl font-bold text-gray-900 mb-3">{benefit.title}</h3>
                                <p className="text-gray-600">{benefit.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-20 gradient-dark text-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-4xl font-bold mb-6">Transform Your PE Fund</h2>
                    <p className="text-xl mb-8 text-gray-300">
                        Learn how tokenization can revolutionize your private equity operations
                    </p>
                    <a href="/contact" className="inline-block px-8 py-4 bg-primary-600 text-white text-lg font-semibold rounded-lg hover:bg-primary-700 transition-all duration-300 transform hover:scale-105">
                        Schedule Consultation
                    </a>
                </div>
            </section>
        </div>
    );
}
