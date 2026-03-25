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

// --- Styles without Animations ---
const unifiedStyles = `
  /* --- Global Page Styles --- */
  .page-container {
    min-height: 100vh;
    font-family: 'Inter', sans-serif;
  }

  /* --- Preloader (Static) --- */
  .preload-shimmer {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 2;
    opacity: 1;
    border-radius: 1rem;
    overflow: hidden;
    background-color: #1a2029;
  }

  /* --- Unified Card & Container Styles --- */
  .video-card-container {
    position: relative;
    overflow: hidden;
    border-radius: 1rem;
    background-color: #161b22;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2), 0 0 0 1px rgba(255, 255, 255, 0.05);
  }

  .video-loaded .preload-shimmer {
    opacity: 0;
    pointer-events: none;
  }

  .card-video {
    width: 100%;
    height: 100%;
    object-fit: cover;
    opacity: 0; /* Hidden until loaded */
  }
  
  .video-loaded .card-video {
    opacity: 1;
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
    position: relative;
    overflow: hidden;
  }
  
  .hero-title {
    font-size: 3rem;
    font-weight: 700;
    line-height: 1.1;
    background: linear-gradient(90deg, #EAEAEA, #BDBDBD);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    margin-bottom: 1rem;
  }

  .hero-subtitle {
    font-size: 1.125rem;
    color: #8B949E;
    max-w: 2xl;
    margin: 0 auto;
    line-height: 1.6;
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
`;

const VideoCard = ({ video }) => {
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const videoRef = useRef(null);

  useEffect(() => {
    // Attempt to play the video once the component mounts
    if (videoRef.current) {
      videoRef.current.play().catch(err => console.error("Autoplay failed:", err));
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
      className={`video-card-container ${isVideoLoaded ? 'video-loaded' : 'video-loading'}`}
      style={{
        aspectRatio: video.aspectRatio,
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

const VFXInnerpages = () => {
  const videos = [
    { src: '../../../_next/Visual Effects/Boom_Drop.mp4', label: 'Boom Drop', tag: 'Top Choice', aspectRatio: '0.75 / 1' },
    { src: '../../../_next/Visual Effects/Anime_Story.mp4', label: 'Anime Story', tag: 'New', aspectRatio: '1 / 1' },
    { src: '../../../_next/Visual Effects/Ballon_Belly.mp4', label: 'Ballon Belly', tag: 'Top Choice', aspectRatio: '0.66 / 1' },
    { src: '../../../_next/Visual Effects/Barbie_effect.mp4', label: 'Barbie effect', tag: 'Top Choice', aspectRatio: '1.77 / 1' },
    { src: '../../../_next/Visual Effects/Batman_effect.mp4', label: 'Batman effect', tag: 'New', aspectRatio: '2 / 1' },
    { src: '../../../_next/Visual Effects/Eveil_Smile.mp4', label: 'Eveil Smile', tag: 'Top Choice', aspectRatio: '1.5 / 1' },
    { src: '../../../_next/Visual Effects/Trippy_Lillies.mp4', label: 'Trippy Lillies', aspectRatio: '1 / 1' },
    { src: '../../../_next/Visual Effects/Fairy_Wings.mp4', label: 'Fairy Wings', aspectRatio: '0.75 / 1' },
    { src: '../../../_next/Visual Effects/Fire_Roar.mp4', label: 'Fire Roar', tag: 'New', aspectRatio: '1.33 / 1' },
    { src: '../../../_next/Visual Effects/Hunk.mp4', label: 'Hunk', aspectRatio: '0.66 / 1' },
    { src: '../../../_next/Visual Effects/Kungfu_club.mp4', label: 'Kungfu club', tag: 'Mixed', aspectRatio: '1.77 / 1' },
    { src: '../../../_next/Visual Effects/LongHair_Magic.mp4', label: 'LongHair Magic', aspectRatio: '1 / 1' },
    { src: '../../../_next/Visual Effects/Love_Punch.mp4', label: 'Love Punch', aspectRatio: '2 / 1' },
    { src: '../../../_next/Visual Effects/Lovely_Hug.mp4', label: 'Lovely Hug', tag: 'New', aspectRatio: '1.5 / 1' },
    { src: '../../../_next/Visual Effects/Money_tornado.mp4', label: 'Money tornado', aspectRatio: '0.75 / 1' },
    { src: '../../../_next/Visual Effects/Oscar_Winner.mp4', label: 'Oscar Winner', tag: 'Mixed', aspectRatio: '1.33 / 1.7' },
    { src: '../../../_next/Visual Effects/Rainbow_effect.mp4', label: 'Rainbow effect', tag: 'New', aspectRatio: '1 / 1' },
    { src: '../../../_next/Visual Effects/Redemption_Rain.mp4', label: 'Redemption Rain', tag: 'New', aspectRatio: '0.66 / 1' },
    { src: "../../../_next/Visual Effects/Shark_Snap.mp4", label: 'Shark Snap', tag: 'Top Choice', aspectRatio: '1.77 / 1' },
    { src: "../../../_next/Visual Effects/Simpson's_homie.mp4", label: "Simpson's homie", tag: 'Mixed', aspectRatio: '1.5 / 1' }
  ];

  const numColumns = 5;
  const videoColumns = Array.from({ length: numColumns }, () => []);
  videos.forEach((video, index) => {
    videoColumns[index % numColumns].push(video);
  });

  return (
    <div>
      <div className="mt-10 text-white page-container">
        <style dangerouslySetInnerHTML={{ __html: unifiedStyles }} />
        <div className="container px-4">
          <section className="hero-section text-start">

            <div className="hero-eyebrow p-2 px-3">
              <Stars size={18} className="text-blue-400" />
              <span className="text-[14px] font-bold px-1 py-1 text-white">
                The influencers AI Studio
              </span>
              <Zap size={16} className="text-yellow-400 ml-1" />
            </div>
            <div className='mt-4 mb-8'>
              <header className="grid grid-flow-row-dense gap-3 mb-2">
                <h1 className={`font-grotesk text-h5 text-primary font-bold md:text-h1`}>
                  VFX
                </h1>
                <h3 className="text-body-s md:text-body-l lg:w-2/2 md:mb-4">
                  Make your photos pop with cinematic VFX powered by AI, styled by you.
                </h3>
                <div className="flex flex-wrap items-center gap-4 mt-4">
                  <div className="flex items-center gap-2 rounded-full bg-[#FF2F92] px-4 py-2">
                    <Camera size={16} className="text-white" />
                    <span className="text-sm font-bold text-white">
                      25+ Visual Styles
                    </span>
                  </div>
                  <div className="flex items-center gap-2 rounded-full bg-[#72a2dc] px-4 py-2">
                    <Sparkles size={16} className="text-black" />
                    <span className="text-sm font-bold text-black">
                      Cinema-Quality Effects
                    </span>
                  </div>
                </div>
              </header>
            </div>
          </section>

          <div className={`masonry-gallery`}>
            {videoColumns.map((column, colIndex) => (
              <div key={colIndex} className="masonry-column">
                {column.map((video) => (
                  <VideoCard
                    key={video.src}
                    video={video}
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

export default VFXInnerpages;