import React, { useState, useEffect } from 'react';
import { Heart, Share2, Download } from 'lucide-react';
import api from '../../../api/axiosWithRefresh';
import { isLoggedIn } from '../../../utils/auth';

function normalizeList(data, fieldPriority = []) {
  const raw = Array.isArray(data)
    ? data
    : Array.isArray(data?.results)
    ? data.results
    : Array.isArray(data?.images)
    ? data.images
    : [];

  return raw
    .map((item, idx) => {
      let url = null;
      for (const key of fieldPriority) {
        if (item?.[key] && typeof item[key] === 'string') {
          url = item[key];
          break;
        }
      }
      if (!url) {
        url =
          item?.image_url ||
          item?.url ||
          item?.image ||
          (Array.isArray(item?.output) ? item.output[0] : null) ||
          null;
      }
      if (!url || typeof url !== 'string') return null;
      return { id: item?.id ?? `img-${idx}`, image_url: url };
    })
    .filter(Boolean);
}

const ImageGallery = ({
  onImageSelect,
  title = 'Generated Images',
  isModal = false,
  endpoint = '/api/quickshot/',
  fieldPriority = [],
  hideTitle = false,
}) => {
  const [images, setImages] = useState([]);
  const [likedImages, setLikedImages] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true; // ✅ prevent state updates on unmounted component

    const fetchImages = async () => {
      if (!isLoggedIn()) {
        if (isMounted) {
          setImages([]);
          setLoading(false);
        }
        return;
      }

      try {
        const res = await api.get(endpoint);
        const list = normalizeList(res?.data, fieldPriority);
        if (isMounted) {
          setImages(list);
        }
      } catch (err) {
        console.error('Failed to load images:', err);
        if (isMounted) {
          setImages([]);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchImages();

    return () => {
      isMounted = false;
    };
  }, [endpoint]); // ✅ removed fieldPriority to prevent infinite re-fetch

  const handleLike = (id) => {
    setLikedImages((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleShare = (image) => {
    if (navigator.share) {
      navigator
        .share({
          title: `${title} Image`,
          url: image.image_url,
        })
        .catch(() => {});
    } else {
      navigator.clipboard
        .writeText(image.image_url)
        .then(() => alert('Image URL copied to clipboard!'))
        .catch(() => alert('Unable to share. Please copy the URL manually.'));
    }
  };

  const handleDownload = (image) => {
    const link = document.createElement('a');
    link.href = image.image_url;
    link.download = `generated-${image.id}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (loading) return <p className="text-center text-gray-500">Loading images...</p>;
  if (!images.length) return <p className="text-center text-gray-500">No generated images yet.</p>;

  return (
    <div className={isModal ? 'p-2' : ''}>
      {!hideTitle && (
        <h3
          className={`text-xl md:text-2xl font-bold mb-4 md:mb-6 ${
            isModal ? 'text-center text-white' : 'text-gray-700'
          }`}
        >
          {title}
        </h3>
      )}

      <div className="columns-2 md:columns-3 lg:columns-4 gap-2">
        {images.map((img) => (
          <div
            key={img.id}
            className="mb-2 break-inside-avoid group relative overflow-hidden cursor-pointer"
            onClick={() => onImageSelect && onImageSelect(img)}
          >
            <img
              src={img.image_url}
              alt={`Generated ${img.id}`}
              className="w-full h-auto transform transition-transform duration-500 group-hover:scale-110"
            />

            <div className="absolute top-2 right-2 flex flex-col space-y-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleLike(img.id);
                }}
                className={`p-1.5 backdrop-blur-sm rounded-full transition-all duration-200 border ${
                  likedImages[img.id]
                    ? 'bg-primary border-primary text-white'
                    : 'bg-black/50 border-primary text-pink-400 hover:bg-pink-500/20'
                }`}
                title="Like"
              >
                <Heart size={14} className={`${likedImages[img.id] ? 'fill-current' : ''}`} />
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleShare(img);
                }}
                className="p-1.5 bg-black/50 backdrop-blur-sm rounded-full hover:bg-pink-500/20 transition-all duration-200 border border-pink-500/30 text-pink-400"
                title="Share"
              >
                <Share2 size={14} />
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleDownload(img);
                }}
                className="p-1.5 bg-black/50 backdrop-blur-sm rounded-full hover:bg-pink-500/20 transition-all duration-200 border border-pink-500/30 text-pink-400"
                title="Download"
              >
                <Download size={14} />
              </button>
            </div>

            <div className="absolute inset-0 bg-gradient-to-br from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default ImageGallery;
