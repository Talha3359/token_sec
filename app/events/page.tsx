export default function Events() {
    const upcomingEvents = [
        { title: 'Tokenization Summit 2024', date: 'Dec 15, 2024', location: 'Dubai, UAE', type: 'Conference' },
        { title: 'ERC-3643 Developer Workshop', date: 'Dec 20, 2024', location: 'Online', type: 'Workshop' },
        { title: 'Institutional DeFi Forum', date: 'Jan 10, 2025', location: 'Singapore', type: 'Forum' },
    ];

    const pastEvents = [
        { title: 'Blockchain Finance Week', date: 'Nov 2024', location: 'London, UK' },
        { title: 'RWA Tokenization Conference', date: 'Oct 2024', location: 'New York, USA' },
        { title: 'Digital Assets Summit', date: 'Sep 2024', location: 'Zurich, Switzerland' },
    ];

    return (
        <div className="pt-20">
            <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-4xl mx-auto mb-16">
                        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
                            <span className="text-primary-600">Events</span>
                        </h1>
                        <p className="text-xl text-gray-600">
                            Meet us at industry events and conferences worldwide
                        </p>
                    </div>

                    {/* Upcoming Events */}
                    <div className="mb-16">
                        <h2 className="text-3xl font-bold text-gray-900 mb-8">Upcoming Events</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {upcomingEvents.map((event, index) => (
                                <div key={index} className="p-6 rounded-xl bg-white border border-primary-300 hover:shadow-lg transition-all">
                                    <div className="text-sm text-primary-600 font-semibold mb-2">{event.type}</div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-3">{event.title}</h3>
                                    <p className="text-gray-600 mb-2">{event.date}</p>
                                    <p className="text-gray-600">{event.location}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Past Events */}
                    <div>
                        <h2 className="text-3xl font-bold text-gray-900 mb-8">Past Events</h2>
                        <div className="space-y-4">
                            {pastEvents.map((event, index) => (
                                <div key={index} className="p-6 rounded-xl bg-white border border-gray-200 hover:border-primary-300 transition-all">
                                    <h3 className="text-xl font-bold text-gray-900 mb-2">{event.title}</h3>
                                    <div className="flex gap-4 text-gray-600">
                                        <span>{event.date}</span>
                                        <span>•</span>
                                        <span>{event.location}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
