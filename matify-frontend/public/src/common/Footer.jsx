import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Youtube, Twitter, Instagram, Linkedin, Gitlab, ArrowUp, Heart } from 'lucide-react';

// --- Data for Footer ---

const socialLinks = [
    { name: 'YouTube', href: '#', icon: <Youtube size={20} /> },
    { name: 'Twitter', href: '#', icon: <Twitter size={20} /> },
    { name: 'Instagram', href: 'https://www.instagram.com/matify.io/', icon: <Instagram size={20} /> },
    { name: 'LinkedIn', href: '#', icon: <Linkedin size={20} /> },
    { name: 'GitLab', href: '#', icon: <Gitlab size={20} /> },
];

const footerNav = [
    { name: 'Snaps', href: '/shots' },
    { name: 'Reels', href: '/reels' },
    { name: 'VFX', href: '/vfx' },
    { name: 'Pricing', href: '/pricing' },
    { name: 'Contact', href: '/contact' }
];

const Footer = () => {
    const [showScrollTop, setShowScrollTop] = useState(false);
    const [scrollProgress, setScrollProgress] = useState(0);

    // Effect to handle showing the scroll-to-top button and progress
    useEffect(() => {
        const handleScroll = () => {
            const totalScroll = document.documentElement.scrollTop;
            const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scroll = `${totalScroll / windowHeight * 100}`;
            
            setScrollProgress(Number(scroll));
            setShowScrollTop(totalScroll > 300);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Function to scroll to the top of the page
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const circumference = 2 * Math.PI * 22; // 2 * pi * radius (radius is 22 for a 48x48 viewbox with 2 stroke)

    return (
        <>
            <footer className="">
                {/* Pink CTA Section */}
                <div className="bg-[#FF2F92] py-20 px-4 text-center">
                    <div className='mt-4 mb-8'>
                        <header className="flex flex-col items-center gap-6">
                            <h1 className="font-semibold md:font-bold font-grotesk text-3xl md:text-5xl  transition text-center text-black mb-5" to="#">
                                If you’re an influencer already, go to next level. If you’re not, become one with Matify.
                            </h1>
  
                            <button style={{ color: "#FF2F92" }} className="bg-white text-[#FF2F92] font-bold py-3 px-8 rounded-sm shadow-lg hover:shadow-xl transition-shadow duration-300 ring-2 ring-transparent focus:outline-none focus:ring-white/50">
                                Create with Matify
                            </button>
                        </header>
                    </div>
                </div>

                {/* Main Black Footer Section */}
                <div className="bg-black">
                    <div className="container mx-auto px-6 py-16  p-10">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

                            {/* Column 1: Brand and Mission */}
                            <div className="flex flex-col text-left lg:col-span-1">
                                <div className="flex items-center gap-2 mb-4">
                                    {/* <img src='_next/logo.jpg' alt="MATIFY Logo" className="w-10 h-6 rounded" />
                                    <h2 className="text-2xl font-bold text-[#FF2F92]">
                                        MATIFY
                                    </h2> */}
                                    <img src='_next/matify.png' alt="MATIFY Logo" className="h-12" />
                                </div>
                                <p className="text-sm text-gray-400 mb-4">The Influencers AI Studio. </p>
                                <p className="text-gray-400 text-sm">
                                    Matify is an AI-powered content creation studio
                                    built for influencers and creators.
                                </p>
                            </div>

                            {/* Column 2: Navigation Links */}
                            <div className="text-left">
                                <h3 className="font-bold text-lg mb-5 text-[#FF2F92] uppercase tracking-wider">Explore</h3>
                                <ul className="space-y-3">
                                    {footerNav.map(item => (
                                        <li key={item.name}>
                                            <Link
                                                to={item.href}
                                                className="text-gray-300 hover:text-white transition-colors duration-300"
                                            >
                                                {item.name}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Column 3: Connect With Us */}
                            <div className="text-left">
                                <h3 className="font-bold text-lg mb-5 text-[#FF2F92] uppercase tracking-wider">Connect</h3>
                                <div className="flex justify-start flex-wrap gap-4">
                                    {socialLinks.map((social) => (
                                        <a
                                            key={social.name}
                                            href={social.href}
                                            aria-label={`Follow us on ${social.name}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="w-10 h-10 flex items-center justify-center bg-gray-800 text-white rounded-sm transition-all duration-300 hover:bg-[#FF2F92] hover:scale-110"
                                        >
                                            {social.icon}
                                        </a>
                                    ))}
                                </div>
                                <div className="mt-6 p-4 bg-gray-900/50 backdrop-blur-sm rounded-sm border border-white/10">
                                    <div className="flex items-center gap-2 mb-2">
                                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                                        <span className="text-sm font-medium text-green-500">New Features</span>
                                    </div>
                                    <p className="text-xs text-gray-400">
                                        Real-time AI video generation, 4K exports, and advanced face swapping now available!
                                    </p>
                                </div>
                            </div>

                            {/* Column 4: Newsletter Subscription */}
                            <div className="text-left">
                                <h3 className="font-bold text-lg mb-4 text-[#FF2F92] uppercase tracking-wider">Stay Updated</h3>
                                <p className="text-gray-400 text-sm mb-4">Get the latest news and special offers directly to your inbox.</p>
                                <form action="#" method="POST" className="flex flex-col gap-2">
                                    <label htmlFor="email-address" className="sr-only">Email address</label>
                                    <input
                                        type="email"
                                        id="email-address"
                                        name="email"
                                        autoComplete="email"
                                        required
                                        className="w-full px-4 py-2 text-white bg-gray-800 border border-gray-700 rounded-sm focus:outline-none focus:ring-2 focus:ring-[#FF2F92]"
                                        placeholder="Enter your email"
                                    />
                                    <button
                                        type="submit"
                                        style={{ backgroundColor: "#FF2F92" }}
                                        className="bg-[#FF2F92] text-white font-semibold px-4 py-2 rounded-sm hover:bg-opacity-80 transition-colors duration-300"
                                    >
                                        Subscribe
                                    </button>
                                </form>

                            </div>
                        </div>
                    </div>

                    {/* --- Bottom Footer Section --- */}
                    <div className="border-t border-white/10">
                        <div className="container mx-auto px-6 py-6">
                            <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                                <div className="flex items-center gap-2 text-gray-400 text-xs sm:text-sm">
                                    <span>© {new Date().getFullYear()} MATIFY. Made with</span>
                                    <Heart size={12} className="text-red-500 animate-pulse" fill="currentColor" />
                                    <span>for creators worldwide.</span>
                                </div>
                                <div className="flex flex-wrap items-center justify-center gap-4">
                                    <Link to="#" className="text-gray-400 hover:text-white text-xs sm:text-sm transition-colors duration-300">
                                        Terms
                                    </Link>
                                    <Link to="#" className="text-gray-400 hover:text-white text-xs sm:text-sm transition-colors duration-300">
                                        Privacy
                                    </Link>
                                    <Link to="#" className="text-gray-400 hover:text-white text-xs sm:text-sm transition-colors duration-300">
                                        Cookies
                                    </Link>
                                    <div className="hidden sm:block w-px h-4 bg-gray-600"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </footer>

            {/* --- Scroll to Top Button with Progress --- */}
            {/* {showScrollTop && (
                <button
                    onClick={scrollToTop}
                    className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-full shadow-xl hover:shadow-2xl hover:scale-110 transition-all duration-300 flex items-center justify-center group"
                    aria-label="Scroll to top"
                >
                    <ArrowUp size={20} className="group-hover:-translate-y-0.5 transition-transform duration-300 z-10" />
                    <svg
                        className="absolute w-full h-full -rotate-90"
                        viewBox="0 0 48 48"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        
                        <circle
                            cx="24"
                            cy="24"
                            r="22"
                            fill="none"
                            strokeWidth="4"
                            className="stroke-gray-700/50"
                        />
                       
                        <circle
                            cx="24"
                            cy="24"
                            r="22"
                            fill="none"
                            strokeWidth="4"
                            className="transition-all duration-300"
                            style={{ stroke: '#FF2F92' }}

                            strokeDasharray={circumference}
                            strokeDashoffset={circumference - (scrollProgress / 100) * circumference}
                        />
                    </svg>
                </button>
            )} */}
        </>
    );
};

export default Footer;