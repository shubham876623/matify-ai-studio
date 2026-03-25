import React, { useState, useRef, useEffect } from 'react';
// Import useNavigate for routing
import { useNavigate } from 'react-router-dom';

// Updated icon imports
import {
    Heart, Share2, Download, ChevronDown, Video, Image, Film,
    Settings2, Clapperboard, UserCircle, LayoutGrid,
    MicVocal
} from 'lucide-react';
import { ReactCompareSlider, ReactCompareSliderImage } from 'react-compare-slider';
import HomeNavbar from './HomeNavbar';
// import HomePageNavbar from './HomePageNavbar';

// --- Data Arrays --- (These remain unchanged)

const images = [
    { type: 'image', src: '/_next/photo_studio/1.png', label: 'Shots' },
    { type: 'image', src: '/_next/photo_studio/2.png', label: 'Shots' },
    { type: 'image', src: '/_next/photo_studio/3.png', label: 'Shots' },
    { type: 'image', src: '/_next/photo_studio/4.png', label: 'Shots' },
    { type: 'image', src: '/_next/photo_studio/5.png', label: 'Shots' },
    { type: 'image', src: '/_next/photo_studio/6.png', label: 'Shots' },
    { type: 'image', src: '/_next/photo_studio/7.png', label: 'Shots' },
    { type: 'image', src: '/_next/photo_studio/8.png', label: 'Shots' },
    { type: 'image', src: '/_next/photo_studio/9.png', label: 'Shots' },
    { type: 'image', src: '/_next/photo_studio/10.png', label: 'Shots' },
    { type: 'image', src: '/_next/photo_studio/11.png', label: 'Shots' },
    { type: 'image', src: '/_next/photo_studio/12.png', label: 'Shots' },
    { type: 'image', src: '/_next/photo_studio/13.png', label: 'Shots' },
    { type: 'image', src: '/_next/photo_studio/14.png', label: 'Shots' },
    { type: 'image', src: '/_next/photo_studio/15.png', label: 'Shots' },
    { type: 'image', src: '/_next/photo_studio/16.png', label: 'Shots' },
    { type: 'image', src: '/_next/photo_studio/17.png', label: 'Shots' },
    { type: 'image', src: '/_next/photo_studio/18.png', label: 'Shots' },
    { type: 'image', src: '/_next/photo_studio/19.png', label: 'Shots' },
    { type: 'image', src: '/_next/photo_studio/20.png', label: 'Shots' },
    { type: 'image', src: '/_next/photo_studio/21.png', label: 'Shots' },
    { type: 'image', src: '/_next/photo_studio/22.png', label: 'Shots' },
    { type: 'image', src: '/_next/photo_studio/23.png', label: 'Shots' },
    { type: 'image', src: '/_next/photo_studio/24.png', label: 'Shots' },
    { type: 'image', src: '/_next/photo_studio/25.png', label: 'Shots' },
];


const videos = [
    { type: 'video', src: '/_next/Videoshoot/1.mp4', label: 'Reels' },
    { type: 'video', src: '/_next/Videoshoot/2.mp4', label: 'Reels' },
    { type: 'video', src: '/_next/Videoshoot/3.mp4', label: 'Reels' },
    { type: 'video', src: '/_next/Videoshoot/4.mp4', label: 'Reels' },
    { type: 'video', src: '/_next/Videoshoot/5.mp4', label: 'Reels' },
    { type: 'video', src: '/_next/Videoshoot/6.mp4', label: 'Reels' },
    { type: 'video', src: '/_next/Videoshoot/7.mp4', label: 'Reels' },
    { type: 'video', src: '/_next/Videoshoot/8.mp4', label: 'Reels' },
    { type: 'video', src: '/_next/Videoshoot/9.mp4', label: 'Reels' },
    { type: 'video', src: '/_next/Videoshoot/10.mp4', label: 'Reels' },
    { type: 'video', src: '/_next/Videoshoot/11.mp4', label: 'Reels' },
    { type: 'video', src: '/_next/Videoshoot/12.mp4', label: 'Reels' },
    { type: 'video', src: '/_next/Videoshoot/13.mp4', label: 'Reels' },
    { type: 'video', src: '/_next/Videoshoot/14.mp4', label: 'Reels' },
    { type: 'video', src: '/_next/Videoshoot/15.mp4', label: 'Reels' },
    { type: 'video', src: '/_next/Videoshoot/16.mp4', label: 'Reels' },
    { type: 'video', src: '/_next/Videoshoot/17.mp4', label: 'Reels' },
    { type: 'video', src: '/_next/Videoshoot/18.mp4', label: 'Reels' },
    { type: 'video', src: '/_next/Videoshoot/19.mp4', label: 'Reels' },
    { type: 'video', src: '/_next/Videoshoot/20.mp4', label: 'Reels' },
    { type: 'video', src: '/_next/Videoshoot/21.mp4', label: 'Reels' },
    { type: 'video', src: '/_next/Videoshoot/22.mp4', label: 'Reels' },
    { type: 'video', src: '/_next/Videoshoot/23.mp4', label: 'Reels' },
    { type: 'video', src: '/_next/Videoshoot/24.mp4', label: 'Reels' },
    { type: 'video', src: '/_next/Videoshoot/25.mp4', label: 'Reels' },
];

const avatars = [
    { type: 'video', category: 'Avatar', src: '/_next/ai_avatars/1.mp4', label: 'AI Avatar ', tag: 'Top Choice', aspectRatio: '1.333 / 1' },
    { type: 'video', category: 'Avatar', src: '/_next/ai_avatars/2.mp4', label: 'AI Avatar ', tag: 'Top Choice', aspectRatio: '0.75 / 1' },
    { type: 'video', category: 'Avatar', src: '/_next/ai_avatars/3.mp4', label: 'AI Avatar ', tag: 'Top Choice', aspectRatio: '1 / 1' },
];

const vfx = [
    { type: 'video', category: 'VFX', src: '/_next/Visual Effects/Boom_Drop.mp4', label: 'Boom Drop', tag: 'Top Choice', aspectRatio: '0.75 / 1' },
    { type: 'video', category: 'VFX', src: '/_next/Visual Effects/Anime_Story.mp4', label: 'Anime Story', tag: 'New', aspectRatio: '1 / 1' },
    { type: 'video', category: 'VFX', src: '../../../_next/Visual Effects/Boom_Drop.mp4', label: 'Boom Drop', tag: 'Top Choice', aspectRatio: '0.75 / 1' },
    { type: 'video', category: 'VFX', src: '../../../_next/Visual Effects/Anime_Story.mp4', label: 'Anime Story', tag: 'New', aspectRatio: '1 / 1' },
    { type: 'video', category: 'VFX', src: '../../../_next/Visual Effects/Ballon_Belly.mp4', label: 'Ballon Belly', tag: 'Top Choice', aspectRatio: '0.66 / 1' },
    { type: 'video', category: 'VFX', src: '../../../_next/Visual Effects/Barbie_effect.mp4', label: 'Barbie effect', tag: 'Top Choice', aspectRatio: '1.77 / 1' },
    { type: 'video', category: 'VFX', src: '../../../_next/Visual Effects/Batman_effect.mp4', label: 'Batman effect', tag: 'New', aspectRatio: '2 / 1' },
    { type: 'video', category: 'VFX', src: '../../../_next/Visual Effects/Eveil_Smile.mp4', label: 'Eveil Smile', tag: 'Top Choice', aspectRatio: '1.5 / 1' },
    { type: 'video', category: 'VFX', src: '../../../_next/Visual Effects/Trippy_Lillies.mp4', label: 'Trippy Lillies', aspectRatio: '1 / 1' },
    { type: 'video', category: 'VFX', src: '../../../_next/Visual Effects/Fairy_Wings.mp4', label: 'Fairy Wings', aspectRatio: '0.75 / 1' },
    { type: 'video', category: 'VFX', src: '../../../_next/Visual Effects/Fire_Roar.mp4', label: 'Fire Roar', tag: 'New', aspectRatio: '1.33 / 1' },
    { type: 'video', category: 'VFX', src: '../../../_next/Visual Effects/Hunk.mp4', label: 'Hunk', aspectRatio: '0.66 / 1' },
    { type: 'video', category: 'VFX', src: '../../../_next/Visual Effects/Kungfu_club.mp4', label: 'Kungfu club', tag: 'Mixed', aspectRatio: '1.77 / 1' },
    { type: 'video', category: 'VFX', src: '../../../_next/Visual Effects/LongHair_Magic.mp4', label: 'LongHair Magic', aspectRatio: '1 / 1' },
    { type: 'video', category: 'VFX', src: '../../../_next/Visual Effects/Love_Punch.mp4', label: 'Love Punch', aspectRatio: '2 / 1' },
    { type: 'video', category: 'VFX', src: '../../../_next/Visual Effects/Lovely_Hug.mp4', label: 'Lovely Hug', tag: 'New', aspectRatio: '1.5 / 1' },
    { type: 'video', category: 'VFX', src: '../../../_next/Visual Effects/Money_tornado.mp4', label: 'Money tornado', aspectRatio: '0.75 / 1' },
    { type: 'video', category: 'VFX', src: '../../../_next/Visual Effects/Oscar_Winner.mp4', label: 'Oscar Winner', tag: 'Mixed', aspectRatio: '1.33 / 1.7' },
    { type: 'video', category: 'VFX', src: '../../../_next/Visual Effects/Rainbow_effect.mp4', label: 'Rainbow effect', tag: 'New', aspectRatio: '1 / 1' },
    { type: 'video', category: 'VFX', src: '../../../_next/Visual Effects/Redemption_Rain.mp4', label: 'Redemption Rain', tag: 'New', aspectRatio: '0.66 / 1' },
    { type: 'video', category: 'VFX', src: "../../../_next/Visual Effects/Shark_Snap.mp4", label: 'Shark Snap', tag: 'Top Choice', aspectRatio: '1.77 / 1' },
    { type: 'video', category: 'VFX', src: "../../../_next/Visual Effects/Simpson's_homie.mp4", label: "Simpson's homie", tag: 'Mixed', aspectRatio: '1.5 / 1' }
];

const photoEdits = [
    { type: 'edit', label: 'Accessory Edit', before: '/_next/befor_after/Add_Accesories_Before.png', after: '/_next/befor_after/Add_Accesories_After.png' },
    { type: 'edit', label: 'Background Edit', before: '/_next/befor_after/Background_Before.png', after: '/_next/befor_after/Background_After.png' },
    { type: 'edit', label: 'Outfit Swap', before: '/_next/befor_after/Oufit_Swap_Before.png', after: '/_next/befor_after/Oufit_Swap_After.png' },
];


// --- Reusable Card Components ---

// Added onGenerate to props
const ImageCard = ({ item, index, isLiked, onLike, onShare, onDownload, onGenerate }) => (
    <div className="md:mb-2 break-inside-avoid group relative overflow-hidden">
        <img
            src={item.src}
            alt={item.label}
            className="w-full transform transition-transform duration-500 group-hover:scale-110"
        />
        {/* --- THIS ICON IS NOW ALWAYS VISIBLE --- */}
        <div className="absolute top-2 left-2 ">
            <div className="p-1.5 bg-black/50 backdrop-blur-sm rounded-full border border-pink-500/30 text-pink-400">
                <Image size={14} />
            </div>
        </div>

        {/* --- THIS OVERLAY AND ITS CONTENT ONLY SHOWS ON HOVER --- */}
        <div className="absolute inset-0 p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between pointer-events-none" style={{ marginLeft: "35px" }}>
            <div className="flex items-center space-x-2 self-start">
                <h6 className="text-xs font-bold bg-black/50 backdrop-blur-sm text-white px-2 py-1 rounded-sm">{item.label}</h6>
            </div>
            <div className="self-end flex flex-col space-y-1 pointer-events-auto">
                <button
                    onClick={() => onLike(index)}
                    className={`p-1.5 backdrop-blur-sm rounded-full transition-all duration-200 border ${isLiked
                        ? 'bg-primary border-primary text-white'
                        : 'bg-black/50 border-primary text-pink-400 hover:bg-pink-500/20'
                        }`}
                    title="Like"
                >
                    <Heart size={14} className={`${isLiked ? 'fill-current' : ''}`} />
                </button>
                <button
                    onClick={() => onShare(item)}
                    className="p-1.5 bg-black/50 backdrop-blur-sm rounded-full hover:bg-pink-500/20 transition-all duration-200 border border-pink-500/30 text-pink-400"
                    title="Share"
                >
                    <Share2 size={14} />
                </button>
                <button
                    onClick={() => onDownload(item)}
                    className="p-1.5 bg-black/50 backdrop-blur-sm rounded-full hover:bg-pink-500/20 transition-all duration-200 border border-pink-500/30 text-pink-400"
                    title="Download"
                >
                    <Download size={14} />
                </button>
            </div>
            <div className="justify-center flex pointer-events-auto">
                <button
                    type="button"
                    onClick={onGenerate}
                    className="inline-flex text-primary bg-light-pink items-center justify-center gap-2 px-5 h-10 text-sm font-medium transition-colors rounded-full text-white shadow-lg hover:bg-pink-600 focus:outline-none focus:ring-2 focus:ring-pink-400 focus:ring-offset-2 focus:ring-offset-gray-900"
                >
                    <Image className="w-5 h-5 " />
                    <span>Generate</span>
                </button>
            </div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-br from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
    </div>
);

// Added onGenerate to props
const VideoCard = ({ item, index, isLiked, onLike, onShare, onDownload, onGenerate }) => {
    const videoRef = useRef(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const video = videoRef.current;
        if (video) {
            const playPromise = video.play();
            if (playPromise !== undefined) {
                playPromise.catch(error => {
                    console.log("Autoplay was prevented:", error);
                    setLoading(false);
                });
            }
        }
    }, []);

    const handleVideoLoad = () => setLoading(false);

    return (
        <div className="mb-2 break-inside-avoid group relative overflow-hidden">
            <figure className="relative overflow-hidden z-0 transition duration-200">
                {loading && <div className="absolute inset-0 bg-gray-800 animate-pulse"></div>}
                <video
                    ref={videoRef}
                    src={item.src}
                    className="w-full h-auto object-cover"
                    aria-label={item.label}
                    onLoadedData={handleVideoLoad}
                    autoPlay // Add autoPlay attribute
                    muted
                    loop
                    playsInline
                />
            </figure>
            {/* --- THIS ICON IS NOW ALWAYS VISIBLE --- */}
            <div className="absolute top-2 left-2 ">
                <div className="p-1.5 bg-black/50 backdrop-blur-sm rounded-full border border-pink-500/30 text-pink-400">
                    <Film size={14} />
                </div>
            </div>

            {/* --- THIS OVERLAY AND ITS CONTENT ONLY SHOWS ON HOVER --- */}
            <div className="absolute inset-0 p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between z-20 pointer-events-none" style={{ marginLeft: "35px" }}>
                <div className="flex items-center space-x-2 self-start">
                    <h6 className="text-xs font-bold bg-black/50 backdrop-blur-sm text-white px-2 py-1 rounded-sm">{item.label}</h6>
                </div>
                <div className="self-end flex flex-col space-y-1 pointer-events-auto">
                    <button
                        onClick={() => onLike(index)}
                        className={`p-1.5 backdrop-blur-sm rounded-full transition-all duration-200 border ${isLiked ? 'bg-primary border-primary text-white' : 'bg-black/50 border-primary text-pink-400 hover:bg-pink-500/20'}`}
                        title="Like"
                    >
                        <Heart size={14} className={`${isLiked ? 'fill-current' : ''}`} />
                    </button>
                    <button
                        onClick={() => onShare(item)}
                        className="p-1.5 bg-black/50 backdrop-blur-sm rounded-full hover:bg-pink-500/20 transition-all duration-200 border border-pink-500/30 text-pink-400"
                        title="Share"
                    >
                        <Share2 size={14} />
                    </button>
                    <button
                        onClick={() => onDownload(item)}
                        className="p-1.5 bg-black/50 backdrop-blur-sm rounded-full hover:bg-pink-500/20 transition-all duration-200 border border-pink-500/30 text-pink-400"
                        title="Download"
                    >
                        <Download size={14} />
                    </button>
                </div>
                <div className="flex justify-center  pointer-events-auto">
                    <button
                        type="button"
                        onClick={onGenerate}
                        className="inline-flex items-center justify-center text-primary bg-light-pink gap-2 px-5 h-10 text-sm font-medium transition-colors rounded-full text-white shadow-lg hover:bg-pink-600 focus:outline-none focus:ring-2 focus:ring-pink-400 focus:ring-offset-2 focus:ring-offset-gray-900" style={{ marginLeft: "35px" }}>
                        <Film className="w-5 h-5" />
                        <span>Generate</span>
                    </button>
                </div>
            </div>
        </div>
    );
};

// Added onGenerate to props
const AspectRatioVideoCard = ({ item, index, isLiked, onLike, onShare, onDownload, icon, onGenerate }) => {
    const videoRef = useRef(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const video = videoRef.current;
        if (video) {
            const playPromise = video.play();
            if (playPromise !== undefined) {
                playPromise.catch(error => {
                    console.log("Autoplay was prevented:", error);
                    setLoading(false);
                });
            }
        }
    }, []);

    const handleVideoLoad = () => setLoading(false);

    return (
        <div
            className="mb-2 break-inside-avoid group relative overflow-hidden"
            style={{ aspectRatio: item.aspectRatio }}
        >
            <figure className="relative w-full h-full overflow-hidden z-0 transition duration-200">
                {loading && <div className="absolute inset-0 bg-gray-800 animate-pulse"></div>}
                <video
                    ref={videoRef}
                    src={item.src}
                    className="w-full h-full object-cover"
                    aria-label={item.label}
                    onLoadedData={handleVideoLoad}
                    autoPlay // Add autoPlay attribute
                    muted
                    loop
                    playsInline
                />
            </figure>
            {/* --- THIS ICON IS NOW ALWAYS VISIBLE --- */}
            <div className="absolute top-2 left-2 ">
                <div className="p-1.5 bg-black/50 backdrop-blur-sm rounded-full border border-pink-500/30 text-pink-400">
                    {React.cloneElement(icon, { size: 14 })}
                </div>
            </div>

            {/* --- THIS OVERLAY AND ITS CONTENT ONLY SHOWS ON HOVER --- */}
            <div className="absolute inset-0 p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between z-20 pointer-events-none" style={{ marginLeft: "35px" }}>
                <div className="flex items-center space-x-2 self-start">
                    <h6 className="text-xs font-bold bg-black/50 backdrop-blur-sm text-white px-2 py-1 rounded-sm">{item.label}</h6>
                </div>
                <div className="self-end flex flex-col space-y-1 pointer-events-auto">
                    <button
                        onClick={() => onLike(index)}
                        className={`p-1.5 backdrop-blur-sm rounded-full transition-all duration-200 border ${isLiked ? 'bg-primary border-primary text-white' : 'bg-black/50 border-primary text-pink-400 hover:bg-pink-500/20'}`}
                        title="Like"
                    >
                        <Heart size={14} className={`${isLiked ? 'fill-current' : ''}`} />
                    </button>
                    <button
                        onClick={() => onShare(item)}
                        className="p-1.5 bg-black/50 backdrop-blur-sm rounded-full hover:bg-pink-500/20 transition-all duration-200 border border-pink-500/30 text-pink-400"
                        title="Share"
                    >
                        <Share2 size={14} />
                    </button>
                    <button
                        onClick={() => onDownload(item)}
                        className="p-1.5 bg-black/50 backdrop-blur-sm rounded-full hover:bg-pink-500/20 transition-all duration-200 border border-pink-500/30 text-pink-400"
                        title="Download"
                    >
                        <Download size={14} />
                    </button>
                </div>
                <div className="justify-center flex pointer-events-auto">
                    <button
                        type="button"
                        onClick={onGenerate}
                        className="inline-flex items-center justify-center text-primary bg-light-pink gap-2 px-5 h-10 text-sm font-medium transition-colors rounded-full text-white shadow-lg hover:bg-pink-600 focus:outline-none focus:ring-2 focus:ring-pink-400 focus:ring-offset-2 focus:ring-offset-gray-900"
                    >
                        {React.cloneElement(icon, { className: "w-5 h-5" })}
                        <span>Generate</span>
                    </button>
                </div>
            </div>
        </div>
    );
};

// Added onGenerate to props
const BeforeAfterCard = ({ item, index, isLiked, onLike, onShare, onDownload, onGenerate }) => (
    <div className="mb-2 break-inside-avoid group relative overflow-hidden rounded-sm">
        <ReactCompareSlider
            itemOne={<ReactCompareSliderImage src={item.before} alt="Before edit" />}
            itemTwo={<ReactCompareSliderImage src={item.after} alt="After edit" />}
        />
        {/* --- THIS ICON IS NOW ALWAYS VISIBLE --- */}
        <div className="absolute top-2 left-2 z-20">
            <div className="p-1.5 bg-black/50 backdrop-blur-sm rounded-full border border-pink-500/30 text-pink-400" >
                <Settings2 size={14} />
            </div>
        </div>

        {/* --- THIS OVERLAY AND ITS CONTENT ONLY SHOWS ON HOVER --- */}
        <div className="absolute inset-0 p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between  pointer-events-none" style={{ marginLeft: "35px" }}>
            <div className="flex items-center space-x-2 self-start">
                <h6 className="text-xs font-bold bg-black/50 backdrop-blur-sm text-white px-2 py-1 rounded-sm">{item.label}</h6>
            </div>
            <div className="self-end flex flex-col space-y-1 pointer-events-auto">
                <button
                    onClick={() => onLike(index)}
                    className={`p-1.5 backdrop-blur-sm rounded-full transition-all duration-200 border ${isLiked
                        ? 'bg-primary border-primary text-white'
                        : 'bg-black/50 border-primary text-pink-400 hover:bg-pink-500/20'
                        }`}
                    title="Like"
                >
                    <Heart size={14} className={`${isLiked ? 'fill-current' : ''}`} />
                </button>
                <button
                    onClick={() => onShare({ src: item.after, type: 'image' })}
                    className="p-1.5 bg-black/50 backdrop-blur-sm rounded-full hover:bg-pink-500/20 transition-all duration-200 border border-pink-500/30 text-pink-400"
                    title="Share"
                >
                    <Share2 size={14} />
                </button>
                <button
                    onClick={() => onDownload({ src: item.after, type: 'image' })}
                    className="p-1.5 bg-black/50 backdrop-blur-sm rounded-full hover:bg-pink-500/20 transition-all duration-200 border border-pink-500/30 text-pink-400"
                    title="Download"
                >
                    <Download size={14} />
                </button>
            </div>
            <div className="justify-center flex pointer-events-auto">
                <button
                    type="button"
                    onClick={onGenerate}
                    className="inline-flex items-center justify-center text-primary bg-light-pink gap-2 px-5 h-10 text-sm font-medium transition-colors rounded-full text-white shadow-lg hover:bg-pink-600 focus:outline-none focus:ring-2 focus:ring-pink-400 focus:ring-offset-2 focus:ring-offset-gray-900"
                >
                    <Settings2 className="w-5 h-5" />
                    <span>Generate</span>
                </button>
            </div>
        </div>
    </div>
);


// --- Main Explore Component ---

const Explore = () => {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [creationType, setCreationType] = useState('View All');
    const dropdownRef = useRef(null);
    const [likedItems, setLikedItems] = useState({});

    // --- ROUTING: Initialize navigate hook ---
    const navigate = useNavigate();

    const allMedia = React.useMemo(() => [...images, ...videos, ...avatars, ...vfx, ...photoEdits].sort(() => Math.random() - 0.5), []);

    const dropdownOptions = [
        { name: 'View All', icon: <LayoutGrid className="w-4 h-4 mr-3 text-pink-400" /> },
        { name: 'Snaps', icon: <Image className="w-4 h-4 mr-3 text-pink-400" /> },
        { name: 'Reels', icon: <Film className="w-4 h-4 mr-3 text-pink-400" /> },
        { name: 'Avatars', icon: <MicVocal className="w-4 h-4 mr-3 text-pink-400" /> },
        { name: 'VFX', icon: <Clapperboard className="w-4 h-4 mr-3 text-pink-400" /> },
        { name: 'Edit', icon: <Settings2 className="w-4 h-4 mr-3 text-pink-400" /> },
    ];

    const currentOption = dropdownOptions.find(option => option.name === creationType);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsDropdownOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleDropdownSelect = (optionName) => {
        setCreationType(optionName);
        setIsDropdownOpen(false);
    };

    const handleLike = (id) => setLikedItems(prev => ({ ...prev, [id]: !prev[id] }));

    const handleShare = (item) => {
        const url = window.location.origin + item.src;
        if (navigator.share) {
            navigator.share({ title: `Check out this ${item.type}`, url }).catch(console.error);
        } else {
            navigator.clipboard.writeText(url)
                .then(() => alert(`${item.type} URL copied to clipboard!`))
                .catch(() => alert('Could not copy URL.'));
        }
    };

    const handleDownload = (item) => {
        const link = document.createElement('a');
        link.href = item.src;
        const fileExtension = item.type === 'image' ? 'png' : 'mp4';
        link.download = `media-${Date.now()}.${fileExtension}`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    // --- ROUTING: Handler for generate button clicks ---
    const handleGenerate = () => {
        navigate('/create');
    };

    const renderContent = () => {
        let contentToShow;
        switch (creationType) {
            case 'View All': contentToShow = allMedia; break;
            case 'Snaps': contentToShow = images; break;
            case 'Reels': contentToShow = videos; break;
            case 'Avatars': contentToShow = avatars; break;
            case 'VFX': contentToShow = vfx; break;
            case 'Edit': contentToShow = photoEdits; break;
            default: return <div className="text-center text-gray-400 py-20"><h2 className="text-2xl font-bold">Coming soon...</h2></div>;
        }

        return (
            <div className="columns-2 md:columns-3 lg:columns-5 gap-2">
                {contentToShow.map((item, index) => {
                    const uniqueId = `${item.type}-${item.src}-${index}`;

                    if (item.type === 'edit') {
                        return (
                            <BeforeAfterCard
                                key={uniqueId}
                                item={item}
                                index={uniqueId}
                                isLiked={!!likedItems[uniqueId]}
                                onLike={handleLike}
                                onShare={handleShare}
                                onDownload={handleDownload}
                                onGenerate={handleGenerate} // Pass handler
                            />
                        );
                    }
                    if (item.type === 'image') {
                        return (
                            <ImageCard
                                key={uniqueId}
                                item={item}
                                index={uniqueId}
                                isLiked={!!likedItems[uniqueId]}
                                onLike={handleLike}
                                onShare={handleShare}
                                onDownload={handleDownload}
                                onGenerate={handleGenerate} // Pass handler
                            />
                        );
                    }
                    if (item.type === 'video') {
                        if (item.category === 'Avatar' || item.category === 'VFX') {
                            const icon = item.category === 'Avatar' ? <MicVocal /> : <Clapperboard />;
                            return (
                                <AspectRatioVideoCard
                                    key={uniqueId}
                                    item={item}
                                    index={uniqueId}
                                    isLiked={!!likedItems[uniqueId]}
                                    onLike={handleLike}
                                    onShare={handleShare}
                                    onDownload={handleDownload}
                                    icon={icon}
                                    onGenerate={handleGenerate} // Pass handler
                                />
                            );
                        }
                        return (
                            <VideoCard
                                key={uniqueId}
                                item={item}
                                index={uniqueId}
                                isLiked={!!likedItems[uniqueId]}
                                onLike={handleLike}
                                onShare={handleShare}
                                onDownload={handleDownload}
                                onGenerate={handleGenerate} // Pass handler
                            />
                        );
                    }
                    return null;
                })}
            </div>
        );
    };

    return (
        <div className="bg-black text-white font-sans min-h-screen">
            <main className="mx-auto px-4 p-0">
                <div className="flex  sm:flex-row items-center justify-between  mt-4 mb-2 ">
                    <div className="flex  justify-center items-center pt-10 ">
                        <h4 className="text-md text-white px-4">
                            The Social Network for <span className="text-primary">AI Creators</span>
                        </h4>
                        <div className="relative" ref={dropdownRef}>
                            <button
                                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                                className="inline-flex items-center space-x-2 bg-gray-800 px-2 py-1 cursor-pointer text-primary border-primary transition-colors min-w-[90px] justify-between text-[10px]"
                            >
                                {currentOption &&
                                    React.cloneElement(currentOption.icon, {
                                        className: "w-3 h-3 text-primary",
                                    })}
                                <span className="truncate">{creationType}</span>
                                <ChevronDown
                                    className={`w-3 h-3 transition-transform duration-200 flex-shrink-0 text-primary ${isDropdownOpen ? "rotate-180" : ""
                                        }`}
                                />
                            </button>

                            {isDropdownOpen && (
                                <div className="origin-top-right absolute right-0 mt-1 w-48 shadow-lg bg-gray-800 ring-1 ring-black ring-opacity-5 z-50 border border-gray-700 rounded-sm">
                                    <div className="py-1" role="menu">
                                        {dropdownOptions.map((option) => (
                                            <a
                                                key={option.name}
                                                href="#"
                                                onClick={(e) => {
                                                    e.preventDefault();
                                                    handleDropdownSelect(option.name);
                                                }}
                                                className="flex items-center px-3 py-2 text-xs text-pink-400 hover:bg-gray-700 transition-colors"
                                            >
                                                {option.icon}
                                                <span className="pl-1">{option.name}</span>
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                    </div>


                    <div className="hidden lg:block ">
                        <HomeNavbar />
                    </div>

                </div>

                <div className=" py-2 md:py-5">
                    {renderContent()}
                </div>
            </main>
        </div>
    );
};

export default Explore;