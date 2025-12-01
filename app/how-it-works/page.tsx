export default function HowItWorks() {
    return (
        <div className="pt-20">
            <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-4xl mx-auto mb-16">
                        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
                            How It <span className="text-primary-600">Works</span>
                        </h1>
                        <p className="text-xl text-gray-600">
                            A simple, streamlined process for tokenizing your assets with full compliance
                        </p>
                    </div>

                    {/* Process Steps */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
                        {[
                            { step: '01', title: 'Setup & Configuration', description: 'Define your token parameters, compliance rules, and investor requirements' },
                            { step: '02', title: 'Deploy & Issue', description: 'Deploy smart contracts and issue tokens with automated compliance enforcement' },
                            { step: '03', title: 'Manage & Distribute', description: 'Manage investors, execute corporate actions, and enable secondary trading' },
                        ].map((item, index) => (
                            <div key={index} className="relative">
                                <div className="text-6xl font-bold text-primary-100 mb-4">{item.step}</div>
                                <h3 className="text-2xl font-bold text-gray-900 mb-4">{item.title}</h3>
                                <p className="text-gray-600 text-lg">{item.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-20 gradient-dark text-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-4xl font-bold mb-6">Ready to Get Started?</h2>
                    <p className="text-xl mb-8 text-gray-300">
                        Book a demo to see our platform in action
                    </p>
                    <a href="/contact" className="inline-block px-8 py-4 bg-primary-600 text-white text-lg font-semibold rounded-lg hover:bg-primary-700 transition-all duration-300 transform hover:scale-105">
                        Book a Demo
                    </a>
                </div>
            </section>
        </div>
    );
}
