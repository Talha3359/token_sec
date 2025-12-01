export default function News() {
    const pressReleases = [
        { title: 'TokenSec Achieves SOC 2 Type II Compliance', date: 'Nov 2024', category: 'Company News' },
        { title: 'Partnership with Leading Financial Institution Announced', date: 'Oct 2024', category: 'Partnership' },
        { title: 'TokenSec Expands to Asian Markets', date: 'Sep 2024', category: 'Expansion' },
        { title: 'New ERC-3643 Features Released', date: 'Aug 2024', category: 'Product Update' },
        { title: '$32 Billion Milestone Reached in Tokenized Assets', date: 'Jul 2024', category: 'Milestone' },
        { title: 'TokenSec Joins Industry Standards Committee', date: 'Jun 2024', category: 'Industry' },
    ];

    return (
        <div className="pt-20">
            <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-4xl mx-auto mb-16">
                        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
                            Press <span className="text-primary-600">Releases</span>
                        </h1>
                        <p className="text-xl text-gray-600">
                            Latest news and announcements from TokenSec
                        </p>
                    </div>

                    <div className="max-w-4xl mx-auto space-y-6">
                        {pressReleases.map((release, index) => (
                            <article
                                key={index}
                                className="p-6 rounded-xl bg-white border border-gray-200 hover:border-primary-300 hover:shadow-lg transition-all cursor-pointer"
                            >
                                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-3">
                                    <span className="text-sm text-primary-600 font-semibold">{release.category}</span>
                                    <span className="text-sm text-gray-500">{release.date}</span>
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 hover:text-primary-600 transition-colors">
                                    {release.title}
                                </h3>
                            </article>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
