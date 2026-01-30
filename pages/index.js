import Head from 'next/head';
import Link from 'next/link';

export default function Home() {
    return (
        <>
            <Head>
                <title>VideoGraph | Home</title>
                <meta name="description" content="Videograph Portfolio Template" />
            </Head>

            {/* Hero Section */}
            <section className="relative h-screen flex items-center bg-gray-900 overflow-hidden">
                {/* Background Image */}
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-black opacity-40 z-10"></div>
                    <img
                        src="/img/hero/hero-1.jpg"
                        alt="Hero Background"
                        className="w-full h-full object-cover"
                    />
                </div>

                {/* Content */}
                <div className="container mx-auto px-4 relative z-20 text-white">
                    <div className="max-w-3xl">
                        <span className="block text-purple-500 uppercase tracking-widest font-bold mb-4">
                            For website and video editing
                        </span>
                        <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
                            Cedrick Drick’s <br /> Portfolio
                        </h1>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                            <Link href="/contact" className="inline-block bg-purple-600 hover:bg-purple-700 text-white font-bold py-4 px-8 rounded-full transition-transform transform hover:scale-105 uppercase tracking-wider text-center">
                                Hire Me
                            </Link>
                            <a href="/CV.pdf" download className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-8 rounded-full transition-transform transform hover:scale-105 uppercase tracking-wider text-center flex items-center justify-center">
                                <i className="fa fa-download mr-2"></i> Download CV
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* Services Section */}
            <section className="py-24 bg-black text-white">
                <div className="container mx-auto px-4">
                    <div className="flex flex-wrap -mx-4">
                        <div className="w-full lg:w-1/3 px-4 mb-12 lg:mb-0">
                            <div className="mb-8">
                                <span className="text-purple-500 font-bold uppercase tracking-wider text-sm">Our services</span>
                                <h2 className="text-4xl font-bold mt-2 mb-4">What We do?</h2>
                                <p className="text-gray-400 leading-relaxed mb-8">
                                    If you hire a videographer of our team you will get a video professional to make a custom
                                    video for your business and, once the project is over.
                                </p>
                                <Link href="/services" className="inline-flex items-center text-white font-bold uppercase hover:text-purple-500 transition-colors">
                                    View all services <span className="ml-2">&rarr;</span>
                                </Link>
                            </div>
                        </div>

                        <div className="w-full lg:w-2/3 px-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                {[
                                    { title: "Motion graphics", icon: "/img/icons/si-1.png" },
                                    { title: "Scriptwriting and editing", icon: "/img/icons/si-2.png" },
                                    { title: "Video distribution", icon: "/img/icons/si-3.png" },
                                    { title: "Video hosting", icon: "/img/icons/si-4.png" }
                                ].map((s, i) => (
                                    <div key={i} className="flex items-start p-6 rounded-lg hover:bg-gray-900 transition-colors group">
                                        <div className="mr-6 flex-shrink-0 bg-gray-800 p-3 rounded-full group-hover:bg-purple-600 transition-colors">
                                            <img src={s.icon} alt={s.title} className="w-8 h-8 object-contain" />
                                        </div>
                                        <div>
                                            <h4 className="text-xl font-bold mb-3">{s.title}</h4>
                                            <p className="text-gray-400 text-sm">Whether you’re halfway through the editing process, or you haven’t even started, our post production services can put the finishing touches.</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Work Preview Section (Mini Portfolio) */}
            <section className="py-20 bg-gray-900 text-white">
                <div className="container mx-auto px-4 mb-12 text-center">
                    <span className="text-purple-500 font-bold uppercase tracking-wider text-sm">Latest Work</span>
                    <h2 className="text-4xl font-bold mt-2">Our Recent Projects</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
                    {[1, 2, 3, 4].map((n) => (
                        <div key={n} className="relative group h-80 overflow-hidden">
                            <img
                                src={`/img/work/work-${n}.jpg`}
                                alt={`Work ${n}`}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-4">
                                <div className="text-center transform translate-y-4 group-hover:translate-y-0 transition-transform">
                                    <h4 className="text-xl font-bold mb-1">Project Title {n}</h4>
                                    <span className="text-purple-400 text-sm uppercase">Category</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="text-center mt-12">
                    <Link href="/portfolio" className="inline-block border-2 border-white text-white font-bold py-3 px-8 rounded-full hover:bg-white hover:text-black transition-colors uppercase tracking-wider">
                        View more work
                    </Link>
                </div>
            </section>

            {/* Counter Section */}
            <section className="py-20 bg-black text-white">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        {[
                            { num: "230", label: "Completed Projects", icon: "/img/icons/ci-1.png" },
                            { num: "1068", label: "Happy Clients", icon: "/img/icons/ci-2.png" },
                            { num: "230", label: "Perspective Clients", icon: "/img/icons/ci-3.png" },
                            { num: "230", label: "Awards Won", icon: "/img/icons/ci-4.png" },
                        ].map((item, idx) => (
                            <div key={idx} className="p-4">
                                <img src={item.icon} alt={item.label} className="mx-auto mb-4 h-12 object-contain filter invert" style={{ filter: 'brightness(0) invert(1)' }} />
                                {/* Note: Invert filter is a hack for dark icons on dark bg if they are black. Adjust if icons are white already. */}
                                <h2 className="text-5xl font-bold mb-2 text-purple-500">{item.num}</h2>
                                <p className="text-gray-400 uppercase text-sm tracking-widest">{item.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Team Section */}
            <section className="py-24 bg-gray-900 text-white relative" style={{ backgroundImage: "url('/img/team-bg.jpg')", backgroundSize: 'cover', backgroundAttachment: 'fixed' }}>
                <div className="absolute inset-0 bg-black opacity-80"></div>
                <div className="container mx-auto px-4 relative z-10">
                    <div className="text-center mb-16">
                        <span className="text-purple-500 font-bold uppercase tracking-wider text-sm">Nice to meet</span>
                        <h2 className="text-4xl font-bold mt-2">Our Team</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            { name: "Amanda Stone", role: "Videographer", img: "/img/team/team-1.jpg" },
                            { name: "Amanda Stone", role: "Director", img: "/img/team/team-2.jpg" },
                            { name: "Amanda Stone", role: "Editor", img: "/img/team/team-3.jpg" },
                            { name: "Amanda Stone", role: "Producer", img: "/img/team/team-4.jpg" },
                        ].map((member, i) => (
                            <div key={i} className="bg-gray-800 rounded-lg overflow-hidden group hover:-translate-y-2 transition-transform duration-300">
                                <div className="h-80 overflow-hidden">
                                    <img src={member.img} alt={member.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                </div>
                                <div className="p-6 text-center">
                                    <h4 className="text-xl font-bold mb-1">{member.name}</h4>
                                    <p className="text-purple-400 text-sm uppercase mb-4">{member.role}</p>
                                    <div className="flex justify-center space-x-4 text-gray-400">
                                        <a href="#" className="hover:text-white"><i className="fa fa-facebook"></i> F</a>
                                        <a href="#" className="hover:text-white"><i className="fa fa-twitter"></i> T</a>
                                        <a href="#" className="hover:text-white"><i className="fa fa-instagram"></i> I</a>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="text-center mt-12">
                        <a href="#" className="inline-block bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-8 rounded transition-colors uppercase">Meet Our Team</a>
                    </div>
                </div>
            </section>

            {/* Call to Action */}
            <section className="py-24 relative bg-purple-900">
                <div className="absolute inset-0 overflow-hidden">
                    <img src="/img/callto-bg.jpg" className="w-full h-full object-cover opacity-30" alt="CTA BG" />
                </div>
                <div className="container mx-auto px-4 relative z-10 text-center">
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
                        Fresh Ideas, Fresh Moments <br /> Giving Wings to your Stories.
                    </h2>
                    <p className="text-purple-200 text-xl mb-10 font-light">INC5000, Best places to work 2019</p>
                    <Link href="/contact" className="inline-block bg-white text-purple-900 hover:bg-gray-100 font-bold py-4 px-10 rounded-full transition-colors uppercase tracking-widest text-sm shadow-lg">
                        Start your stories
                    </Link>
                </div>
            </section>
        </>
    );
}
