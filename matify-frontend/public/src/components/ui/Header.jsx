
// import React, { useState, useEffect, useRef } from 'react';
// import { Link, useLocation, useNavigate } from 'react-router-dom';
// import { Menu, X } from 'lucide-react';
// import { Login } from 'pages/logins/Login';
// import Signup from 'pages/logins/Signup';

// const Header = () => {
//     const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
//     const [activePath, setActivePath] = useState('');
//     const [showLogin, setShowLogin] = useState(false);
//     const [showSignup, setShowSignup] = useState(false);
//     const location = useLocation();
//     const navigate = useNavigate();
//     const observer = useRef(null);

//     const navItems = [
//         { name: 'Snaps', href: '#photo-studio', isSection: true },
//         { name: 'Reels', href: '#video-studio', isSection: true },
//         { name: 'VFX', href: '#visual-effects', isSection: true },
//         { name: 'Avatars', href: '#ai-avatar', isSection: true },
//         { name: 'Edits', href: '#edit-suite', isSection: true },
//         { name: 'Pricing', href: '/pricing', isSection: false },
//         { name: 'Support', href: '/support', isSection: false },
//     ];

//     useEffect(() => {
//         if (location.pathname === '/') {
//             setActivePath(location.hash || '#photo-studio');
//         } else {
//             setActivePath(location.pathname);
//         }

//         observer.current = new IntersectionObserver(
//             (entries) => {
//                 let foundVisible = false;
//                 entries.forEach(entry => {
//                     if (entry.isIntersecting && location.pathname === '/') {
//                         const newHash = `#${entry.target.id}`;
//                         setActivePath(newHash);
//                         window.history.replaceState(null, '', newHash);
//                         foundVisible = true;
//                     }
//                 });
//                 if (!foundVisible && location.pathname === '/' && window.scrollY === 0) {
//                     setActivePath('#photo-studio');
//                     window.history.replaceState(null, '', '#photo-studio');
//                 }
//             },
//             {
//                 rootMargin: '-80px 0px -50% 0px',
//                 threshold: 0,
//             }
//         );

//         const sections = navItems
//             .filter((item) => item.isSection)
//             .map((item) => document.querySelector(item.href))
//             .filter(Boolean);

//         sections.forEach((section) => {
//             if (section) observer.current.observe(section);
//         });

//         const handleScroll = () => {
//             if (window.scrollY === 0 && location.pathname === '/') {
//                 setActivePath('#photo-studio');
//                 window.history.replaceState(null, '', '#photo-studio');
//             }
//         };

//         window.addEventListener('scroll', handleScroll);

//         return () => {
//             if (observer.current) {
//                 sections.forEach((section) => {
//                     if (section) observer.current.unobserve(section);
//                 });
//             }
//             window.removeEventListener('scroll', handleScroll);
//         };
//     }, [location.pathname, location.hash]);

//     const isLinkActive = (href, isSection) => {
//         if (isSection) {
//             return activePath === href;
//         } else {
//             return activePath === href || activePath.startsWith(href + '/');
//         }
//     };

//     const handleSectionClick = (href, e) => {
//         e.preventDefault();
//         if (location.pathname !== '/') {
//             navigate(`/${href}`);
//         } else {
//             const element = document.querySelector(href);
//             if (element) {
//                 element.scrollIntoView({ behavior: 'smooth' });
//                 setActivePath(href);
//             }
//         }
//         setIsMobileMenuOpen(false);
//     };

//     return (
//         <>
//             <header className="fixed top-0 w-auto z-50 bg-black shadow-lg border-b border-black border-opacity-20" style={{ width: "-webkit-fill-available" }}>
//                 <nav className="container mx-auto h-16 flex items-center justify-between px-4">
//                     {/* Desktop Navigation */}
//                     <div className="flex items-center gap-8">
//                         <div className="hidden lg:flex items-center gap-0">
//                             {navItems.map((item, index) => {
//                                 const isActive = isLinkActive(item.href, item.isSection);
//                                 return item.isSection ? (
//                                     <a
//                                         key={index}
//                                         href={item.href}
//                                         onClick={(e) => handleSectionClick(item.href, e)}
//                                         className={`relative px-4 py-2 rounded-sm text-[14px] font-medium transition-all duration-300 ${isActive
//                                             ? 'text-[#FF2F92]'
//                                             : 'text-white hover:text-[#FF2F92] hover:bg-white/10'
//                                             }`}
//                                     >
//                                         <span>{item.name}</span>
//                                         {isActive && (
//                                             <div className="absolute bottom-0 left-0 w-full h-0.5 bg-[#FF2F92] rounded-full"></div>
//                                         )}
//                                     </a>
//                                 ) : (
//                                     <Link
//                                         key={index}
//                                         to={item.href}
//                                         className={`relative px-4 py-2 rounded-sm text-[14px] font-medium transition-all duration-300 ${isActive
//                                             ? 'text-[#FF2F92]'
//                                             : 'text-white hover:text-[#FF2F92] hover:bg-white/10'
//                                             }`}
//                                     >
//                                         <span>{item.name}</span>
//                                         {isActive && (
//                                             <div className="absolute bottom-0 left-0 w-full h-0.5 bg-[#FF2F92] rounded-full"></div>
//                                         )}
//                                     </Link>
//                                 );
//                             })}
//                         </div>
//                     </div>

//                     {/* Desktop Auth Buttons */}
//                     <div className="hidden lg:flex items-center gap-4">
//                         <button
//                             onClick={() => setShowLogin(true)}
//                             style={{ color: "#FF2F92", border: "1px solid #FF2F92" }}
//                             className="py-2 px-3 transition-all duration-300 rounded-sm hover:scale-105 hover:shadow-xl hover:shadow-[#FF2F92]/40 flex items-center"
//                         >
//                             Login
//                         </button>
//                         <button
//                             onClick={() => setShowSignup(true)}
//                             style={{ borderRadius: "6px" }}
//                             className="bg-primary text-white py-2 px-3 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-[#FF2F92]/40 flex items-center"
//                         >
//                             Signup
//                         </button>
//                     </div>

//                     {/* Mobile Menu Toggle Button */}
//                     <div className="lg:hidden flex items-center gap-3">
//                         <Link
//                             to="#"
//                             className="bg-gradient-to-r from-[#FF2F92]/20 to-purple-500/20 text-[#FF2F92] border border-[#FF2F92]/30 px-4 py-2 rounded-sm text-sm font-bold transition-all duration-300"
//                         >
//                             Try Free
//                         </Link>
//                         <button
//                             onClick={() => setIsMobileMenuOpen(true)}
//                             className="text-white p-2 rounded-sm hover:bg-[#FF2F92]/10 border border-[#FF2F92]/20 transition-all duration-300"
//                         >
//                             <Menu size={24} />
//                         </button>
//                     </div>
//                 </nav>
//             </header>
//             <div className="h-16" />

//             {/* Mobile Sidebar Menu (Opens from the right) */}
//             {isMobileMenuOpen && (
//                 <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex justify-end lg:hidden">
//                     <div className="bg-black w-72 h-full shadow-2xl p-6 relative border-l border-[#FF2F92]/20">
//                         <button
//                             onClick={() => setIsMobileMenuOpen(false)}
//                             className="absolute top-4 right-4 text-gray-400 hover:text-white"
//                         >
//                             <X size={24} />
//                         </button>

//                         <nav className="flex flex-col gap-4 mt-12">
//                             {navItems.map((item, index) => {
//                                 const isActive = isLinkActive(item.href, item.isSection);
//                                 return item.isSection ? (
//                                     <a
//                                         key={index}
//                                         href={item.href}
//                                         onClick={(e) => handleSectionClick(item.href, e)}
//                                         className={`block p-3 rounded-sm font-semibold transition-all duration-300 ${isActive
//                                             ? 'text-[#FF2F92] bg-[#FF2F92]/10'
//                                             : 'text-gray-300 hover:text-white hover:bg-white/10'
//                                             }`}
//                                     >
//                                         {item.name}
//                                     </a>
//                                 ) : (
//                                     <Link
//                                         key={index}
//                                         to={item.href}
//                                         onClick={() => setIsMobileMenuOpen(false)}
//                                         className={`block p-3 rounded-sm font-semibold transition-all duration-300 ${isActive
//                                             ? 'text-[#FF2F92] bg-[#FF2F92]/10'
//                                             : 'text-gray-300 hover:text-white hover:bg-white/10'
//                                             }`}
//                                     >
//                                         {item.name}
//                                     </Link>
//                                 );
//                             })}
//                             <div className="border-t border-gray-700 pt-6 mt-4 flex flex-col gap-4">
//                                 <button
//                                     onClick={() => {
//                                         setShowLogin(true);
//                                         setIsMobileMenuOpen(false);
//                                     }}
//                                     style={{ color: "#FF2F92", border: "1px solid #FF2F92" }}
//                                     className="w-full text-center py-3 px-6 rounded-sm font-semibold transition-all duration-300 hover:bg-[#FF2F92]/10"
//                                 >
//                                     Login
//                                 </button>
//                                 <button
//                                     onClick={() => {
//                                         setShowSignup(true);
//                                         setIsMobileMenuOpen(false);
//                                     }}
//                                     style={{ borderRadius: "8px" }}
//                                     className="w-full text-center py-3 px-6 font-bold transition-all duration-300 bg-primary text-white"
//                                 >
//                                     Signup
//                                 </button>
//                             </div>
//                         </nav>
//                     </div>
//                 </div>
//             )}

//             {/* Login Modal */}
//             {showLogin && (
//                 <div className="fixed inset-0 z-50 flex items-center justify-center bg-opacity-70 backdrop-blur-sm">
//                     <div className="bg-[#000000db] rounded-sm p-8 max-w-md w-full mx-4 border border-[#FF2F92]/30 relative">
//                         <button
//                             onClick={() => setShowLogin(false)}
//                             className="absolute top-4 right-4 text-gray-400 hover:text-white"
//                         >
//                             <X size={24} />
//                         </button>
//                         <Login
//                             onClose={() => setShowLogin(false)}
//                             onSwitchToSignup={() => {
//                                 setShowLogin(false);
//                                 setShowSignup(true);
//                             }}
//                         />
//                     </div>
//                 </div>
//             )}

//             {/* Signup Modal */}
//             {showSignup && (
//                 <div className="fixed inset-0 z-50 flex items-center justify-center bg-opacity-70 backdrop-blur-sm">
//                     <div className="bg-[#000000db] rounded-sm p-8 max-w-md w-full mx-4 border border-[#FF2F92]/30 relative">
//                         <button
//                             onClick={() => setShowSignup(false)}
//                             className="absolute top-4 right-4 text-gray-400 hover:text-white"
//                         >
//                             <X size={24} />
//                         </button>
//                         <Signup
//                             onClose={() => setShowSignup(false)}
//                             onSwitchToLogin={() => {
//                                 setShowSignup(false);
//                                 setShowLogin(true);
//                             }}
//                         />
//                     </div>
//                 </div>
//             )}
//         </>
//     );
// };

// export default Header;

import React from 'react'

const Header = () => {
  return (
    <div>Header</div>
  )
}

export default Header