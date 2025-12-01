export default function Jobs() {
    const openings = [
        { title: 'Senior Blockchain Engineer', department: 'Engineering', location: 'Remote', type: 'Full-time' },
        { title: 'Smart Contract Developer', department: 'Engineering', location: 'Remote', type: 'Full-time' },
        { title: 'Compliance Manager', department: 'Legal & Compliance', location: 'Luxembourg', type: 'Full-time' },
        { title: 'Product Manager', department: 'Product', location: 'Remote', type: 'Full-time' },
        { title: 'Business Development Manager', department: 'Sales', location: 'Dubai', type: 'Full-time' },
        { title: 'DevOps Engineer', department: 'Engineering', location: 'Remote', type: 'Full-time' },
    ];

    return (
        <div className="pt-20">
            <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-4xl mx-auto mb-16">
                        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
                            Open <span className="text-primary-600">Positions</span>
                        </h1>
                        <p className="text-xl text-gray-600">
                            Join our team and help build the future of tokenization
                        </p>
                    </div>

                    <div className="max-w-4xl mx-auto space-y-4">
                        {openings.map((job, index) => (
                            <div
                                key={index}
                                className="p-6 rounded-xl bg-white border border-gray-200 hover:border-primary-300 hover:shadow-lg transition-all cursor-pointer"
                            >
                                <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                                    <div className="flex-1">
                                        <h3 className="text-xl font-bold text-gray-900 mb-2">{job.title}</h3>
                                        <div className="flex flex-wrap gap-3 text-sm text-gray-600">
                                            <span className="flex items-center">
                                                <span className="w-2 h-2 bg-primary-600 rounded-full mr-2"></span>
                                                {job.department}
                                            </span>
                                            <span className="flex items-center">
                                                <span className="w-2 h-2 bg-primary-600 rounded-full mr-2"></span>
                                                {job.location}
                                            </span>
                                            <span className="flex items-center">
                                                <span className="w-2 h-2 bg-primary-600 rounded-full mr-2"></span>
                                                {job.type}
                                            </span>
                                        </div>
                                    </div>
                                    <button className="mt-4 md:mt-0 px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors">
                                        Apply Now
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
