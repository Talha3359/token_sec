import { FiShield, FiLayers, FiLink } from 'react-icons/fi';

export default function ComplianceSection() {
    const benefits = [
        {
            icon: <FiShield className="w-10 h-10" />,
            title: 'On-chain compliance and controls',
        },
        {
            icon: <FiLayers className="w-10 h-10" />,
            title: 'Support both private and public blockchains',
        },
        {
            icon: <FiLink className="w-10 h-10" />,
            title: 'Natively compatible with the Web3 ecosystem',
        },
    ];

    return (
        <section className="py-20 gradient-dark text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">
                        Interoperable and Compliant
                        <br />
                        <span className="text-primary-400">by Design</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {benefits.map((benefit, index) => (
                        <div
                            key={index}
                            className="flex flex-col items-center text-center p-6 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all duration-300"
                        >
                            <div className="text-primary-400 mb-4">
                                {benefit.icon}
                            </div>
                            <h3 className="text-xl font-semibold">
                                {benefit.title}
                            </h3>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
