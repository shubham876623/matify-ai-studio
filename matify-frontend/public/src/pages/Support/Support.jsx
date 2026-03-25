
import React, { useState } from 'react';
import Footer from 'common/Footer';
// Helper to extract YouTube video ID from various URL formats
const getYouTubeID = (url) => {
  if (!url) return null;
  const match = url.match(/(?:youtu\.be\/|v=)([^&?/]+)/);
  return match ? match[1] : null;
};

const helpItems = [
    {
        icon: "/images/img_label.png",
        title: 'Generate',
        src: 'https://youtu.be/Zi_XLOBDo_Y?si=6-IlN_FVmHH1FLSW',
        points: ['Quickly generate stunning AI images.', 'Simple guide to your first image.', 'Turn ideas into visuals instantly.'],
    },
    {
        icon: "/images/img_label_28x24.png",
        title: 'Generated Images',
        src: 'https://youtu.be/sOnqjkJTMaA?si=MWU0l0RDPuPuFCYG',
        points: ['View all your generated results.', 'Preview with full quality.', 'Download or save to gallery.'],
    },
    {
        icon: "/images/img_label_1.png",
        title: 'Object Removal',
        src: 'https://youtu.be/oRdxUFDoQe0?si=Z6RQgtvRZdQfJDuv',
        points: ['Smart brush tool.', 'AI-powered cleanups.', 'Quick & seamless results.'],
    },
    {
        icon: "/images/img_label_2.png",
        title: 'Add Accessories',
        src: 'https://youtu.be/h_D3VFfhvs4?si=gJyaR05nDsJwlB2P',
        points: ['Choose from a variety of accessories.', 'Upload your own accessory image.', 'AI auto-position & adjust.'],
    },
    {
        icon: "/images/img_label_3.png",
        title: 'Outfit Swap',
        src: 'https://youtu.be/VA5hpF7PH1Q?si=vvXFmm45RN_uP8iO',
        points: ['Try on new styles instantly.', 'Mix & match accessories and clothing.', 'Preview and save in one tap.'],
    },
    {
        icon: "/images/img_label_4.png",
        title: 'Background Replace',
        src: 'https://youtu.be/Zi_XLOBDo_Y?si=6-IlN_FVmHH1FLSW',
        points: ['Remove & replace in one tap.', 'Use built-in or custom backgrounds.', 'Smart edge detection for clean results.'],
    },
    {
        icon: "/images/img_label_5.png",
        title: 'Upscale',
        src: 'https://youtu.be/sOnqjkJTMaA?si=MWU0l0RDPuPuFCYG',
        points: ['Enhance image quality.', 'AI-powered clarity boost.', 'Perfect for prints & social media.'],
    },
    {
        icon: "/images/img_label_6.png",
        title: 'Color Correction',
        src: 'https://youtu.be/oRdxUFDoQe0?si=Z6RQgtvRZdQfJDuv',
        points: ['Smart auto-adjust.', 'Manual sliders for precision.', 'Natural-looking enhancements.'],
    },
    {
        icon: "/images/img_label_7.png",
        title: 'Saved Images',
        src: 'https://youtu.be/h_D3VFfhvs4?si=gJyaR05nDsJwlB2P',
        points: ['All your final results in one place.', 'Organized for quick access.', 'Download, share, or reuse anytime.'],
    },
];

const Support = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [activeVideoId, setActiveVideoId] = useState(null);

  const openModal = (videoUrl) => {
    const id = getYouTubeID(videoUrl);
    if (id) {
      setActiveVideoId(id);
      setModalOpen(true);
    }
  };

  const closeModal = () => {
    setModalOpen(false);
    setActiveVideoId(null);
  };

  return (
    <>
      <div className="flex justify-center items-center px-4  gap-2 py-10 flex-col min-h-screen background-dots">
        <div className="w-full flex flex-col gap-2 md:gap-4 items-center justify-center text-center">
          {/* <header className="grid gap-3 mb-2">
            <h1 className="font-grotesk text-h5 text-primary font-bold md:text-h1">
              Help & Support
            </h1>
            <p className="text-base md:text-lg text-white/70 max-w-2xl">
              Learn how to use all features effectively with our quick tutorials.
            </p>
          </header> */}
          <header className="grid grid-flow-row-dense gap-3 mb-2">
            <h1 className={`font-grotesk text-h5 text-primary font-bold md:text-h1 animated-title fade-in-stagger`}>
               Help & Support
            </h1>
            <p className="text-base md:text-lg text-white/70 max-w-2xl">
               Learn how to use all features effectively with our quick tutorials.
            
            </p>

          </header>
        </div>

        {/* Grid of Tutorial Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-4 md:mt-8">
          {helpItems.map((item, idx) => {
            const videoId = getYouTubeID(item.src);
            const thumbnailUrl = videoId
              ? `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`
              : `data:image/svg+xml,%3Csvg width='600' height='400' xmlns='http://www.w3.org/2000/svg'%3E%3Crect width='100%25' height='100%25' fill='%23f1f5f9'/%3E%3Ctext x='50%25' y='50%25' font-size='20' text-anchor='middle' dy='.3em' fill='%2364748b'%3ENo Video%3C/text%3E%3C/svg%3E`;

            return (
              <div
                key={idx}
                onClick={() => item.src && openModal(item.src)}
                className="border border-gray-200 dark:border-gray-700 rounded-sm overflow-hidden shadow-sm hover:shadow-lg hover:border-purple-400 dark:hover:border-purple-500 transition-all duration-300 group cursor-pointer"
              >
                <div className="relative">
                  <img
                    src={thumbnailUrl}
                    alt={item.title}
                    className="w-full h-48 object-cover bg-gray-100 dark:bg-gray-700"
                  />
                  {item.src && (
                  <div className="absolute inset-0 bg-opacity-20 group-hover:bg-opacity-40 flex items-center justify-center transition-all duration-300">
  {/* The background color class has been changed to bg-transparent */}
  <div className="bg-transparent dark:bg-gray-900 dark:bg-opacity-60 backdrop-blur-sm rounded-full p-2 transform group-hover:scale-110 transition-transform">
    {/* Start: Play Button SVG */}
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="h-8 w-8 text-white"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
      />
    </svg>
    {/* End: Play Button SVG */}
  </div>
</div>
                  )}
                </div>
                <div className="p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <p className="text-lg font-semibold text-gray-900  text-primary">
                      {item.title}
                    </p>
                  </div>
                  <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
                    {item.points.map((point, i) => (
                      <li key={i} className="flex items-start">
                        <span className="w-1.5 h-1.5 bg-purple-400 rounded-full mt-2 mr-2 flex-shrink-0"></span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        {/* Video Modal */}
        {modalOpen && activeVideoId && (
          <div
            onClick={closeModal}
            className="fixed inset-0 z-50 bg-black bg-opacity-70 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="bg-black dark:bg-gray-800 rounded-sm shadow-2xl w-full max-w-3xl relative"
            >
              <button
                onClick={closeModal}
                className="absolute -top-3 -right-3 text-white bg-gray-800 rounded-full bg-black border rounded-full w-8 h-8 text-lg"
              >
                ×
              </button>
              <div className="aspect-video w-full rounded-sm overflow-hidden p-4">
                <iframe
                  className="w-full h-full rounded-sm"
                  src={`https://www.youtube.com/embed/${activeVideoId}?autoplay=1&rel=0`}
                  title="YouTube video player"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            </div>
          </div>
        )}
      </div>

      <Footer />
    </>
  );
};

export default Support;