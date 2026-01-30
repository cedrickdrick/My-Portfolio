import Head from 'next/head';

export default function About() {
    return (
        <>
            <Head>
                <title>About Us | VideoGraph</title>
                <meta name="description" content="About VideoGraph production company" />
            </Head>

            {/* Breadcrumb */}
            <div className="bg-gray-800 py-16 text-center relative" style={{ backgroundImage: "url('/img/breadcrumb-bg.jpg')", backgroundSize: 'cover', backgroundPosition: 'center' }}>
                <div className="absolute inset-0 bg-black opacity-50"></div>
                <div className="relative z-10">
                    <h2 className="text-4xl font-bold text-white mb-2">About us</h2>
                    <div className="text-gray-300">
                        <span className="mr-2">Home</span> / <span className="ml-2 text-white">About</span>
                    </div>
                </div>
            </div>

            {/* About Section */}
            <section className="py-20 bg-black">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

                        {/* Images Grid */}
                        <div className="grid grid-cols-2 gap-4">
                            <div className="h-64 bg-gray-700 bg-cover bg-center rounded" style={{ backgroundImage: "url('/img/about/about-1.jpg')" }}></div>
                            <div className="space-y-4">
                                <div className="h-32 bg-gray-700 bg-cover bg-center rounded" style={{ backgroundImage: "url('/img/about/about-2.jpg')" }}></div>
                                <div className="h-32 bg-gray-700 bg-cover bg-center rounded" style={{ backgroundImage: "url('/img/about/about-3.jpg')" }}></div>
                            </div>
                        </div>

                        {/* Text Content */}
                        <div className="text-white">
                            <span className="text-purple-500 uppercase tracking-widest text-sm font-bold mb-2 block">About videograph</span>
                            <h2 className="text-3xl font-bold mb-8 uppercase">Who we are?</h2>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-8">
                                <div>
                                    <div className="mb-4 text-purple-500">
                                        {/* Icon placeholder */}
                                        <span className="text-4xl">&#9658;</span>
                                    </div>
                                    <h4 className="text-xl font-bold mb-2">Video distribution</h4>
                                    <p className="text-gray-400">Whether you’re halfway through the editing process, or you.</p>
                                </div>
                                <div>
                                    <div className="mb-4 text-purple-500">
                                        {/* Icon placeholder */}
                                        <span className="text-4xl">&#9729;</span>
                                    </div>
                                    <h4 className="text-xl font-bold mb-2">Video hosting</h4>
                                    <p className="text-gray-400">Whether you’re halfway through the editing process, or you.</p>
                                </div>
                            </div>

                            <p className="text-gray-400 leading-relaxed">
                                Formed in 2026 by Cedrick  Drick IZABAYO, Videoprah is an award-winning, full-service
                                production company specializing in commercial, broadcast, tourism & action sport video
                                production services has been featured.
                            </p>
                        </div>

                    </div>
                </div>
            </section>
        </>
    );
}
