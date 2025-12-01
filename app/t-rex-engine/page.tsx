export default function TRexEngine() {
    return (
        <div className="pt-20">
            {/* Hero Section */}
            <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-4xl mx-auto">
                        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
                            T-REX <span className="text-primary-600">Engine</span>
                        </h1>
                        <p className="text-xl text-gray-600 mb-8">
                            Developer-first API and SDK for building custom tokenization solutions with ERC-3643 compliance
                        </p>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
                        Engine <span className="text-primary-600">Capabilities</span>
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {[
                            {
                                title: 'RESTful API',
                                description: 'Comprehensive API for token issuance, management, and compliance operations',
                            },
                            {
                                title: 'Smart Contract Library',
                                description: 'Open-source ERC-3643 compliant smart contracts ready for deployment',
                            },
                            {
                                title: 'SDK Support',
                                description: 'SDKs for JavaScript, Python, and other popular programming languages',
                            },
                            {
                                title: 'Custom Integration',
                                description: 'Flexible architecture for integrating with existing systems and workflows',
                            },
                            {
                                title: 'Developer Tools',
                                description: 'Testing environments, documentation, and code examples',
                            },
                            {
                                title: 'Technical Support',
                                description: 'Dedicated developer support and community resources',
                            },
                        ].map((feature, index) => (
                            <div
                                key={index}
                                className="p-8 rounded-xl bg-gradient-to-br from-gray-50 to-white border border-gray-200 hover:border-primary-300 hover:shadow-lg transition-all"
                            >
                                <h3 className="text-2xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                                <p className="text-gray-600 text-lg">{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Code Example Section */}
            <section className="py-20 gradient-dark text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl font-bold mb-6">Simple Integration</h2>
                        <p className="text-xl text-gray-300">
                            Get started with just a few lines of code
                        </p>
                    </div>
                    <div className="max-w-3xl mx-auto bg-dark-800 rounded-xl p-8 border border-gray-700">
                        <pre className="text-primary-400 overflow-x-auto">
                            <code>{`import { TRexEngine } from '@tokensec/engine';

const engine = new TRexEngine({
  apiKey: 'your-api-key',
  network: 'ethereum'
});

// Issue a new token
const token = await engine.issueToken({
  name: 'My Security Token',
  symbol: 'MST',
  compliance: 'ERC3643'
});`}</code>
                        </pre>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-4xl font-bold text-gray-900 mb-6">Start Building Today</h2>
                    <p className="text-xl text-gray-600 mb-8">
                        Access our developer documentation and start integrating T-REX Engine
                    </p>
                    <a
                        href="/contact"
                        className="inline-block px-8 py-4 bg-primary-600 text-white text-lg font-semibold rounded-lg hover:bg-primary-700 transition-all duration-300 transform hover:scale-105"
                    >
                        Get API Access
                    </a>
                </div>
            </section>
        </div>
    );
}
