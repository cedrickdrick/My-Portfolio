import Head from 'next/head';

export default function Services() {
    const services = [
        { title: "Scriptwriting and editing", icon: "/img/icons/si-2.png", desc: "Whether you’re halfway through the editing process, or you haven’t even started, our post production services can put the finishing touches." },
        { title: "Motion graphics", icon: "/img/icons/si-1.png", desc: "Whether you’re halfway through the editing process, or you haven’t even started, our post production services can put the finishing touches." },
        { title: "Scriptwriting and editing", icon: "/img/icons/si-2.png", desc: "Whether you’re halfway through the editing process, or you haven’t even started, our post production services can put the finishing touches." },
        { title: "Video distribution", icon: "/img/icons/si-3.png", desc: "Whether you’re halfway through the editing process, or you haven’t even started, our post production services can put the finishing touches." },
        { title: "Video hosting", icon: "/img/icons/si-4.png", desc: "Whether you’re halfway through the editing process, or you haven’t even started, our post production services can put the finishing touches." },
        { title: "Video hosting", icon: "/img/icons/si-4.png", desc: "Whether you’re halfway through the editing process, or you haven’t even started, our post production services can put the finishing touches." },
    ];

    return (
        <>
            <Head>
                <title>Our Services | VideoGraph</title>
                <meta name="description" content="VideoGraph Services" />
            </Head>

            {/* Breadcrumb */}
            <div className="bg-gray-800 py-16 text-center relative" style={{ backgroundImage: "url('/img/breadcrumb-bg.jpg')", backgroundSize: 'cover', backgroundPosition: 'center' }}>
                <div className="absolute inset-0 bg-black opacity-50"></div>
                <div className="relative z-10">
                    <h2 className="text-4xl font-bold text-white mb-2">Our Services</h2>
                    <div className="text-gray-300">
                        <span className="mr-2">Home</span> / <span className="ml-2 text-white">Services</span>
                    </div>
                </div>
            </div>

            {/* Services Grid */}
            <section className="py-20 bg-black text-white">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {services.map((service, index) => (
                            <div key={index} className="p-8 border border-gray-800 hover:border-purple-500 transition-colors rounded group">
                                <div className="mb-6">
                                    {/* Assuming images are in public/img/icons. Using separate file names or logic can be improved */}
                                    <img src={service.icon} alt={service.title} className="bg-white p-2 rounded-full h-16 w-16 object-contain" />
                                </div>
                                <h4 className="text-xl font-bold mb-4 group-hover:text-purple-500 transition-colors">{service.title}</h4>
                                <p className="text-gray-400">{service.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Call to Action */}
            <section className="py-20 relative text-center text-white" style={{ backgroundImage: "url('/img/calltos-bg.jpg')", backgroundSize: 'cover', backgroundPosition: 'center' }}>
                <div className="absolute inset-0 bg-blue-900 opacity-80"></div>
                <div className="container mx-auto px-4 relative z-10">
                    <div className="max-w-3xl mx-auto">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4 uppercase">Create awesome videos with Wideo’s powerful features</h2>
                        <p className="mb-8 text-lg text-gray-300">Wideo combines all the features you need to easily create professional videos and presentations</p>
                        <a href="#" className="inline-block bg-purple-500 text-white font-bold py-3 px-8 rounded hover:bg-purple-600 transition-colors uppercase">
                            Start your stories
                        </a>
                    </div>
                </div>
            </section>
        </>
    );
}
