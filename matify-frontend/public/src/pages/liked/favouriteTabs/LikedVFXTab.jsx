import React, { useRef, useState } from 'react';
import { Heart, Share2, Download } from 'lucide-react';

const videos = [
    { src: '../../../_next/Visual Effects/Boom_Drop.mp4', label: 'Boom Drop', aspectRatio: '0.75 / 1' },
    { src: '../../../_next/Visual Effects/Anime_Story.mp4', label: 'Anime Story', aspectRatio: '1 / 1' },
    { src: '../../../_next/Visual Effects/Ballon_Belly.mp4', label: 'Ballon Belly', aspectRatio: '0.66 / 1' },
    { src: '../../../_next/Visual Effects/Barbie_effect.mp4', label: 'Barbie effect', aspectRatio: '1.77 / 1' },
    { src: '../../../_next/Visual Effects/Batman_effect.mp4', label: 'Batman effect', aspectRatio: '2 / 1' },
    { src: '../../../_next/Visual Effects/Eveil_Smile.mp4', label: 'Eveil Smile', aspectRatio: '1.5 / 1' },
    { src: '../../../_next/Visual Effects/Trippy_Lillies.mp4', label: 'Trippy Lillies', aspectRatio: '1 / 1' },
    { src: '../../../_next/Visual Effects/Fairy_Wings.mp4', label: 'Fairy Wings', aspectRatio: '0.75 / 1' },
    { src: '../../../_next/Visual Effects/Fire_Roar.mp4', label: 'Fire Roar', aspectRatio: '1.33 / 1' },
    { src: '../../../_next/Visual Effects/Hunk.mp4', label: 'Hunk', aspectRatio: '0.66 / 1' },
    { src: '../../../_next/Visual Effects/Kungfu_club.mp4', label: 'Kungfu club', aspectRatio: '1.77 / 1' },
    { src: '../../../_next/Visual Effects/LongHair_Magic.mp4', label: 'LongHair Magic', aspectRatio: '1 / 1' },
    { src: '../../../_next/Visual Effects/Love_Punch.mp4', label: 'Love Punch', aspectRatio: '2 / 1' },
    { src: '../../../_next/Visual Effects/Lovely_Hug.mp4', label: 'Lovely Hug', aspectRatio: '1.5 / 1' },
    { src: '../../../_next/Visual Effects/Money_tornado.mp4', label: 'Money tornado', aspectRatio: '0.75 / 1' },
    { src: '../../../_next/Visual Effects/Oscar_Winner.mp4', label: 'Oscar Winner', aspectRatio: '1.33 / 1.7' },
    { src: '../../../_next/Visual Effects/Rainbow_effect.mp4', label: 'Rainbow effect', aspectRatio: '1 / 1' },
    { src: '../../../_next/Visual Effects/Redemption_Rain.mp4', label: 'Redemption Rain', aspectRatio: '0.66 / 1' },
    { src: "../../../_next/Visual Effects/Shark_Snap.mp4", label: 'Shark Snap', aspectRatio: '1.77 / 1' },
    { src: "../../../_next/Visual Effects/Simpson's_homie.mp4", label: "Simpson's homie", aspectRatio: '1.5 / 1' }
];

const VideoCard = ({ video, index, likedVideos, handleLike, handleShare, handleDownload }) => {
  const videoRef = useRef(null);
  const [loading, setLoading] = useState(true);

  const handleVideoLoad = () => {
    setLoading(false);
    if (videoRef.current) {
      videoRef.current.play();
    }
  };

  return (
    <div className="mb-2 break-inside-avoid group relative overflow-hidden ">
      {/* Tag */}
      {video.tag && (
        <span className="absolute top-2 left-2 z-10 bg-pink-500 text-white text-xs font-medium px-2 py-1 rounded-full shadow-md">
          {video.tag}
        </span>
      )}

      {/* Video Container */}
      <figure className="relative  overflow-hidden z-0 transition duration-200">
        {/* Gray Placeholder */}
        {loading && <div className="absolute inset-0 bg-light-gray animate-pulse"></div>}

        <video
          ref={videoRef}
          src={video.src}
          className="w-full h-auto object-cover"
          aria-label={video.label}
          onLoadedData={handleVideoLoad}
          muted
          loop
          playsInline
        />
      </figure>

      {/* Buttons */}
      <div className="absolute top-2 right-2 flex flex-col space-y-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
        <button
          onClick={() => handleLike(index)}
          className={`p-1.5 backdrop-blur-sm rounded-full transition-all duration-200 border ${
            likedVideos[index]
              ? 'bg-primary border-primary text-white'
              : 'bg-black/50 border-pink-500/30 text-white hover:bg-pink-500/20'
          }`}
          title="Like"
        >
          <Heart size={14} className={`${likedVideos[index] ? 'fill-current' : ''}`} />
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

      {/* Hover overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
    </div>
  );
};

const LikedVFXTab = ({ title = 'Favourite VFX', isModal = false }) => {
  const [likedVideos, setLikedVideos] = useState({});

  const handleLike = (index) => {
    setLikedVideos((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const handleShare = (index) => {
    if (navigator.share) {
      navigator
        .share({
          title: `${title} Video ${index + 1}`,
          url: videos[index].src,
        })
        .catch(console.error);
    } else {
      navigator.clipboard
        .writeText(window.location.origin + videos[index].src)
        .then(() => alert('Video URL copied to clipboard!'))
        .catch(() => alert('Unable to share. Please copy the URL manually.'));
    }
  };

  const handleDownload = (index) => {
    const link = document.createElement('a');
    link.href = videos[index].src;
    link.download = `video-${index + 1}.mp4`;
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

      {/* Masonry Grid */}
      <div className="columns-2 md:columns-3 lg:columns-4 gap-2">
        {videos.map((video, index) => (
          <VideoCard
            key={index}
            video={video}
            index={index}
            likedVideos={likedVideos}
            handleLike={handleLike}
            handleShare={handleShare}
            handleDownload={handleDownload}
          />
        ))}
      </div>
    </div>
  );
};

export default LikedVFXTab;