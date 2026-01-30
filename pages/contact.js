import Head from 'next/head';

export default function Contact() {
    return (
        <>
            <Head>
                <title>Contact Us | VideoGraph</title>
                <meta name="description" content="Contact VideoGraph" />
            </Head>

            {/* Breadcrumb */}
            <div className="bg-gray-800 py-16 text-center relative" style={{ backgroundImage: "url('/img/breadcrumb-bg.jpg')", backgroundSize: 'cover', backgroundPosition: 'center' }}>
                <div className="absolute inset-0 bg-black opacity-50"></div>
                <div className="relative z-10">
                    <h2 className="text-4xl font-bold text-white mb-2">Contact us</h2>
                    <div className="text-gray-300">
                        <span className="mr-2">Home</span> / <span className="ml-2 text-white">Contact</span>
                    </div>
                </div>
            </div>

            {/* Contact Widget */}
            <section className="py-16 bg-black text-white">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">

                        <div className="p-8 border border-gray-800 rounded hover:border-purple-500 transition-colors">
                            <div className="text-4xl text-purple-500 mb-4">&#9873;</div>
                            <h4 className="text-xl font-bold mb-2">Address</h4>
                            <p className="text-gray-400">KK 30 Ave, Kigali, Rwanda</p>
                        </div>

                        <div className="p-8 border border-gray-800 rounded hover:border-purple-500 transition-colors">
                            <div className="text-4xl text-purple-500 mb-4">&#9742;</div>
                            <h4 className="text-xl font-bold mb-2">Hotline</h4>
                            <p className="text-gray-400">+250 780 280 741</p>
                        </div>

                        <div className="p-8 border border-gray-800 rounded hover:border-purple-500 transition-colors">
                            <div className="text-4xl text-purple-500 mb-4">&#9993;</div>
                            <h4 className="text-xl font-bold mb-2">Email</h4>
                            <p className="text-gray-400">cedrickdrick1@gmail.com</p>
                        </div>

                    </div>
                </div>
            </section>

            {/* Map & Form */}
            <section className="pb-20 bg-black">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

                        {/* Map Placeholder */}
                        <div className="bg-gray-800 h-96 rounded overflow-hidden">
                            <iframe
                                src="https://maps.google.com/maps?q=KK+30+Ave,+Kigali,+Rwanda&t=&z=13&ie=UTF8&iwloc=&output=embed"
                                height="100%" width="100%" style={{ border: 0 }} allowFullScreen="" aria-hidden="false" tabIndex="0">
                            </iframe>
                        </div>

                        {/* Contact Form */}
                        <div>
                            <h3 className="text-2xl font-bold text-white mb-6 uppercase">Get in touch</h3>
                            <form className="space-y-4">
                                <input type="text" placeholder="Name" className="w-full bg-gray-900 border border-gray-800 text-white px-4 py-3 rounded focus:outline-none focus:border-purple-500" />
                                <input type="email" placeholder="Email" className="w-full bg-gray-900 border border-gray-800 text-white px-4 py-3 rounded focus:outline-none focus:border-purple-500" />
                                <input type="text" placeholder="Website" className="w-full bg-gray-900 border border-gray-800 text-white px-4 py-3 rounded focus:outline-none focus:border-purple-500" />
                                <textarea placeholder="Message" rows="5" className="w-full bg-gray-900 border border-gray-800 text-white px-4 py-3 rounded focus:outline-none focus:border-purple-500"></textarea>
                                <button type="submit" className="bg-purple-500 text-white font-bold uppercase py-3 px-8 rounded hover:bg-purple-600 transition-colors">
                                    Send Message
                                </button>
                            </form>
                        </div>

                    </div>
                </div>
            </section>
        </>
    );
}
