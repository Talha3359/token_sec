export default function Press() {
    return (
        <div className="pt-20">
            <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-4xl mx-auto mb-16">
                        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
                            Press & <span className="text-primary-600">Media Kit</span>
                        </h1>
                        <p className="text-xl text-gray-600">
                            Resources for journalists and media professionals
                        </p>
                    </div>

                    <div className="max-w-4xl mx-auto">
                        {/* Company Information */}
                        <div className="mb-12 p-8 rounded-xl bg-white border border-gray-200">
                            <h2 className="text-2xl font-bold text-gray-900 mb-4">Company Information</h2>
                            <div className="space-y-3 text-gray-700">
                                <p><strong>Company Name:</strong> TokenSec</p>
                                <p><strong>Founded:</strong> 2017</p>
                                <p><strong>Headquarters:</strong> Luxembourg</p>
                                <p><strong>Industry:</strong> Blockchain Technology, Financial Services</p>
                                <p><strong>Specialization:</strong> Compliant Tokenization, ERC-3643 Standard</p>
                            </div>
                        </div>

                        {/* Media Resources */}
                        <div className="mb-12">
                            <h2 className="text-2xl font-bold text-gray-900 mb-6">Media Resources</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {[
                                    { title: 'Company Logo', description: 'Download high-resolution logos' },
                                    { title: 'Brand Guidelines', description: 'Our brand identity and usage guidelines' },
                                    { title: 'Product Screenshots', description: 'Platform and product images' },
                                    { title: 'Executive Photos', description: 'High-resolution headshots' },
                                ].map((resource, index) => (
                                    <div key={index} className="p-6 rounded-xl bg-white border border-gray-200 hover:border-primary-300 hover:shadow-lg transition-all cursor-pointer">
                                        <h3 className="text-lg font-bold text-gray-900 mb-2">{resource.title}</h3>
                                        <p className="text-gray-600">{resource.description}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Media Contact */}
                        <div className="p-8 rounded-xl gradient-dark text-white">
                            <h2 className="text-2xl font-bold mb-4">Media Contact</h2>
                            <p className="text-gray-300 mb-4">
                                For press inquiries, interviews, or additional information:
                            </p>
                            <p className="text-lg">
                                <strong>Email:</strong> press@tokensec.com
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
