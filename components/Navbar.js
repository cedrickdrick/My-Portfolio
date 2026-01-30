import Link from 'next/link';
import { useState } from 'react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <header className="bg-gray-900 text-white">
            <div className="container mx-auto px-4 py-4 flex justify-between items-center">
                {/* Logo */}
                <div className="text-2xl font-bold uppercase tracking-wider">
                    <Link href="/">
                        <span className="text-white">Video</span><span className="text-purple-500">Graph</span>
                    </Link>
                </div>

                {/* Desktop Menu */}
                <nav className="hidden md:flex space-x-8 items-center">
                    <Link href="/" className="hover:text-purple-500 transition-colors">Home</Link>
                    <Link href="/about" className="hover:text-purple-500 transition-colors">About</Link>
                    <Link href="/portfolio" className="hover:text-purple-500 transition-colors">Portfolio</Link>
                    <Link href="/gallery" className="hover:text-purple-500 transition-colors">Gallery</Link>
                    <Link href="/services" className="hover:text-purple-500 transition-colors">Services</Link>
                    <Link href="/contact" className="hover:text-purple-500 transition-colors">Contact</Link>
                </nav>

                {/* Social Icons (Hidden on mobile for simplicity or kept) */}
                <div className="hidden md:flex space-x-4">
                    <a href="#" className="hover:text-purple-500"><i className="fa fa-facebook"></i> F</a>
                    <a href="#" className="hover:text-purple-500"><i className="fa fa-twitter"></i> T</a>
                    <a href="#" className="hover:text-purple-500"><i className="fa fa-instagram"></i> I</a>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden text-2xl focus:outline-none"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    &#9776;
                </button>
            </div>

            {/* Mobile Menu Dropdown */}
            {isOpen && (
                <div className="md:hidden bg-gray-800 px-4 pt-2 pb-4">
                    <Link href="/" className="block py-2 hover:text-purple-500">Home</Link>
                    <Link href="/about" className="block py-2 hover:text-purple-500">About</Link>
                    <Link href="/portfolio" className="block py-2 hover:text-purple-500">Portfolio</Link>
                    <Link href="/gallery" className="block py-2 hover:text-purple-500">Gallery</Link>
                    <Link href="/services" className="block py-2 hover:text-purple-500">Services</Link>
                    <Link href="/contact" className="block py-2 hover:text-purple-500">Contact</Link>
                </div>
            )}
        </header>
    );
};

export default Navbar;
