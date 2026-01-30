import Link from 'next/link';

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-gray-400 py-12 border-t border-gray-800">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

                    {/* Logo & Social */}
                    <div id="contact-social">
                        <div className="text-2xl font-bold uppercase tracking-wider text-white mb-4">
                            <span className="text-white">Video</span><span className="text-purple-500">Graph</span>
                        </div>
                        <div className="flex space-x-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-white hover:bg-purple-500 transition-colors"><i className="fa fa-facebook"></i></a>
                            {/* X (formerly Twitter) - using text X as FA 4.7 lacks the brand icon */}
                            <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-white hover:bg-purple-500 transition-colors"><span className="font-bold font-sans text-lg">X</span></a>
                            <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-white hover:bg-purple-500 transition-colors"><i className="fa fa-instagram"></i></a>
                            <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-white hover:bg-purple-500 transition-colors"><i className="fa fa-linkedin"></i></a>
                            <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-white hover:bg-purple-500 transition-colors"><i className="fa fa-youtube-play"></i></a>
                        </div>
                    </div>

                    {/* About Us */}
                    <div>
                        <h5 className="text-white uppercase font-bold mb-4">About Us</h5>
                        <p className="mb-4">
                            Formed in 2026 by Cedrick  Drick IZABAYO, Videograph is an award-winning, full-service production company.
                        </p>
                        <Link href="/about" className="text-purple-500 hover:text-purple-400 flex items-center">
                            Read more <span className="ml-2">&rarr;</span>
                        </Link>
                    </div>

                    {/* Who We Are */}
                    <div>
                        <h5 className="text-white uppercase font-bold mb-4">Who we are</h5>
                        <ul className="space-y-2">
                            <li><Link href="#" className="hover:text-white transition-colors">Team</Link></li>
                            <li><Link href="#" className="hover:text-white transition-colors">Careers</Link></li>
                            <li><Link href="/contact" className="hover:text-white transition-colors">Contact us</Link></li>
                            <li><Link href="#" className="hover:text-white transition-colors">Locations</Link></li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h5 className="text-white uppercase font-bold mb-4">Newsletter</h5>
                        <p className="mb-4">Subscribe to our newsletter for latest updates.</p>
                        <form className="flex flex-col space-y-2">
                            <input
                                type="email"
                                placeholder="Email"
                                className="bg-gray-800 border border-gray-700 text-white px-4 py-2 focus:outline-none focus:border-purple-500"
                            />
                            <button className="bg-purple-500 text-white px-4 py-2 hover:bg-purple-600 transition-colors uppercase font-bold text-sm">
                                Send
                            </button>
                        </form>
                    </div>

                </div>

                <div className="border-t border-gray-800 mt-12 pt-8 text-center text-sm">
                    <p>&copy; {new Date().getFullYear()} All rights reserved | Template made with &hearts; by <a href="#" className="text-purple-500">Colorlib</a></p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
