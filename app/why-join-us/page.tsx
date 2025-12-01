export default function WhyJoinUs() {
    const benefits = [
        { title: 'Cutting-Edge Technology', description: 'Work with the latest blockchain and tokenization technologies' },
        { title: 'Global Impact', description: 'Shape the future of finance and democratize access to investments' },
        { title: 'Talented Team', description: 'Collaborate with world-class engineers, lawyers, and business professionals' },
        { title: 'Growth Opportunities', description: 'Rapid career growth in a fast-paced, innovative environment' },
        { title: 'Competitive Compensation', description: 'Attractive salary packages and equity opportunities' },
        { title: 'Flexible Work', description: 'Remote-friendly culture with flexible working arrangements' },
    ];

    return (
        <div className="pt-20">
            <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-4xl mx-auto mb-16">
                        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
                            Why Join <span className="text-primary-600">TokenSec</span>
                        </h1>
                        <p className="text-xl text-gray-600">
                            Be part of the team revolutionizing finance through tokenization
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {benefits.map((benefit, index) => (
                            <div key={index} className="p-6 rounded-xl bg-white border border-gray-200 hover:border-primary-300 hover:shadow-lg transition-all">
                                <h3 className="text-xl font-bold text-gray-900 mb-3">{benefit.title}</h3>
                                <p className="text-gray-600">{benefit.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-20 gradient-dark text-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-4xl font-bold mb-6">Ready to Join Our Team?</h2>
                    <p className="text-xl mb-8 text-gray-300">
                        Explore our open positions and start your journey with TokenSec
                    </p>
                    <a href="/jobs" className="inline-block px-8 py-4 bg-primary-600 text-white text-lg font-semibold rounded-lg hover:bg-primary-700 transition-all duration-300 transform hover:scale-105">
                        View Open Positions
                    </a>
                </div>
            </section>
        </div>
    );
}
