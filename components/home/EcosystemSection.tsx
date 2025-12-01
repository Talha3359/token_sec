import { FiUsers, FiAward, FiBriefcase } from 'react-icons/fi';

export default function EcosystemSection() {
    const stats = [
        {
            icon: <FiUsers className="w-8 h-8" />,
            value: '100+',
            label: 'ecosystem partners',
        },
        {
            icon: <FiAward className="w-8 h-8" />,
            value: '7-year',
            label: 'unmatched expertise',
        },
        {
            icon: <FiBriefcase className="w-8 h-8" />,
            value: 'Bridging',
            label: 'banking and tokenization rails',
        },
    ];

    return (
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                        Gain immediate access to a fully
                        <br />
                        <span className="text-primary-600">
                            integrated ecosystem
                        </span>
                    </h2>
                    <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                        We navigate you through the complexities of tokenization by partnering with selected industry leaders. With 7 years of experience and over 120 customers, we have integrated with all necessary tools, ensuring a seamless and efficient process.
                    </p>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                    {stats.map((stat, index) => (
                        <div
                            key={index}
                            className="text-center p-8 rounded-2xl bg-gradient-to-br from-primary-50 to-white border border-primary-100"
                        >
                            <div className="text-primary-600 flex justify-center mb-4">
                                {stat.icon}
                            </div>
                            <div className="text-3xl font-bold text-gray-900 mb-2">
                                {stat.value}
                            </div>
                            <div className="text-gray-600 font-medium">
                                {stat.label}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Featured On */}
                <div className="text-center">
                    <p className="text-sm text-gray-500 uppercase tracking-wider font-semibold mb-8">
                        Featured on
                    </p>
                    <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12 opacity-60">
                        {/* Placeholder for media logos */}
                        <div className="h-10 w-28 bg-gray-200 rounded"></div>
                        <div className="h-10 w-28 bg-gray-200 rounded"></div>
                        <div className="h-10 w-28 bg-gray-200 rounded"></div>
                        <div className="h-10 w-28 bg-gray-200 rounded"></div>
                    </div>
                </div>
            </div>
        </section>
    );
}
