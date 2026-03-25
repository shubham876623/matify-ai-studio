import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Heart, Share2, Download } from 'lucide-react';
import api from '../../../api/axiosWithRefresh'; // <-- your axios instance (DRF + auth)

const normalizeItem = (item, idx) => {
  const src =
    item.file_url ||
    item.video_url ||
    item.url ||
    item.src ||
    item.signed_url ||
    '';

  if (!src) return null; // 🚀 Ignore empty reels

  return {
    id: item.id ?? `idx-${idx}`, // fallback id
    src,
    label: item.label ?? '',
    tag: item.tag ?? '',
  };
};

const VideoCard = ({ video, liked, onLike, onShare, onDownload }) => {
  const videoRef = useRef(null);
  const [loading, setLoading] = useState(true);

  const handleVideoLoad = () => {
    setLoading(false);
    if (videoRef.current) videoRef.current.play().catch(() => {});
  };

  return (
    <div className="mb-2 break-inside-avoid group relative overflow-hidden">
      {video.tag && (
        <span className="absolute top-2 left-2 z-10 bg-pink-500 text-white text-xs font-medium px-2 py-1 rounded-full shadow-md">
          {video.tag}
        </span>
      )}

      <figure className="relative overflow-hidden z-0 transition duration-200">
        {loading && <div className="absolute inset-0 bg-gray-300 animate-pulse" />}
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

      {/* Hover buttons */}
      <div className="absolute top-2 right-2 flex flex-col space-y-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
        <button
          onClick={onLike}
          className={`p-1.5 backdrop-blur-sm rounded-full transition-all duration-200 border ${
            liked
              ? 'bg-primary border-primary text-white'
              : 'bg-black/50 border-pink-500/30 text-white hover:bg-pink-500/20'
          }`}
          title="Like"
        >
          <Heart size={14} className={liked ? 'fill-current' : ''} />
        </button>

        <button
          onClick={onShare}
          className="p-1.5 bg-black/50 backdrop-blur-sm rounded-full hover:bg-pink-500/20 transition-all duration-200 border border-pink-500/30 text-pink-400"
          title="Share"
        >
          <Share2 size={14} />
        </button>

        <button
          onClick={onDownload}
          className="p-1.5 bg-black/50 backdrop-blur-sm rounded-full hover:bg-pink-500/20 transition-all duration-200 border border-pink-500/30 text-pink-400"
          title="Download"
        >
          <Download size={14} />
        </button>
      </div>

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
    </div>
  );
};

const ReelTab = ({ title = 'Video Masonry Grid', isModal = false }) => {
  const [videos, setVideos] = useState([]); // reels stored here
  const [liked, setLiked] = useState({}); // { [id]: true/false }
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState('');
  const [page] = useState(1);
  const pageSize = 50;

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      setLoading(true);
      setErr('');
      try {
        const res = await api.get('/api/quickreel/', {
          params: { page, page_size: pageSize },
        });

        const data = res?.data;
        const rawList = Array.isArray(data) ? data : data?.results ?? [];
        const normalized = rawList.map(normalizeItem).filter(Boolean); // 🚀 Remove empty

        if (!cancelled) {
          setVideos(normalized); // ✅ Fixed: storing in videos state
        }
      } catch (e) {
        if (!cancelled)
          setErr(e?.response?.data?.detail || 'Failed to load reels.');
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    load();
    return () => {
      cancelled = true;
    };
  }, [page]);

  const likedById = useMemo(() => liked, [liked]);

  const toggleLike = (id) => {
    setLiked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const absoluteUrl = (u) => {
    if (!u) return '';
    try {
      return new URL(u, window.location.origin).toString();
    } catch {
      return u;
    }
  };

  const handleShare = (video, index) => {
    const url = absoluteUrl(video.src);
    const shareTitle = `${title} Video ${index + 1}`;
    if (navigator.share) {
      navigator.share({ title: shareTitle, url }).catch(() => {});
    } else {
      navigator.clipboard
        .writeText(url)
        .then(() => alert('Video URL copied to clipboard!'))
        .catch(() => alert('Unable to share. Please copy the URL manually.'));
    }
  };

  const handleDownload = async (video, index) => {
    const url = absoluteUrl(video.src);

    try {
      const a = document.createElement('a');
      a.href = url;
      a.download = `video-${index + 1}.mp4`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      return;
    } catch {
      try {
        const resp = await api.get(url, { responseType: 'blob' });
        const blobUrl = URL.createObjectURL(resp.data);
        const a = document.createElement('a');
        a.href = blobUrl;
        a.download = `video-${index + 1}.mp4`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(blobUrl);
      } catch {
        alert('Unable to download this video.');
      }
    }
  };

  return (
    <div className={isModal ? 'p-2' : ''}>
      <h3
        className={`text-xl md:text-2xl font-bold mb-4 md:mb-6 ${
          isModal ? 'text-center text-white' : 'text-gray-300'
        }`}
      >
        {title}
      </h3>

      {loading && <div className="text-sm text-gray-400">Loading reels…</div>}
      {err && !loading && <div className="text-sm text-red-400">{err}</div>}
      {!loading && !err && videos.length === 0 && (
        <div className="text-sm text-gray-400">No reels found.</div>
      )}

      <div className="columns-2 md:columns-3 lg:columns-4 gap-2">
        {videos.map((video, index) => (
          <VideoCard
            key={video.id}
            video={video}
            liked={!!likedById[video.id]}
            onLike={() => toggleLike(video.id)}
            onShare={() => handleShare(video, index)}
            onDownload={() => handleDownload(video, index)}
          />
        ))}
      </div>
    </div>
  );
};

export default ReelTab;
