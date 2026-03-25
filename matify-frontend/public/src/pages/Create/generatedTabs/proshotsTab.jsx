import React, { useEffect, useState } from "react";
import { Heart, Share2, Download } from "lucide-react";
import api from "../../../api/axiosWithRefresh";

// ✅ Dummy fallback only if API returns empty
const DUMMY_IMAGES = [
  { id: "p1", image_url: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=800" },
  { id: "p2", image_url: "https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=800" },
  { id: "p3", image_url: "https://images.pexels.com/photos/1065084/pexels-photo-1065084.jpeg?auto=compress&cs=tinysrgb&w=800" },
  { id: "p4", image_url: "https://images.pexels.com/photos/837358/pexels-photo-837358.jpeg?auto=compress&cs=tinysrgb&w=800" },
  { id: "p5", image_url: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=800" },
];

// 🔧 Normalize anything -> [{id, image_url}]
function normalizeList(data) {
  // backend returns a flat array of objects from ProshotsSerializer
  // fields: id, user, proshot_url, created_at
  const raw = Array.isArray(data)
    ? data
    : Array.isArray(data?.results)
    ? data.results
    : Array.isArray(data?.images)
    ? data.images
    : [];

  const list = raw
    .map((item, idx) => {
      const url =
        item?.proshot_url ||   // ✅ our backend field
        item?.image_url   ||
        item?.url         ||
        item?.image       ||
        (Array.isArray(item?.output) ? item.output[0] : null);

      if (!url || typeof url !== "string") return null;
      return { id: item?.id ?? `pro-${idx}`, image_url: url };
    })
    .filter(Boolean);

  return list;
}

const ProShot = ({ onImageSelect, isModal = false }) => {
  const [images, setImages] = useState([]);
  const [liked, setLiked] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        // ✅ hits your DRF get() for Proshots
        const res = await api.get("/api/proshot/");
        console.log(res.data)
        const list = normalizeList(res?.data);

        // Prefer backend results; fallback to dummy only if empty
        setImages(list.length ? list : DUMMY_IMAGES);
      } catch (e) {
        console.warn("ProShots fetch failed, using dummy:", e?.message || e);
        setImages(DUMMY_IMAGES);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const handleLike = (id) =>
    setLiked((prev) => ({ ...prev, [id]: !prev[id] }));

  const handleShare = (img) => {
    if (navigator.share) {
      navigator.share({ title: "Pro Shot", url: img.image_url }).catch(() => {});
    } else {
      navigator.clipboard
        .writeText(img.image_url)
        .then(() => alert("Image URL copied!"))
        .catch(() => alert("Copy failed. Please copy manually."));
    }
  };

  const handleDownload = (img) => {
    const a = document.createElement("a");
    a.href = img.image_url;
    a.download = `proshot-${img.id}.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  if (loading) return <p className="text-center text-gray-500">Loading Pro Shots…</p>;

  return (
    <div className={isModal ? "p-2" : ""}>
      {/* No heading above the images, per your request */}
      <div className="columns-2 md:columns-3 lg:columns-4 gap-2">
        {images.map((img) => (
          <div
            key={img.id}
            className="mb-2 break-inside-avoid group relative overflow-hidden cursor-pointer"
            onClick={() => onImageSelect && onImageSelect(img)}
          >
            <img
              src={img.image_url}
              alt={`Pro Shot ${img.id}`}
              className="w-full h-auto transform transition-transform duration-500 group-hover:scale-110"
            />

            {/* Action buttons */}
            <div className="absolute top-2 right-2 flex flex-col space-y-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleLike(img.id);
                }}
                className={`p-1.5 backdrop-blur-sm rounded-full transition-all duration-200 border ${
                  liked[img.id]
                    ? "bg-primary border-primary text-white"
                    : "bg-black/50 border-primary text-pink-400 hover:bg-pink-500/20"
                }`}
                title="Like"
              >
                <Heart size={14} className={`${liked[img.id] ? "fill-current" : ""}`} />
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

            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProShot;
