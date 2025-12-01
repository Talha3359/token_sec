export default function Team() {
    const team = [
        { name: 'Leadership Team', role: 'Executive Leadership', description: 'Experienced executives driving our vision forward' },
        { name: 'Engineering Team', role: 'Technology & Development', description: 'World-class engineers building the future of finance' },
        { name: 'Compliance Team', role: 'Legal & Regulatory', description: 'Experts ensuring regulatory compliance across jurisdictions' },
        { name: 'Business Development', role: 'Partnerships & Growth', description: 'Building relationships with industry leaders worldwide' },
    ];

    return (
        <div className="pt-20">
            <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-4xl mx-auto mb-16">
                        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
                            Our <span className="text-primary-600">Team</span>
                        </h1>
                        <p className="text-xl text-gray-600">
                            Meet the experts building the future of tokenization
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {team.map((member, index) => (
                            <div key={index} className="p-8 rounded-xl bg-white border border-gray-200 hover:border-primary-300 hover:shadow-lg transition-all">
                                <h3 className="text-2xl font-bold text-gray-900 mb-2">{member.name}</h3>
                                <div className="text-primary-600 font-semibold mb-4">{member.role}</div>
                                <p className="text-gray-600 text-lg">{member.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
