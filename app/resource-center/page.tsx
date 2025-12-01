import Link from 'next/link';

export default function ResourceCenter() {
    const resources = [
        { title: 'Tokenization Guide', category: 'Guide', description: 'Complete guide to tokenizing real-world assets' },
        { title: 'ERC-3643 Documentation', category: 'Technical', description: 'Technical documentation for the ERC-3643 standard' },
        { title: 'Compliance Handbook', category: 'Legal', description: 'Regulatory compliance requirements for tokenized securities' },
        { title: 'Case Studies', category: 'Success Stories', description: 'Real-world tokenization success stories' },
        { title: 'Webinars & Events', category: 'Education', description: 'Upcoming webinars and industry events' },
        { title: 'Blog Articles', category: 'Insights', description: 'Latest insights and trends in tokenization' },
    ];

    return (
        <div className="pt-20">
            <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-4xl mx-auto mb-16">
                        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
                            Resource <span className="text-primary-600">Centre</span>
                        </h1>
                        <p className="text-xl text-gray-600">
                            Everything you need to know about tokenization and blockchain-based securities
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {resources.map((resource, index) => (
                            <Link
                                key={index}
                                href="#"
                                className="group p-6 rounded-xl bg-white border border-gray-200 hover:border-primary-300 hover:shadow-lg transition-all"
                            >
                                <div className="text-sm text-primary-600 font-semibold mb-2">{resource.category}</div>
                                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors">
                                    {resource.title}
                                </h3>
                                <p className="text-gray-600">{resource.description}</p>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
