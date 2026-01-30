import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';

export default function BlogDetails() {
    const router = useRouter();
    const { slug } = router.query;

    return (
        <>
            <Head>
                <title>Blog Details | VideoGraph</title>
                <meta name="description" content="Blog Details" />
            </Head>

            {/* Hero */}
            <section className="relative py-32 text-center text-white" style={{ backgroundImage: "url('/img/blog/blog-hero.jpg')", backgroundSize: 'cover', backgroundPosition: 'center' }}>
                <div className="absolute inset-0 bg-black opacity-60"></div>
                <div className="container mx-auto px-4 relative z-10">
                    <div className="max-w-3xl mx-auto">
                        <h2 className="text-3xl md:text-5xl font-bold uppercase mb-4 leading-tight">What Makes Users Want to Share a Video on Social Media?</h2>
                        <ul className="flex justify-center space-x-4 md:space-x-8 text-sm md:text-base uppercase tracking-wider text-gray-300">
                            <li>by <span className="text-white font-bold">Krista Starkes</span></li>
                            <li>Jan 03, 2020</li>
                            <li>05 Comment</li>
                        </ul>
                    </div>
                </div>
            </section>

            {/* Content */}
            <section className="py-20 bg-black text-white">
                <div className="container mx-auto px-4">
                    <div className="max-w-3xl mx-auto">

                        <div className="text-gray-400 leading-relaxed space-y-6 mb-12">
                            <p>Videos with a wow factor are always more shareable than those without it. The wow factor is hard to define, but it generally refers to any content that makes viewers think, “Wow!” For example, consider those viral videos of athletes making insanely difficult basketball trick shots, such as shooting a basket while doing a backwards flip on a trampoline.</p>
                            <p>That’s the kind of catchy content that makes people want to share it with their friends. With a little clever marketing, you can put that wow factor to work for your business’ videos.</p>
                        </div>

                        <div className="bg-gray-900 border-l-4 border-purple-500 p-8 mb-12 italic text-lg text-gray-300">
                            <p className="mb-4">"Create horizontal, square and vertical videos that are ready to be exported to your Instagram video stories and posts. Perfect for any social network!"</p>
                            <h6 className="font-bold text-white uppercase not-italic text-sm">- Max Desmarais</h6>
                        </div>

                        <div className="text-gray-400 leading-relaxed space-y-6 mb-12">
                            <p>An average Internet user watches about 1.5 hours of online video every day. This means that video can be a powerful marketing tool for getting your message before the eyes of millions of people. However, not all videos are created equal.</p>
                            <p>Some of them are inherently more shareable on social media than others. Here’s a quick look at how to make users want to share your videos on social media.</p>
                        </div>

                        <div className="flex items-center space-x-4 text-sm text-gray-400 mb-12">
                            <span className="text-purple-500"><i className="fa fa-tag"></i> Tag:</span>
                            <a href="#" className="hover:text-white transition-colors">Wedding</a>
                            <a href="#" className="hover:text-white transition-colors">Event</a>
                            <a href="#" className="hover:text-white transition-colors">Couple</a>
                        </div>

                        {/* Navigation */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-b border-gray-800 py-8 mb-16">
                            <div className="flex items-center space-x-4">
                                <div className="w-20 h-20 bg-gray-800 bg-cover bg-center rounded flex-shrink-0" style={{ backgroundImage: "url('/img/blog/prev.jpg')" }}></div>
                                <div>
                                    <span className="text-xs uppercase text-gray-500 mb-1 block">Previous posts</span>
                                    <h6 className="text-sm font-bold hover:text-purple-500 transition-colors"><Link href="#">Looking for Music & Sounds...</Link></h6>
                                </div>
                            </div>
                            <div className="flex items-center space-x-4 justify-end text-right">
                                <div>
                                    <span className="text-xs uppercase text-gray-500 mb-1 block">Next posts</span>
                                    <h6 className="text-sm font-bold hover:text-purple-500 transition-colors"><Link href="#">Looking for Music & Sounds...</Link></h6>
                                </div>
                                <div className="w-20 h-20 bg-gray-800 bg-cover bg-center rounded flex-shrink-0" style={{ backgroundImage: "url('/img/blog/next.jpg')" }}></div>
                            </div>
                        </div>

                        {/* Comments Form */}
                        <div className="bg-gray-900 p-8 rounded">
                            <h4 className="text-2xl font-bold uppercase mb-8">Leave a comment</h4>
                            <form className="space-y-4">
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    <input type="text" placeholder="Name" className="w-full bg-black border border-gray-700 text-white px-4 py-3 rounded focus:outline-none focus:border-purple-500" />
                                    <input type="text" placeholder="Email" className="w-full bg-black border border-gray-700 text-white px-4 py-3 rounded focus:outline-none focus:border-purple-500" />
                                    <input type="text" placeholder="Website" className="w-full bg-black border border-gray-700 text-white px-4 py-3 rounded focus:outline-none focus:border-purple-500" />
                                </div>
                                <textarea placeholder="Comment" rows="5" className="w-full bg-black border border-gray-700 text-white px-4 py-3 rounded focus:outline-none focus:border-purple-500"></textarea>
                                <button type="submit" className="bg-purple-600 text-white font-bold uppercase py-3 px-8 rounded hover:bg-purple-700 transition-colors">Send Message</button>
                            </form>
                        </div>

                    </div>
                </div>
            </section>
        </>
    );
}
