import { FiCode, FiUsers, FiLock } from 'react-icons/fi';

export default function PioneerSection() {
    const features = [
        {
            icon: <FiLock className="w-8 h-8" />,
            title: 'Enforce on-chain compliance',
        },
        {
            icon: <FiUsers className="w-8 h-8" />,
            title: 'Identify investors via digital identity',
        },
        {
            icon: <FiCode className="w-8 h-8" />,
            title: 'Open-source suites of smart contracts',
        },
    ];

    return (
        <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Content */}
                    <div>
                        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                            The Pioneer in
                            <br />
                            <span className="text-primary-600">
                                Compliant Tokenization
                            </span>
                        </h2>
                        <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                            Without a standard, we will recreate silos in the era of tokenization. In 2018, we created the open-source ERC-3643 standard to address this issue. Recognized as the sole official ERC standard for compliant tokenization and audited by Hacken, it is now acknowledged by industry giants as the market standard.
                        </p>
                        <div className="space-y-4">
                            {features.map((feature, index) => (
                                <div key={index} className="flex items-start space-x-4">
                                    <div className="flex-shrink-0 text-primary-600">
                                        {feature.icon}
                                    </div>
                                    <div className="text-lg font-medium text-gray-700">
                                        {feature.title}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Visual */}
                    <div className="relative">
                        <div className="aspect-square bg-gradient-to-br from-primary-100 to-primary-200 rounded-3xl flex items-center justify-center">
                            <div className="text-center p-8">
                                <div className="text-6xl font-bold text-primary-600 mb-4">ERC-3643</div>
                                <div className="text-xl text-gray-700 font-medium">Official Standard</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
