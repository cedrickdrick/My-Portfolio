import Head from 'next/head';
import Link from 'next/link';

export default function Blog() {
    const posts = [
        { title: "What Makes Users Want to Share a Video on Social Media?", date: "Jan 03, 2020", comments: 5, excerpt: "We recently launched a new website for a Vital client and wanted to share some of the cool features we were able...", image: "img/blog/blog-1.jpg", slug: "what-makes-users-want-to-share" },
        { title: "Bumper Ads: How to Tell a Story in 6 Seconds", date: "Jan 03, 2020", comments: 5, excerpt: "We recently launched a new website for a Vital client and wanted to share some of the cool features we were able...", image: "img/blog/blog-2.jpg", slug: "bumper-ads-story-6-seconds" },
        { title: "Recruitment Marketing for the Digital Age: A Definitive Guide", date: "Jan 03, 2020", comments: 5, excerpt: "We recently launched a new website for a Vital client and wanted to share some of the cool features we were able...", image: "img/blog/blog-3.jpg", slug: "recruitment-marketing-guide" },
        { title: "Say Bonjour! Ola! & Guten Tag! to Our New Team Members", date: "Jan 03, 2020", comments: 5, excerpt: "We recently launched a new website for a Vital client and wanted to share some of the cool features we were able...", image: "img/blog/blog-4.jpg", slug: "say-bonjour-ola-guten-tag" },
        { title: "Pay-Per-Click Marketing: A ‘Nuts & Bolts’ Guide", date: "Jan 03, 2020", comments: 5, excerpt: "We recently launched a new website for a Vital client and wanted to share some of the cool features we were able...", image: "img/blog/blog-5.jpg", slug: "pay-per-click-marketing-guide" },
        { title: "Vital Launches New University Website Design for...", date: "Jan 03, 2020", comments: 5, excerpt: "We recently launched a new website for a Vital client and wanted to share some of the cool features we were able...", image: "img/blog/blog-6.jpg", slug: "vital-launches-new-university-design" },
    ];

    return (
        <>
            <Head>
                <title>Blog | VideoGraph</title>
                <meta name="description" content="Our Blog" />
            </Head>

            {/* Breadcrumb */}
            <div className="bg-gray-800 py-16 text-center relative" style={{ backgroundImage: "url('/img/breadcrumb-bg.jpg')", backgroundSize: 'cover', backgroundPosition: 'center' }}>
                <div className="absolute inset-0 bg-black opacity-50"></div>
                <div className="relative z-10">
                    <h2 className="text-4xl font-bold text-white mb-2">Our Blog</h2>
                    <div className="text-gray-300">
                        <span className="mr-2">Home</span> / <span className="ml-2 text-white">Blog</span>
                    </div>
                </div>
            </div>

            {/* Blog Grid */}
            <section className="py-20 bg-black text-white">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {posts.map((post, index) => (
                            <div key={index} className="bg-gray-900 rounded-lg overflow-hidden hover:shadow-xl transition-shadow border border-gray-800 hover:border-purple-500 group">
                                {/* Image Placeholder if available, else just text card */}
                                {/* <div className="h-48 bg-cover bg-center" style={{ backgroundImage: `url(${post.image})` }}></div> */}

                                <div className="p-6">
                                    <h4 className="text-xl font-bold mb-3 group-hover:text-purple-500 transition-colors">
                                        <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                                    </h4>
                                    <ul className="flex space-x-4 text-xs uppercase text-gray-500 mb-4">
                                        <li>{post.date}</li>
                                        <li>{post.comments} Comment</li>
                                    </ul>
                                    <p className="text-gray-400 mb-6">{post.excerpt}</p>
                                    <Link href={`/blog/${post.slug}`} className="text-white font-bold uppercase text-sm hover:text-purple-500 transition-colors flex items-center">
                                        Read more <span className="ml-2">&rarr;</span>
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Pagination */}
                    <div className="flex justify-center mt-12 space-x-2">
                        <button className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center text-gray-400 hover:bg-purple-600 hover:text-white hover:border-purple-600 transition-colors">&lt;</button>
                        <button className="w-10 h-10 rounded-full bg-purple-600 flex items-center justify-center text-white">1</button>
                        <button className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center text-gray-400 hover:bg-purple-600 hover:text-white hover:border-purple-600 transition-colors">2</button>
                        <button className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center text-gray-400 hover:bg-purple-600 hover:text-white hover:border-purple-600 transition-colors">&gt;</button>
                    </div>
                </div>
            </section>
        </>
    );
}
