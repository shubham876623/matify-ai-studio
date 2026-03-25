

import React, { useState, useEffect } from 'react';
import { Heart, Share2, Download } from 'lucide-react';

const LazyImage = ({ src, index }) => {
  const [loaded, setLoaded] = useState(false);
  const [liked, setLiked] = useState(false);
  const [showActions, setShowActions] = useState(false);

  const handleLike = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setLiked(!liked);
  };

  const handleShare = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (navigator.share) {
      navigator.share({
        title: 'AI Visual Creation',
        text: 'Check out this amazing AI-generated image!',
        url: src,
      });
    } else {
      navigator.clipboard.writeText(window.location.origin + src);
      alert('Link copied to clipboard!');
    }
  };

  const handleDownload = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const link = document.createElement('a');
    link.href = src;
    link.download = `ai-image-${index + 1}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div
      className={`relative overflow-hidden  group cursor-pointer transition-all duration-300 ${
        loaded ? 'opacity-100' : 'opacity-70'
      } aspect-square`} // Forces square shape
      onMouseEnter={() => setShowActions(true)}
      onMouseLeave={() => setShowActions(false)}
    >
      {!loaded && (
        <div className="absolute inset-0 bg-gradient-to-r from-gray-700 via-gray-600 to-gray-700 animate-pulse"></div>
      )}

      <img
        src={src}
        alt="AI Visual Creation"
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        loading="lazy"
        decoding="async"
        onLoad={() => setLoaded(true)}
      />

      <div
        className={`absolute inset-0 bg-black/40 transition-opacity duration-300 ${
          showActions ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div className="absolute top-3 right-3 flex flex-col gap-2">
          <button
            onClick={handleLike}
            className={`p-2 rounded-full backdrop-blur-sm transition-all duration-200 hover:scale-110 ${
              liked
                ? 'bg-primary text-white shadow-lg shadow-pink-500/25'
                : 'bg-white/20 text-white hover:bg-white/30'
            }`}
            title={liked ? 'Unlike' : 'Like'}
          >
            <Heart
              size={16}
              className={`transition-all duration-200 ${
                liked ? 'fill-current scale-110' : ''
              }`}
            />
          </button>

          <button
            onClick={handleShare}
            className="p-2 rounded-full bg-white/20 backdrop-blur-sm text-white hover:bg-white/30 transition-all duration-200 hover:scale-110"
            title="Share"
          >
            <Share2 size={16} />
          </button>

          <button
            onClick={handleDownload}
            className="p-2 rounded-full bg-white/20 backdrop-blur-sm text-white hover:bg-white/30 transition-all duration-200 hover:scale-110"
            title="Download"
          >
            <Download size={16} />
          </button>
        </div>

        {liked && (
          <div className="absolute bottom-3 left-3 animate-pulse">
            <div className="flex items-center gap-1 bg-primary backdrop-blur-sm rounded-full px-2 py-1 shadow-lg">
              <Heart size={12} className="fill-current text-white" />
              <span className="text-xs text-white font-medium">Liked</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const EditedGallery = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const images = Array.from({ length: 25 }, (_, i) => ({
    src: `/_next/photo_studio/${i + 1}.png`,
  }));

  return (
    <div id="photo-studio" className="min-h-screen">
      <div className="pt-10 text-white">
        <div className="container px-4 mx-auto mb-10">
            <h3 className='text-xl font-bold text-pink-400 pb-3'>Edited Images</h3>
          <div className="relative">
            {/* Grid Gallery */}
            <div
              className={`grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 ${
                isVisible ? 'animate-fadeInUp' : 'opacity-0'
              }`}
            >
              {images.map((image, index) => (
                <LazyImage key={index} src={image.src} index={index} />
              ))}
            </div>

           
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeInUp {
          animation: fadeInUp 0.8s ease-out;
        }
      `}</style>
    </div>
  );
};

export default EditedGallery;