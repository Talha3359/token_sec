export default function ERC3643() {
    return (
        <div className="pt-20">
            <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-4xl mx-auto">
                        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
                            <span className="text-primary-600">ERC-3643</span> Standard
                        </h1>
                        <p className="text-xl text-gray-600 mb-8">
                            The official Ethereum standard for compliant tokenization of real-world assets
                        </p>
                    </div>
                </div>
            </section>

            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
                        Why <span className="text-primary-600">ERC-3643</span>
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {[
                            { title: 'On-Chain Compliance', description: 'Built-in compliance rules enforced automatically at the smart contract level' },
                            { title: 'Interoperability', description: 'Standard interface ensures compatibility across platforms and ecosystems' },
                            { title: 'Identity Management', description: 'Integrated identity verification and investor qualification checks' },
                            { title: 'Transfer Restrictions', description: 'Flexible transfer rules based on jurisdiction, investor type, and holding periods' },
                            { title: 'Audited & Secure', description: 'Thoroughly audited by leading security firms including Hacken' },
                            { title: 'Open Source', description: 'Transparent, community-driven development with public code repositories' },
                        ].map((feature, index) => (
                            <div key={index} className="p-8 rounded-xl bg-gradient-to-br from-gray-50 to-white border border-gray-200 hover:border-primary-300 hover:shadow-lg transition-all">
                                <h3 className="text-2xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                                <p className="text-gray-600 text-lg">{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-20 gradient-dark text-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-4xl font-bold mb-6">Learn More About ERC-3643</h2>
                    <p className="text-xl mb-8 text-gray-300">
                        Explore the technical documentation and join the community
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <a href="https://www.erc3643.org/" target="_blank" rel="noopener noreferrer" className="inline-block px-8 py-4 bg-primary-600 text-white text-lg font-semibold rounded-lg hover:bg-primary-700 transition-all duration-300">
                            Visit ERC3643.org
                        </a>
                        <a href="/contact" className="inline-block px-8 py-4 bg-white text-primary-600 text-lg font-semibold rounded-lg hover:bg-gray-100 transition-all duration-300">
                            Contact Us
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
}
