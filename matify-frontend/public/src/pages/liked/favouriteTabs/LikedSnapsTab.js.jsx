import React, { useState } from 'react';
import { Heart, Share2, Download } from 'lucide-react';

const images = [
  { src: '/_next/photo_studio/1.png' },
  { src: '/_next/photo_studio/2.png' },
  { src: '/_next/photo_studio/3.png' },
  { src: '/_next/photo_studio/4.png' },
  { src: '/_next/photo_studio/5.png' },
  { src: '/_next/photo_studio/6.png' },
  { src: '/_next/photo_studio/7.png' },
  { src: '/_next/photo_studio/8.png' },
  { src: '/_next/photo_studio/9.png' },
  { src: '/_next/photo_studio/10.png' },
  { src: '/_next/photo_studio/11.png' },
  { src: '/_next/photo_studio/12.png' },
  { src: '/_next/photo_studio/13.png' },
  { src: '/_next/photo_studio/14.png' },
  { src: '/_next/photo_studio/15.png' },
  { src: '/_next/photo_studio/16.png' },
  { src: '/_next/photo_studio/17.png' },
  { src: '/_next/photo_studio/18.png' },
  { src: '/_next/photo_studio/19.png' },
  { src: '/_next/photo_studio/20.png' },
  { src: '/_next/photo_studio/21.png' },
  { src: '/_next/photo_studio/22.png' },
  { src: '/_next/photo_studio/23.png' },
  { src: '/_next/photo_studio/24.png' },
  { src: '/_next/photo_studio/25.png' },
];

const LikedSnapsTab = ({ title = 'Favourite Snaps', isModal = false }) => {
  const [likedImages, setLikedImages] = useState({});

  const handleLike = (index) => {
    setLikedImages(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  const handleShare = (index) => {
    if (navigator.share) {
      navigator.share({
        title: `${title} Image ${index + 1}`,
        url: images[index].src
      }).catch(console.error);
    } else {
      navigator.clipboard.writeText(window.location.origin + images[index].src)
        .then(() => alert('Image URL copied to clipboard!'))
        .catch(() => alert('Unable to share. Please copy the URL manually.'));
    }
  };

  const handleDownload = (index) => {
    const link = document.createElement('a');
    link.href = images[index].src;
    link.download = `photo-studio-${index + 1}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className={isModal ? 'p-2' : ''}>
      <h3
        className={`text-xl md:text-2xl font-bold mt-5 mb-4 md:mb-10 ${
          isModal ? 'text-center text-white' : 'text-gray-300'
        }`}
      >
        {title}
      </h3>

      {/* Masonry grid */}
      <div className="columns-2 md:columns-3 lg:columns-4 gap-2">
        {images.map((img, index) => (
          <div
            key={index}
            className="mb-2 break-inside-avoid group relative overflow-hidden "
          >
            <img
              src={img.src}
              alt={`${title} Image ${index + 1}`}
              className="w-full h-auto "
            />

            {/* Action buttons */}
            <div className="absolute top-2 right-2 flex flex-col space-y-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <button
                onClick={() => handleLike(index)}
                className={`p-1.5 backdrop-blur-sm rounded-full transition-all duration-200 border ${
                  likedImages[index]
                    ? 'bg-primary border-primary text-white'
                    : 'bg-black/50 border-primary text-pink-400 hover:bg-pink-500/20'
                }`}
                title="Like"
              >
                <Heart size={14} className={`${likedImages[index] ? 'fill-current' : ''}`} />
              </button>

              <button
                onClick={() => handleShare(index)}
                className="p-1.5 bg-black/50 backdrop-blur-sm rounded-full hover:bg-pink-500/20 transition-all duration-200 border border-pink-500/30 text-pink-400"
                title="Share"
              >
                <Share2 size={14} />
              </button>

              <button
                onClick={() => handleDownload(index)}
                className="p-1.5 bg-black/50 backdrop-blur-sm rounded-full hover:bg-pink-500/20 transition-all duration-200 border border-pink-500/30 text-pink-400"
                title="Download"
              >
                <Download size={14} />
              </button>
            </div>

            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default LikedSnapsTab;