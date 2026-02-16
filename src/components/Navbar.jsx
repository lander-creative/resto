import { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import { motion } from 'framer-motion';
import { navLinks, heroData } from '../constants';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-dark/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
                }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    {/* Logo */}
                    <Link
                        to="hero"
                        smooth={true}
                        duration={500}
                        className="cursor-pointer"
                    >
                        <h1 className="text-2xl sm:text-3xl font-serif font-bold text-gold">
                            Fine Dining
                        </h1>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex space-x-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.id}
                                to={link.id}
                                smooth={true}
                                duration={500}
                                offset={-80}
                                className="text-white hover:text-gold transition-colors cursor-pointer font-medium"
                            >
                                {link.title}
                            </Link>
                        ))}
                    </div>

                    {/* CTA Button - Desktop */}
                    <div className="hidden md:block">
                        <a
                            href={heroData.ctaLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-gold text-dark px-6 py-3 rounded-full font-semibold hover:bg-gold-light transition-all duration-300 shadow-gold hover:shadow-gold-lg"
                        >
                            {heroData.ctaText}
                        </a>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="md:hidden p-2 text-gold"
                    >
                        <svg
                            className="w-6 h-6"
                            fill="none"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            {mobileMenuOpen ? (
                                <path d="M6 18L18 6M6 6l12 12" />
                            ) : (
                                <path d="M4 6h16M4 12h16M4 18h16" />
                            )}
                        </svg>
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <motion.div
                initial={false}
                animate={mobileMenuOpen ? { height: 'auto', opacity: 1 } : { height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="md:hidden overflow-hidden bg-dark-lighter"
            >
                <div className="px-4 py-6 space-y-4">
                    {navLinks.map((link) => (
                        <Link
                            key={link.id}
                            to={link.id}
                            smooth={true}
                            duration={500}
                            offset={-80}
                            onClick={() => setMobileMenuOpen(false)}
                            className="block text-white hover:text-gold transition-colors cursor-pointer py-2 font-medium"
                        >
                            {link.title}
                        </Link>
                    ))}
                    <a
                        href={heroData.ctaLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block bg-gold text-dark px-6 py-3 rounded-full font-semibold text-center hover:bg-gold-light transition-all duration-300"
                    >
                        {heroData.ctaText}
                    </a>
                </div>
            </motion.div>
        </motion.nav>
    );
};

export default Navbar;
