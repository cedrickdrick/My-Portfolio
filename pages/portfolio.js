import Head from 'next/head';
import { useState } from 'react';

export default function Portfolio() {
    const [filter, setFilter] = useState('*');

    const portfolioItems = [
        { title: "VIP Auto Tires & Service", category: "eCommerce", image: "/img/portfolio/portfolio-1.jpg", tags: ["eCommerce", "Magento"] },
        { title: "VIP Auto Tires & Service", category: "Photography", image: "/img/portfolio/portfolio-2.jpg", tags: ["Photography"] },
        { title: "VIP Auto Tires & Service", category: "Web", image: "/img/portfolio/portfolio-3.jpg", tags: ["eCommerce", "Magento"] },
        { title: "VIP Auto Tires & Service", category: "Photography", image: "/img/portfolio/portfolio-4.jpg", tags: ["eCommerce", "Magento"] },
        { title: "VIP Auto Tires & Service", category: "eCommerce", image: "/img/portfolio/portfolio-5.jpg", tags: ["Photography"] },
        { title: "VIP Auto Tires & Service", category: "Branding", image: "/img/portfolio/portfolio-6.jpg", tags: ["eCommerce", "Magento"] },
        { title: "VIP Auto Tires & Service", category: "Web", image: "/img/portfolio/portfolio-7.jpg", tags: ["eCommerce", "Magento"] },
        { title: "VIP Auto Tires & Service", category: "Photography", image: "/img/portfolio/portfolio-8.jpg", tags: ["Photography"] },
        { title: "VIP Auto Tires & Service", category: "eCommerce", image: "/img/portfolio/portfolio-9.jpg", tags: ["eCommerce", "Magento"] },
    ];

    const filteredItems = filter === '*'
        ? portfolioItems
        : portfolioItems.filter(item => item.category === filter || item.tags.includes(filter));

    return (
        <>
            <Head>
                <title>Portfolio | VideoGraph</title>
                <meta name="description" content="Our Portfolio" />
            </Head>

            {/* Breadcrumb */}
            <div className="bg-gray-800 py-16 text-center relative" style={{ backgroundImage: "url('/img/breadcrumb-bg.jpg')", backgroundSize: 'cover', backgroundPosition: 'center' }}>
                <div className="absolute inset-0 bg-black opacity-50"></div>
                <div className="relative z-10">
                    <h2 className="text-4xl font-bold text-white mb-2">Portfolio</h2>
                    <div className="text-gray-300">
                        <span className="mr-2">Home</span> / <span className="ml-2 text-white">Portfolio</span>
                    </div>
                </div>
            </div>

            {/* Portfolio Section */}
            <section className="py-20 bg-black text-white">
                <div className="container mx-auto px-4">

                    {/* Filters */}
                    <div className="flex flex-wrap justify-center mb-12 space-x-4 md:space-x-8 text-lg font-medium text-gray-400">
                        {['*', 'Branding', 'Digital marketing', 'Web', 'Photography', 'eCommerce'].map(cat => (
                            <button
                                key={cat}
                                className={`hover:text-white pb-2 border-b-2 transition-colors ${filter === cat ? 'text-white border-purple-500' : 'border-transparent'}`}
                                onClick={() => setFilter(cat)}
                            >
                                {cat === '*' ? 'All' : cat}
                            </button>
                        ))}
                    </div>

                    {/* Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredItems.map((item, index) => (
                            <div key={index} className="group relative overflow-hidden rounded">
                                <div className="aspect-w-4 aspect-h-3 bg-gray-800 bg-cover bg-center transition-transform transform group-hover:scale-110 duration-500" style={{ backgroundImage: `url('${item.image}')` }}></div>
                                <div className="absolute inset-0 bg-black bg-opacity-40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                    <div className="text-center p-4">
                                        <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                                        <p className="text-purple-400 text-sm uppercase tracking-wide">{item.tags.join(', ')}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                </div>
            </section>
        </>
    );
}
