export default function TRexPlatform() {
    return (
        <div className="pt-20">
            {/* Hero Section */}
            <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-4xl mx-auto">
                        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
                            T-REX <span className="text-primary-600">Platform</span>
                        </h1>
                        <p className="text-xl text-gray-600 mb-8">
                            The complete no-code platform for issuing, managing, and distributing compliant tokenized securities
                        </p>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
                        Platform <span className="text-primary-600">Features</span>
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[
                            {
                                title: 'No-Code Interface',
                                description: 'Intuitive dashboard for managing tokenized securities without technical expertise',
                            },
                            {
                                title: 'Compliance Automation',
                                description: 'Built-in compliance rules and automated enforcement for regulatory requirements',
                            },
                            {
                                title: 'Investor Management',
                                description: 'Complete investor lifecycle management with KYC/AML integration',
                            },
                            {
                                title: 'Corporate Actions',
                                description: 'Automate dividends, voting, and other corporate actions on-chain',
                            },
                            {
                                title: 'Multi-Chain Support',
                                description: 'Deploy tokens on multiple blockchain networks seamlessly',
                            },
                            {
                                title: 'White-Label Solution',
                                description: 'Fully customizable platform with your branding',
                            },
                        ].map((feature, index) => (
                            <div
                                key={index}
                                className="p-6 rounded-xl bg-gradient-to-br from-gray-50 to-white border border-gray-200 hover:border-primary-300 hover:shadow-lg transition-all"
                            >
                                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                                <p className="text-gray-600">{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 gradient-dark text-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-4xl font-bold mb-6">Ready to get started?</h2>
                    <p className="text-xl mb-8 text-gray-300">
                        Book a demo to see how T-REX Platform can transform your tokenization journey
                    </p>
                    <a
                        href="/contact"
                        className="inline-block px-8 py-4 bg-primary-600 text-white text-lg font-semibold rounded-lg hover:bg-primary-700 transition-all duration-300 transform hover:scale-105"
                    >
                        Book a Demo
                    </a>
                </div>
            </section>
        </div>
    );
}
