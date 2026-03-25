// import React, { useEffect, useRef, useState } from 'react';
// import { Camera, Sparkles, Zap, Stars } from 'lucide-react';
// import Footer from 'common/Footer';
// // --- Icon Components for Video Tags ---
// const StarIcon = ({ className }) => (
//   <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={className}>
//     <path fillRule="evenodd" d="M10.868 2.884c.321-.662 1.215-.662 1.536 0l1.681 3.468 3.82.556c.734.107 1.028.986.494 1.49l-2.766 2.694.653 3.803c.124.722-.644 1.28-1.31.956L10 13.4l-3.414 1.795c-.666.324-1.434-.234-1.31-.956l.653-3.803-2.766-2.694c-.534-.504-.24-1.383.494-1.49l3.82-.556 1.681-3.468z" clipRule="evenodd" />
//   </svg>
// );

// const SparklesIcon = ({ className }) => (
//   <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={className}>
//     <path fillRule="evenodd" d="M10 2a.75.75 0 01.75.75v1.5a.75.75 0 01-1.5 0v-1.5A.75.75 0 0110 2zM5.05 3.55a.75.75 0 011.06 0l1.06 1.06a.75.75 0 01-1.06 1.06l-1.06-1.06a.75.75 0 010-1.06zm9.9 0a.75.75 0 010 1.06l-1.06 1.06a.75.75 0 11-1.06-1.06l1.06-1.06a.75.75 0 011.06 0zM2 10a.75.75 0 01.75-.75h1.5a.75.75 0 010 1.5h-1.5A.75.75 0 012 10zm14.25.75a.75.75 0 000-1.5h-1.5a.75.75 0 000 1.5h1.5zM5.05 16.45a.75.75 0 01-1.06 0l-1.06-1.06a.75.75 0 011.06-1.06l1.06 1.06a.75.75 0 010 1.06zm9.9 0a.75.75 0 010-1.06l1.06-1.06a.75.75 0 111.06 1.06l-1.06 1.06a.75.75 0 01-1.06 0zM10 18a.75.75 0 01-.75-.75v-1.5a.75.75 0 011.5 0v1.5A.75.75 0 0110 18z" clipRule="evenodd" />
//   </svg>
// );

// const ArrowsRightLeftIcon = ({ className }) => (
//   <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={className}>
//     <path fillRule="evenodd" d="M13.28 3.22a.75.75 0 010 1.06L6.34 11.25a.75.75 0 01-1.06 0l-2.22-2.22a.75.75 0 011.06-1.06L5.81 9.69l6.41-6.41a.75.75 0 011.06 0zm-3.53 8.23a.75.75 0 011.06 0l2.22 2.22a.75.75 0 01-1.06 1.06L10.31 13.03l-6.41 6.41a.75.75 0 01-1.06-1.06l7.47-7.47z" clipRule="evenodd" />
//   </svg>
// );

// // --- Combined and Unified Styles ---
// const unifiedStyles = `
//   /* --- Global Page Styles --- */
//   .page-container {
//     min-height: 100vh;
//   }

//   /* --- Preloader --- */
//   .preload-shimmer {
//     position: absolute;
//     top: 0;
//     left: 0;
//     width: 100%;
//     height: 100%;
//     z-index: 2;
//     opacity: 1;
//     transition: opacity 0.8s ease-out;
//     border-radius: 1rem;
//     overflow: hidden;
//     background: linear-gradient(110deg, #161b22, #1a2029, #161b22);
//     background-size: 200% 100%;
//     animation: shimmer 2s linear infinite;
//   }

//   @keyframes shimmer {
//     0% { background-position: 200% 0; }
//     100% { background-position: -200% 0; }
//   }

//   /* --- NEW: Automatic slow drift animation --- */
//   @keyframes slowDrift {
//     0%, 100% {
//       transform: translateY(0);
//     }
//     50% {
//       transform: translateY(-8px);
//     }
//   }

//   /* --- NEW: Floating particles animation --- */
//   @keyframes float {
//     0%, 100% {
//       transform: translate(0, 0) rotate(0deg);
//     }
//     33% {
//       transform: translate(30px, -30px) rotate(120deg);
//     }
//     66% {
//       transform: translate(-20px, 20px) rotate(240deg);
//     }
//   }

//   /* --- NEW: Pulse glow effect --- */
//  @keyframes pulseGlow {
//   0%, 100% {
//     box-shadow: 0 0 5px rgba(255, 47, 146, 0.3), 0 0 10px rgba(255, 47, 146, 0.2), 0 0 15px rgba(255, 47, 146, 0.1);
//   }
//   50% {
//     box-shadow: 0 0 20px rgba(255, 47, 146, 0.4), 0 0 30px rgba(255, 47, 146, 0.3), 0 0 40px rgba(255, 47, 146, 0.2);
//   }
// }

//   /* --- NEW: Text gradient animation --- */
//   @keyframes gradientShift {
//     0%, 100% {
//       background-position: 0% 50%;
//     }
//     50% {
//       background-position: 100% 50%;
//     }
//   }

//   /* --- NEW: Scale bounce animation --- */
//   @keyframes scaleBounce {
//     0% {
//       transform: scale(0.95);
//     }
//     50% {
//       transform: scale(1.05);
//     }
//     100% {
//       transform: scale(1);
//     }
//   }

//   /* --- NEW: Stagger fade-in animation --- */
//   @keyframes fadeInUp {
//     from {
//       opacity: 0;
//       transform: translateY(30px);
//     }
//     to {
//       opacity: 1;
//       transform: translateY(0);
//     }
//   }

//   /* --- Unified Card & Container Styles --- */
//   .video-card-container {
//     position: relative;
//     overflow: hidden;
//     border-radius: 1rem;
//     background-color: #161b22;
//     box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2), 0 0 0 1px rgba(255, 255, 255, 0.05);
//     transition: transform 0.4s cubic-bezier(0.23, 1, 0.32, 1), box-shadow 0.4s cubic-bezier(0.23, 1, 0.32, 1);
//     animation: slowDrift 8s ease-in-out infinite;
//   }

//   .video-card-container:hover {
//     animation-play-state: paused;
//     transform: translateY(-12px);
//     box-shadow: 0 10px 20px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(255, 255, 255, 0.08);
//   }

//   .video-loaded .preload-shimmer {
//     opacity: 0;
//     pointer-events: none;
//   }

//   .card-video {
//     width: 100%;
//     height: 100%;
//     object-fit: cover;
//     transition: transform 0.6s cubic-bezier(0.23, 1, 0.32, 1), opacity 0.8s ease-out;
//     opacity: 0;
//   }
  
//   .video-loaded .card-video {
//     opacity: 1;
//   }

//   .video-card-container:hover .card-video {
//     transform: scale(1.03);
//   }
  
//   /* --- Hero Section Enhancements --- */
//   .hero-section {
//     padding: 4rem 0;
//     margin-bottom: 4rem;
//     text-align: center;
//     position: relative;
//   }

//   .hero-eyebrow {
//     display: inline-flex;
//     align-items: center;
//     gap: 0.5rem;
//     border-radius: 9999px;
//     padding: 0.5rem 1rem;
//     margin-bottom: 1.5rem;
//     background: rgba(255, 255, 255, 0.05);
//     border: 1px solid rgba(255, 255, 255, 0.1);
//     backdrop-filter: blur(10px);
//     font-weight: 500;
//     animation: pulseGlow 3s ease-in-out infinite;
//     position: relative;
//     overflow: hidden;
//   }

//   .hero-eyebrow::before {
//     content: '';
//     position: absolute;
//     top: -50%;
//     left: -50%;
//     width: 200%;
//     height: 200%;
//     background: linear-gradient(45deg, transparent, rgba(255, 255, 255, 0.1), transparent);
//     transform: rotate(45deg);
//     animation: shimmer 2s linear infinite;
//   }
  

//   .hero-subtitle {
//     font-size: 1.125rem;
//     max-w: 2xl;
//     margin: 0 auto;
//     line-height: 1.6;
//   }



//   .bounce-in {
//     animation: scaleBounce 0.6s ease-out;
//   }

//   .fade-in-stagger {
//     opacity: 0;
//     animation: fadeInUp 0.8s ease-out forwards;
//   }

//   .fade-in-stagger:nth-child(1) { animation-delay: 0.1s; }
//   .fade-in-stagger:nth-child(2) { animation-delay: 0.2s; }
//   .fade-in-stagger:nth-child(3) { animation-delay: 0.3s; }

//   /* --- NEW: Floating particles --- */
//   .floating-particles {
//     position: absolute;
//     top: 0;
//     left: 0;
//     width: 100%;
//     height: 100%;
//     pointer-events: none;
//     overflow: hidden;
//   }

//   .particle {
//     position: absolute;
//     width: 4px;
//     height: 4px;
//     background: #FF2F92 ;
//     border-radius: 50%;
//     animation: float 6s ease-in-out infinite;
//     opacity: 0.6;
//   }

//   .particle:nth-child(1) { top: 20%; left: 10%; animation-delay: 0s; }
//   .particle:nth-child(2) { top: 60%; left: 20%; animation-delay: 1s; }
//   .particle:nth-child(3) { top: 40%; left: 80%; animation-delay: 2s; }
//   .particle:nth-child(4) { top: 80%; left: 70%; animation-delay: 3s; }
//   .particle:nth-child(5) { top: 30%; left: 50%; animation-delay: 4s; }

//   /* --- Masonry Gallery --- */
//   .masonry-gallery {
//     position: relative;
//     display: grid;
//     grid-template-columns: repeat(2, 1fr);
//     gap: 0.75rem;
//   }

//   @media (min-width: 768px) {
//     .masonry-gallery {
//       grid-template-columns: repeat(3, 1fr);
//       gap: 1rem;
//     }
//   }
  
//   @media (min-width: 1024px) {
//     .masonry-gallery {
//       grid-template-columns: repeat(4, 1fr);
//     }
//   }

//   @media (min-width: 1280px) {
//     .masonry-gallery {
//       grid-template-columns: repeat(5, 1fr);
//     }
//   }

//   .masonry-column {
//     display: flex;
//     flex-direction: column;
//     gap: 0.75rem;
//   }
  
//   @media (min-width: 768px) {
//     .masonry-column {
//       gap: 1rem;
//     }
//   }

//   /* --- NEW: Gallery entrance animation --- */
//   .gallery-entrance {
//     opacity: 0;
//     animation: fadeInUp 1s ease-out 0.5s forwards;
//   }

//   /* --- NEW: Enhanced hover effects --- */
//   .enhanced-hover {
//     position: relative;
//     overflow: hidden;
//   }

//   .enhanced-hover::after {
//     content: '';
//     position: absolute;
//     top: 0;
//     left: -100%;
//     width: 100%;
//     height: 100%;
//     background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.1), transparent);
//     transition: left 0.5s;
//   }

//   .enhanced-hover:hover::after {
//     left: 100%;
//   }
// `;

// const VideoCard = ({ video, index }) => {
//   const [isVideoLoaded, setIsVideoLoaded] = useState(false);
//   const videoRef = useRef(null);

//   useEffect(() => {
//     if (videoRef.current) {
//       videoRef.current.muted = true;
//       videoRef.current.loop = true;
//       videoRef.current.playsInline = true;
//       videoRef.current.play().catch(err => console.error("Autoplay failed:", err));
//     }
//   }, []);

//   const renderTag = (tag) => {
//     if (!tag) return null;
//     const iconMap = {
//       'Top Choice': <StarIcon className="w-4 h-4 mr-1.5 text-yellow-400" />,
//       'New': <SparklesIcon className="w-4 h-4 mr-1.5 text-cyan-400" />,
//       'Mixed': <ArrowsRightLeftIcon className="w-4 h-4 mr-1.5 text-purple-400" />,
//     };
//     return (
//       <div className="absolute top-3 right-3 z-10 flex items-center bg-black/60 backdrop-blur-sm text-white text-xs font-semibold px-2.5 py-1 rounded-full">
//         {iconMap[tag]}
//         <span>{tag}</span>
//       </div>
//     );
//   };

//   return (
//     <div
//       className={`video-card-container enhanced-hover ${isVideoLoaded ? 'video-loaded' : 'video-loading'}`}
//       style={{
//         aspectRatio: video.aspectRatio,
//         animationDelay: `${index * 0.1}s`
//       }}
//     >
//       {renderTag(video.tag)}
//       <div className="preload-shimmer"></div>
//       <video
//         ref={videoRef}
//         src={video.src}
//         className="card-video"
//         onLoadedData={() => setIsVideoLoaded(true)}
//       >
//         Your browser does not support the video.
//       </video>
//     </div>
//   );
// };

// const ReelsInnerPages = () => {
//   const [isVisible, setIsVisible] = useState(false);

//   useEffect(() => {
//     setIsVisible(true);
//   }, []);

//   const videos = [
//     { src: '../../../_next/Videoshoot/1.mp4', label: 'Focused Portrait', tag: 'Top Choice', aspectRatio: '0.75 / 1' },
//     { src: '../../../_next/Videoshoot/2.mp4', label: 'Widescreen', tag: 'Top Choice', aspectRatio: '1 / 1' },
//     { src: '../../../_next/Videoshoot/3.mp4', label: 'Vertical Zoom', tag: 'Top Choice', aspectRatio: '1 / 1' },
//     { src: '../../../_next/Videoshoot/4.mp4', label: 'Cinematic Boom', tag: 'Top Choice', aspectRatio: '0.75 / 1' },
//     { src: '../../../_next/Videoshoot/5.mp4', label: 'Wide View', tag: 'New', aspectRatio: '1.77 / 1' },
//     { src: '../../../_next/Videoshoot/6.mp4', label: 'Tall Story', aspectRatio: '2 / 1' },
//     { src: '../../../_next/Videoshoot/7.mp4', label: 'Classic 4:3', tag: 'Mixed', aspectRatio: '1.5 / 1' },
//     { src: '../../../_next/Videoshoot/8.mp4', label: 'Dynamic Action', aspectRatio: '1 / 1' },
//     { src: '../../../_next/Videoshoot/9.mp4', label: 'Perfect Square', tag: 'New', aspectRatio: '1.33 / 1' },
//     { src: '../../../_next/Videoshoot/10.mp4', label: 'Full Width', aspectRatio: '0.66 / 1' },
//     { src: '../../../_next/Videoshoot/11.mp4', label: 'Standard HD', aspectRatio: '1.77 / 1' },
//     { src: '../../../_next/Videoshoot/12.mp4', label: 'Portrait Angle', aspectRatio: '1 / 1' },
//     { src: '../../../_next/Videoshoot/13.mp4', label: 'Photo Style', aspectRatio: '2 / 1' },
//     { src: '../../../_next/Videoshoot/14.mp4', label: 'Old TV', tag: 'Mixed', aspectRatio: '1.5 / 3' },
//     { src: '../../../_next/Videoshoot/15.mp4', label: 'Social Square', tag: 'New', aspectRatio: '0.75 / 1' },
//     { src: '../../../_next/Videoshoot/16.mp4', label: 'Close Up', aspectRatio: '1.33 / 1.7' },
//     { src: '../../../_next/Videoshoot/17.mp4', label: 'Square Frame', tag: 'Top Choice', aspectRatio: '0.66 / 1' },
//     { src: '../../../_next/Videoshoot/18.mp4', label: 'Full Frame', aspectRatio: '0.66 / 1' },
//     { src: '../../../_next/Videoshoot/19.mp4', label: 'New Video 19', aspectRatio: '1 / 1' },
//     { src: '../../../_next/Videoshoot/20.mp4', label: 'New Video 20', aspectRatio: '16 / 9' },
//     { src: '../../../_next/Videoshoot/21.mp4', label: 'New Video 21', aspectRatio: '4 / 3' },
//     { src: '../../../_next/Videoshoot/22.mp4', label: 'New Video 22', aspectRatio: '1 / 1' },
//     { src: '../../../_next/Videoshoot/23.mp4', label: 'New Video 23', aspectRatio: '16 / 9' },
//     { src: '../../../_next/Videoshoot/24.mp4', label: 'New Video 24', aspectRatio: '4 / 3' },
//     { src: '../../../_next/Videoshoot/25.mp4', label: 'New Video 25', aspectRatio: '1 / 1' },
//     { src: '../../../_next/Videoshoot/26.mp4', label: 'New Video 26', aspectRatio: '16 / 9' },
//     { src: '../../../_next/Videoshoot/27.mp4', label: 'New Video 27', aspectRatio: '4 / 3' },
//     { src: '../../../_next/Videoshoot/28.mp4', label: 'New Video 28', aspectRatio: '1 / 1' },
//     { src: '../../../_next/Videoshoot/29.mp4', label: 'New Video 29', aspectRatio: '16 / 9' },
//     { src: '../../../_next/Videoshoot/30.mp4', label: 'New Video 30', aspectRatio: '4 / 3' }
//   ];

//   const numColumns = 5;
//   const videoColumns = Array.from({ length: numColumns }, () => []);
//   videos.forEach((video, index) => {
//     videoColumns[index % numColumns].push(video);
//   });

//   return (
//     <div>

//       <div className="mt-10  page-container">
//         <style dangerouslySetInnerHTML={{ __html: unifiedStyles }} />
//         <div className="container px-4">
//           <section className="hero-section text-start">
//             <div className="floating-particles">
//               <div className="particle"></div>
//               <div className="particle"></div>
//               <div className="particle"></div>
//               <div className="particle"></div>
//               <div className="particle"></div>
//             </div>
//             <div className="hero-eyebrow p-2 px-3 animate-bounce">
//               <Stars size={18} className="text-blue-400" />
//               <span className="text-[14px] font-bold px-1 py-1 text-white">
//                 The influencers AI Studio
//               </span>
//               <Zap size={16} className="text-yellow-400 ml-1" />
//             </div>
//             <div className='mt-4 mb-8'>
//               <header className="grid grid-flow-row-dense gap-3 mb-2">
//                 <h1 className={`font-grotesk text-h5  font-bold md:text-h1 animated-title fade-in-stagger`} style={{ color: "#FF2F92" }}>
//                   Reels
//                 </h1>
//                 <h3 className="text-body-s md:text-body-l lg:w-2/2 md:mb-4 fade-in-stagger">
//                   Once your AI snap is done, bring your portraits to life as cinematic videos, just the way you imagine.
//                 </h3>
//                 <div className="flex flex-wrap items-center gap-4 mt-4 fade-in-stagger">
//                   <div className="flex items-center gap-2 rounded-full bg-[#FF2F92] px-4 py-2 transition-transform hover:scale-105">
//                     <Camera size={16} className="text-white" />
//                     <span className="text-sm font-bold text-white">
//                       25+ Visual Styles
//                     </span>
//                   </div>
//                   <div className="flex items-center gap-2 rounded-full bg-[#72a2dc] px-4 py-2 transition-transform hover:scale-105">
//                     <Sparkles size={16} className="text-black" />
//                     <span className="text-sm font-bold text-black">
//                       Cinema-Quality Effects
//                     </span>
//                   </div>
//                 </div>
//               </header>
//             </div>
//           </section>

//           <div className={`masonry-gallery ${isVisible ? 'gallery-entrance' : ''}`}>
//             {videoColumns.map((column, colIndex) => (
//               <div key={colIndex} className="masonry-column">
//                 {column.map((video, videoIndex) => (
//                   <VideoCard
//                     key={video.src}
//                     video={video}
//                     index={colIndex * column.length + videoIndex}
//                   />
//                 ))}
//               </div>
//             ))}
//           </div>
//         </div>
//         <div className='mt-10'>
//           <Footer />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ReelsInnerPages;


import React, { useEffect, useRef, useState } from 'react';
import { Camera, Sparkles, Zap, Stars } from 'lucide-react';
import Footer from 'common/Footer';
// --- Icon Components for Video Tags ---
const StarIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={className}>
    <path fillRule="evenodd" d="M10.868 2.884c.321-.662 1.215-.662 1.536 0l1.681 3.468 3.82.556c.734.107 1.028.986.494 1.49l-2.766 2.694.653 3.803c.124.722-.644 1.28-1.31.956L10 13.4l-3.414 1.795c-.666.324-1.434-.234-1.31-.956l.653-3.803-2.766-2.694c-.534-.504-.24-1.383.494-1.49l3.82-.556 1.681-3.468z" clipRule="evenodd" />
  </svg>
);

const SparklesIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={className}>
    <path fillRule="evenodd" d="M10 2a.75.75 0 01.75.75v1.5a.75.75 0 01-1.5 0v-1.5A.75.75 0 0110 2zM5.05 3.55a.75.75 0 011.06 0l1.06 1.06a.75.75 0 01-1.06 1.06l-1.06-1.06a.75.75 0 010-1.06zm9.9 0a.75.75 0 010 1.06l-1.06 1.06a.75.75 0 11-1.06-1.06l1.06-1.06a.75.75 0 011.06 0zM2 10a.75.75 0 01.75-.75h1.5a.75.75 0 010 1.5h-1.5A.75.75 0 012 10zm14.25.75a.75.75 0 000-1.5h-1.5a.75.75 0 000 1.5h1.5zM5.05 16.45a.75.75 0 01-1.06 0l-1.06-1.06a.75.75 0 011.06-1.06l1.06 1.06a.75.75 0 010 1.06zm9.9 0a.75.75 0 010-1.06l1.06-1.06a.75.75 0 111.06 1.06l-1.06 1.06a.75.75 0 01-1.06 0zM10 18a.75.75 0 01-.75-.75v-1.5a.75.75 0 011.5 0v1.5A.75.75 0 0110 18z" clipRule="evenodd" />
  </svg>
);

const ArrowsRightLeftIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={className}>
    <path fillRule="evenodd" d="M13.28 3.22a.75.75 0 010 1.06L6.34 11.25a.75.75 0 01-1.06 0l-2.22-2.22a.75.75 0 011.06-1.06L5.81 9.69l6.41-6.41a.75.75 0 011.06 0zm-3.53 8.23a.75.75 0 011.06 0l2.22 2.22a.75.75 0 01-1.06 1.06L10.31 13.03l-6.41 6.41a.75.75 0 01-1.06-1.06l7.47-7.47z" clipRule="evenodd" />
  </svg>
);

// --- Combined and Unified Styles ---
const unifiedStyles = `
  /* --- Global Page Styles --- */
  .page-container {
    min-height: 100vh;
  }

  /* --- Preloader --- */
  .preload-shimmer {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 2;
    opacity: 1;
    transition: opacity 0.8s ease-out;
    border-radius: 1rem;
    overflow: hidden;
    background: linear-gradient(110deg, #161b22, #1a2029, #161b22);
    background-size: 200% 100%;
    animation: shimmer 2s linear infinite;
  }

  @keyframes shimmer {
    0% { background-position: 200% 0; }
    100% { background-position: -200% 0; }
  }



  /* --- Unified Card & Container Styles --- */
  .video-card-container {
    position: relative;
    overflow: hidden;
    border-radius: 1rem;
    background-color: #161b22;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2), 0 0 0 1px rgba(255, 255, 255, 0.05);
    transition: transform 0.4s cubic-bezier(0.23, 1, 0.32, 1), box-shadow 0.4s cubic-bezier(0.23, 1, 0.32, 1);
    animation: slowDrift 8s ease-in-out infinite;
  }

  .video-card-container:hover {
    animation-play-state: paused;
    transform: translateY(-12px);
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(255, 255, 255, 0.08);
  }

  .video-loaded .preload-shimmer {
    opacity: 0;
    pointer-events: none;
  }

  .card-video {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.6s cubic-bezier(0.23, 1, 0.32, 1), opacity 0.8s ease-out;
    opacity: 0;
  }
  
  .video-loaded .card-video {
    opacity: 1;
  }

  .video-card-container:hover .card-video {
    transform: scale(1.03);
  }
  
  /* --- Hero Section Enhancements --- */
  .hero-section {
    padding: 4rem 0;
    margin-bottom: 4rem;
    text-align: center;
    position: relative;
  }

  .hero-eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    border-radius: 9999px;
    padding: 0.5rem 1rem;
    margin-bottom: 1.5rem;
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(10px);
    font-weight: 500;
    animation: pulseGlow 3s ease-in-out infinite;
    position: relative;
    overflow: hidden;
  }

  .hero-eyebrow::before {
    content: '';
    position: absolute;
    top: -50%;
    left: -50%;
    width: 200%;
    height: 200%;

  }
  

  .hero-subtitle {
    font-size: 1.125rem;
    max-w: 2xl;
    margin: 0 auto;
    line-height: 1.6;
  }



  
  .particle {
    position: absolute;
    width: 4px;
    height: 4px;
    background: #FF2F92 ;
    border-radius: 50%;
    opacity: 0.6;
  }


  /* --- Masonry Gallery --- */
  .masonry-gallery {
    position: relative;
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 0.75rem;
  }

  @media (min-width: 768px) {
    .masonry-gallery {
      grid-template-columns: repeat(3, 1fr);
      gap: 1rem;
    }
  }
  
  @media (min-width: 1024px) {
    .masonry-gallery {
      grid-template-columns: repeat(4, 1fr);
    }
  }

  @media (min-width: 1280px) {
    .masonry-gallery {
      grid-template-columns: repeat(5, 1fr);
    }
  }

  .masonry-column {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }
  
  @media (min-width: 768px) {
    .masonry-column {
      gap: 1rem;
    }
  }

  /* --- NEW: Gallery entrance animation --- */
  .gallery-entrance {
    opacity: 0;
    animation: fadeInUp 1s ease-out 0.5s forwards;
  }

  /* --- NEW: Enhanced hover effects --- */
  .enhanced-hover {
    position: relative;
    overflow: hidden;
  }

  .enhanced-hover::after {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.1), transparent);
    transition: left 0.5s;
  }

  .enhanced-hover:hover::after {
    left: 100%;
  }
`;

const VideoCard = ({ video, index }) => {
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const videoRef = useRef(null);

  // This useEffect is a good fallback for browsers with stricter autoplay policies
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(error => {
        // Autoplay was prevented.
        console.error("Video autoplay failed:", error);
      });
    }
  }, []);

  const renderTag = (tag) => {
    if (!tag) return null;
    const iconMap = {
      'Top Choice': <StarIcon className="w-4 h-4 mr-1.5 text-yellow-400" />,
      'New': <SparklesIcon className="w-4 h-4 mr-1.5 text-cyan-400" />,
      'Mixed': <ArrowsRightLeftIcon className="w-4 h-4 mr-1.5 text-purple-400" />,
    };
    return (
      <div className="absolute top-3 right-3 z-10 flex items-center bg-black/60 backdrop-blur-sm text-white text-xs font-semibold px-2.5 py-1 rounded-full">
        {iconMap[tag]}
        <span>{tag}</span>
      </div>
    );
  };

  return (
    <div
      className={`video-card-container enhanced-hover ${isVideoLoaded ? 'video-loaded' : 'video-loading'}`}
      style={{
        aspectRatio: video.aspectRatio,
        animationDelay: `${index * 0.1}s`
      }}
    >
      {renderTag(video.tag)}
      <div className="preload-shimmer"></div>
      <video
        ref={videoRef}
        src={video.src}
        className="card-video"
        onLoadedData={() => setIsVideoLoaded(true)}
        autoPlay
        loop
        muted
        playsInline
      >
        Your browser does not support the video.
      </video>
    </div>
  );
};


const VideoStudioGallery = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const videos = [
    { src: '../../../_next/Videoshoot/1.mp4', label: 'Focused Portrait', tag: 'Top Choice', aspectRatio: '0.75 / 1' },
    { src: '../../../_next/Videoshoot/2.mp4', label: 'Widescreen', tag: 'Top Choice', aspectRatio: '1 / 1' },
    { src: '../../../_next/Videoshoot/3.mp4', label: 'Vertical Zoom', tag: 'Top Choice', aspectRatio: '1 / 1' },
    { src: '../../../_next/Videoshoot/4.mp4', label: 'Cinematic Boom', tag: 'Top Choice', aspectRatio: '0.75 / 1' },
    { src: '../../../_next/Videoshoot/5.mp4', label: 'Wide View', tag: 'New', aspectRatio: '1.77 / 1' },
    { src: '../../../_next/Videoshoot/6.mp4', label: 'Tall Story', aspectRatio: '2 / 1' },
    { src: '../../../_next/Videoshoot/7.mp4', label: 'Classic 4:3', tag: 'Mixed', aspectRatio: '1.5 / 1' },
    { src: '../../../_next/Videoshoot/8.mp4', label: 'Dynamic Action', aspectRatio: '1 / 1' },
    { src: '../../../_next/Videoshoot/9.mp4', label: 'Perfect Square', tag: 'New', aspectRatio: '1.33 / 1' },
    { src: '../../../_next/Videoshoot/10.mp4', label: 'Full Width', aspectRatio: '0.66 / 1' },
    { src: '../../../_next/Videoshoot/11.mp4', label: 'Standard HD', aspectRatio: '1.77 / 1' },
    { src: '../../../_next/Videoshoot/12.mp4', label: 'Portrait Angle', aspectRatio: '1 / 1' },
    { src: '../../../_next/Videoshoot/13.mp4', label: 'Photo Style', aspectRatio: '2 / 1' },
    { src: '../../../_next/Videoshoot/14.mp4', label: 'Old TV', tag: 'Mixed', aspectRatio: '1.5 / 3' },
    { src: '../../../_next/Videoshoot/15.mp4', label: 'Social Square', tag: 'New', aspectRatio: '0.75 / 1' },
    { src: '../../../_next/Videoshoot/16.mp4', label: 'Close Up', aspectRatio: '1.33 / 1.7' },
    { src: '../../../_next/Videoshoot/17.mp4', label: 'Square Frame', tag: 'Top Choice', aspectRatio: '0.66 / 1' },
    { src: '../../../_next/Videoshoot/18.mp4', label: 'Full Frame', aspectRatio: '0.66 / 1' },
    { src: '../../../_next/Videoshoot/19.mp4', label: 'New Video 19', aspectRatio: '1 / 1' },
    { src: '../../../_next/Videoshoot/20.mp4', label: 'New Video 20', aspectRatio: '16 / 9' },
    { src: '../../../_next/Videoshoot/21.mp4', label: 'New Video 21', aspectRatio: '4 / 3' },
    { src: '../../../_next/Videoshoot/22.mp4', label: 'New Video 22', aspectRatio: '1 / 1' },
    { src: '../../../_next/Videoshoot/23.mp4', label: 'New Video 23', aspectRatio: '16 / 9' },
    { src: '../../../_next/Videoshoot/24.mp4', label: 'New Video 24', aspectRatio: '4 / 3' },
    { src: '../../../_next/Videoshoot/25.mp4', label: 'New Video 25', aspectRatio: '1 / 1' },
    { src: '../../../_next/Videoshoot/26.mp4', label: 'New Video 26', aspectRatio: '16 / 9' },
    { src: '../../../_next/Videoshoot/27.mp4', label: 'New Video 27', aspectRatio: '4 / 3' },
    { src: '../../../_next/Videoshoot/28.mp4', label: 'New Video 28', aspectRatio: '1 / 1' },
    { src: '../../../_next/Videoshoot/29.mp4', label: 'New Video 29', aspectRatio: '16 / 9' },
    { src: '../../../_next/Videoshoot/30.mp4', label: 'New Video 30', aspectRatio: '4 / 3' }
  ];

  const numColumns = 5;
  const videoColumns = Array.from({ length: numColumns }, () => []);
  videos.forEach((video, index) => {
    videoColumns[index % numColumns].push(video);
  });

  return (
    <div>

      <div className="mt-10  page-container">
        <style dangerouslySetInnerHTML={{ __html: unifiedStyles }} />
        <div className="container px-4">
          <section className="hero-section text-start">
            <div className="floating-particles">
              <div className="particle"></div>
              <div className="particle"></div>
              <div className="particle"></div>
              <div className="particle"></div>
              <div className="particle"></div>
            </div>
            <div className="hero-eyebrow p-2 px-3 animate-bounce">
              <Stars size={18} className="text-blue-400" />
              <span className="text-[14px] font-bold px-1 py-1 text-white">
                The influencers AI Studio
              </span>
              <Zap size={16} className="text-yellow-400 ml-1" />
            </div>
            <div className='mt-4 mb-8'>
              <header className="grid grid-flow-row-dense gap-3 mb-2">
                <h1 className={`font-grotesk text-h5  font-bold md:text-h1 animated-title fade-in-stagger`} style={{ color: "#FF2F92" }}>
                  Reels
                </h1>
                <h3 className="text-body-s md:text-body-l lg:w-2/2 md:mb-4 fade-in-stagger">
                  Once your AI snap is done, bring your portraits to life as cinematic videos, just the way you imagine.
                </h3>
                <div className="flex flex-wrap items-center gap-4 mt-4 fade-in-stagger">
                  <div className="flex items-center gap-2 rounded-full bg-[#FF2F92] px-4 py-2 transition-transform hover:scale-105">
                    <Camera size={16} className="text-white" />
                    <span className="text-sm font-bold text-white">
                      25+ Visual Styles
                    </span>
                  </div>
                  <div className="flex items-center gap-2 rounded-full bg-[#72a2dc] px-4 py-2 transition-transform hover:scale-105">
                    <Sparkles size={16} className="text-black" />
                    <span className="text-sm font-bold text-black">
                      Cinema-Quality Effects
                    </span>
                  </div>
                </div>
              </header>
            </div>
          </section>

          <div className={`masonry-gallery ${isVisible ? 'gallery-entrance' : ''}`}>
            {videoColumns.map((column, colIndex) => (
              <div key={colIndex} className="masonry-column">
                {column.map((video, videoIndex) => (
                  <VideoCard
                    key={video.src}
                    video={video}
                    index={colIndex * column.length + videoIndex}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
        <div className='mt-10'>
          <Footer />
        </div>
      </div>
    </div>
  );
};

export default VideoStudioGallery;