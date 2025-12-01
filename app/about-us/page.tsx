export default function AboutUs() {
    return (
        <div className="pt-20">
            <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-4xl mx-auto mb-16">
                        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
                            Our <span className="text-primary-600">Vision</span>
                        </h1>
                        <p className="text-xl text-gray-600">
                            Building the future of compliant onchain finance
                        </p>
                    </div>

                    <div className="prose prose-lg max-w-4xl mx-auto">
                        <p className="text-lg text-gray-700 leading-relaxed mb-6">
                            TokenSec is pioneering the institutional onchain operating system for financial institutions to compliantly issue, manage, and distribute blockchain-based assets. Since 2017, we've been at the forefront of the tokenization revolution, creating the standards and infrastructure that power the future of finance.
                        </p>
                        <p className="text-lg text-gray-700 leading-relaxed mb-6">
                            Our mission is to democratize access to financial markets while maintaining the highest standards of regulatory compliance and security. We believe that tokenization will unlock trillions of dollars in previously illiquid assets and create new opportunities for investors worldwide.
                        </p>
                        <p className="text-lg text-gray-700 leading-relaxed">
                            With over $32 billion tokenized across 120+ successful use cases, we've proven that compliant tokenization is not just possible—it's the future of finance.
                        </p>
                    </div>
                </div>
            </section>

            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
                        Our <span className="text-primary-600">Values</span>
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                title: 'Innovation', description: 'Pushing the boundaries of what\'s possible in tokenization'
                            },
                            { title: 'Compliance', description: 'Maintaining the highest standards of regulatory adherence' },
                            { title: 'Transparency', description: 'Open-source development and clear communication' },
                        ].map((value, index) => (
                            <div key={index} className="text-center p-8 rounded-xl bg-gradient-to-br from-gray-50 to-white border border-gray-200">
                                <h3 className="text-2xl font-bold text-gray-900 mb-4">{value.title}</h3>
                                <p className="text-gray-600 text-lg">{value.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
