import Head from 'next/head';
import fs from 'fs';
import path from 'path';
import React from 'react';

export default function Gallery({ galleryData }) {
    const [activeTab, setActiveTab] = React.useState('All');

    const categories = ['All', ...Object.keys(galleryData)];

    // Flatten images for 'All' view
    const allImages = Object.entries(galleryData).flatMap(([category, images]) =>
        images.map(img => ({ ...img, category }))
    );

    const displayedImages = activeTab === 'All'
        ? allImages
        : galleryData[activeTab]?.map(img => ({ ...img, category: activeTab })) || [];

    return (
        <>
            <Head>
                <title>Gallery | VideoGraph</title>
                <meta name="description" content="Our Photo Gallery" />
            </Head>

            {/* Breadcrumb */}
            <div className="bg-gray-800 py-16 text-center relative" style={{ backgroundImage: "url('/img/breadcrumb-bg.jpg')", backgroundSize: 'cover', backgroundPosition: 'center' }}>
                <div className="absolute inset-0 bg-black opacity-50"></div>
                <div className="relative z-10">
                    <h2 className="text-4xl font-bold text-white mb-2">Gallery</h2>
                    <div className="text-gray-300">
                        <span className="mr-2">Home</span> / <span className="ml-2 text-white">Gallery</span>
                    </div>
                </div>
            </div>

            {/* Gallery Section */}
            <section className="py-20 bg-black text-white">
                <div className="container mx-auto px-4">

                    {/* Tabs */}
                    <div className="flex flex-wrap justify-center mb-12 space-x-2 md:space-x-8">
                        {categories.map(cat => (
                            <button
                                key={cat}
                                onClick={() => setActiveTab(cat)}
                                className={`text-lg font-bold uppercase py-2 px-4 border-b-2 transition-colors ${activeTab === cat ? 'text-white border-purple-500' : 'text-gray-500 border-transparent hover:text-gray-300'}`}
                            >
                                {cat.charAt(0).toUpperCase() + cat.slice(1)}
                            </button>
                        ))}
                    </div>

                    {/* Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {displayedImages.map((item, index) => (
                            <div key={index} className="group relative overflow-hidden rounded-lg bg-gray-900 border border-gray-800">
                                <div className="aspect-w-4 aspect-h-3">
                                    <img
                                        src={item.src}
                                        alt={item.name}
                                        className="object-cover w-full h-full transform transition-transform duration-500 group-hover:scale-110"
                                        loading="lazy"
                                    />
                                </div>
                                <div className="absolute inset-0 bg-black bg-opacity-40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                                    <span className="bg-purple-600 text-white text-xs font-bold px-3 py-1 rounded uppercase tracking-wider">
                                        {item.category}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>

                    {displayedImages.length === 0 && (
                        <p className="text-center text-gray-500 mt-10">No images found.</p>
                    )}

                </div>
            </section>
        </>
    );
}

export async function getStaticProps() {
    const imgDir = path.join(process.cwd(), 'public', 'img');
    // Including directories that likely contain content images
    const categories = ['portfolio', 'work', 'about', 'team', 'blog'];

    const galleryData = {};

    categories.forEach(cat => {
        const dir = path.join(imgDir, cat);
        if (fs.existsSync(dir)) {
            try {
                const files = fs.readdirSync(dir);
                const images = files.filter(file => {
                    const ext = path.extname(file).toLowerCase();
                    return ['.jpg', '.jpeg', '.png', '.webp'].includes(ext);
                }).map(file => ({
                    name: file,
                    src: `/img/${cat}/${file}`
                }));

                if (images.length > 0) {
                    galleryData[cat] = images;
                }
            } catch (e) {
                console.error(`Error reading directory ${dir}:`, e);
            }
        }
    });

    return {
        props: {
            galleryData,
        },
    };
}
