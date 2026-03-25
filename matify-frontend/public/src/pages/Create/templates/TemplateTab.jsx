
import React, { useState } from 'react';
// Importing necessary icons from lucide-react
import { Play, Image, Wand2, Edit3, Sparkles, Crown, User } from 'lucide-react';

// Main component for displaying templates
const TemplatesGrid = () => {
  // State to manage the currently active tab
  const [activeTab, setActiveTab] = useState('snaps');
  // State to track the selected template
  const [selectedTemplate, setSelectedTemplate] = useState(null);

  // Tab definitions with icons and labels
  const tabs = [
    { id: 'snaps', label: 'Snaps', icon: Image },
    { id: 'reels', label: 'Reels', icon: Play },
    { id: 'vfx', label: 'VFX', icon: Wand2 },
    { id: 'avatars', label: 'Avatars', icon: User },
    { id: 'edit', label: 'Edit', icon: Edit3 },
  ];

  // Data for the templates. In a real app, this would likely come from an API.
  const templatesData = {
    snaps: [
      { id: 41, title: 'Color Grading', media: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=500&q=80', type: 'image', category: 'Color', isPremium: false, trending: true },
      { id: 42, title: 'BG Remove', media: 'https://images.unsplash.com/photo-1494790108755-2616b612b77c?w=500&q=80', type: 'image', category: 'AI', isPremium: true, trending: false },
      { id: 43, title: 'Text Overlay', media: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=500&q=80', type: 'image', category: 'Typography', isPremium: false, trending: false },
      { id: 44, title: 'Filter Pack', media: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=500&q=80', type: 'image', category: 'Filters', isPremium: true, trending: true },
      { id: 45, title: 'Object Removal', media: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=500&q=80', type: 'image', category: 'AI', isPremium: false, trending: false },
      { id: 46, title: 'Vintage Look', media: 'https://images.unsplash.com/photo-1509967419530-da38b4704bc6?w=500&q=80', type: 'image', category: 'Filters', isPremium: true, trending: true },
      { id: 47, title: 'Light Leaks', media: 'https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?w=500&q=80', type: 'image', category: 'Effects', isPremium: false, trending: false },
      { id: 48, title: 'Sharpen Image', media: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&q=80', type: 'image', category: 'Tools', isPremium: true, trending: false },
    ],
    reels: [
      { id: 11, title: 'Dance Moves', media: 'https://videos.pexels.com/video-files/853890/853890-hd_1920_1080_30fps.mp4', type: 'video', category: 'Dance', isPremium: false, trending: true },
      { id: 12, title: 'Food Recipe', media: 'https://videos.pexels.com/video-files/5597412/5597412-hd_1080_1920_25fps.mp4', type: 'video', category: 'Food', isPremium: true, trending: false },
      { id: 13, title: 'Travel Vlog', media: 'https://videos.pexels.com/video-files/3404275/3404275-hd_1080_1920_25fps.mp4', type: 'video', category: 'Travel', isPremium: false, trending: true },
      { id: 14, title: 'Comedy Skit', media: 'https://videos.pexels.com/video-files/855178/855178-hd_1080_1920_30fps.mp4', type: 'video', category: 'Comedy', isPremium: true, trending: false },
      { id: 15, title: 'Workout Flow', media: 'https://videos.pexels.com/video-files/2789405/2789405-hd_1080_1920_25fps.mp4', type: 'video', category: 'Fitness', isPremium: false, trending: true },
      { id: 16, title: 'DIY Project', media: 'https://videos.pexels.com/video-files/6160200/6160200-hd_1080_1920_25fps.mp4', type: 'video', category: 'Crafts', isPremium: true, trending: false },
    ],
    vfx: [
      { id: 21, title: 'Fire Magic', media: 'https://videos.pexels.com/video-files/4058269/4058269-hd_1080_1920_25fps.mp4', type: 'video', category: 'Elements', isPremium: true, trending: true },
      { id: 22, title: 'Lightning', media: 'https://videos.pexels.com/video-files/5878453/5878453-hd_1080_1920_30fps.mp4', type: 'video', category: 'Weather', isPremium: false, trending: false },
      { id: 23, title: 'Portal Effect', media: 'https://videos.pexels.com/video-files/3129579/3129579-hd_1080_1920_25fps.mp4', type: 'video', category: 'Magic', isPremium: true, trending: true },
    ],
    avatars: [
      { id: 31, title: 'Celeb Style', media: 'https://videos.pexels.com/video-files/7579938/7579938-hd_1080_1920_25fps.mp4', type: 'video', category: 'Entertainment', isPremium: true, trending: true },
      { id: 32, title: 'Movie Look', media: 'https://videos.pexels.com/video-files/8314115/8314115-hd_1080_1920_25fps.mp4', type: 'video', category: 'Cinema', isPremium: false, trending: false },
    ],
    edit: [
      { id: 51, title: 'Color Grade', media: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=500&q=80', type: 'image', category: 'Color', isPremium: false, trending: true },
      { id: 52, title: 'Remove BG', media: 'https://images.unsplash.com/photo-1494790108755-2616b612b77c?w=500&q=80', type: 'image', category: 'AI', isPremium: true, trending: false },
    ],
  };

  return (
    <div className="min-h-screen w-full bg-[#1e1f22] text-white p-4 sm:p-6 font-sans">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <header className="flex flex-col md:flex-row justify-between items-center mb-8 gap-6">
          <div>
            <h2 className="text-3xl font-bold text-primary">
              Templates
            </h2>
            <p className="text-gray-400 text-sm mt-1">Choose from our premium collection</p>
          </div>
          {/* Tabs Navigation - Horizontally scrollable on small screens */}
          <div className="w-full md:w-auto overflow-x-auto">
            <div className="bg-[#2d2e30] p-1.5 rounded-lg flex items-center space-x-1 border border-gray-700/60 min-w-max">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center space-x-2 text-sm font-medium py-2.5 px-4 rounded-md transition-all duration-300 ${activeTab === tab.id
                        ? 'bg-primary text-white shadow-lg shadow-pink-500/20 rounded-sm'
                        : 'text-gray-300 hover:bg-[#3f4043] hover:text-white'
                      }`}
                  >
                    <Icon size={16} />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </header>

        {/* Masonry Grid for Templates - UPDATED for new column layout */}
        <main className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
          {templatesData[activeTab].map((template) => (
            <div
              key={template.id}
              onClick={() => setSelectedTemplate(template)}
              className={`group relative cursor-pointer overflow-hidden rounded-lg break-inside-avoid transition-all duration-300 ${selectedTemplate?.id === template.id
                  ? 'ring-2 ring-pink-500 shadow-2xl shadow-pink-500/30'
                  : 'hover:shadow-xl hover:shadow-purple-500/20'
                }`}
            >
              {/* Media element: either image or video */}
              {template.type === 'image' ? (
                <img src={template.media} alt={template.title} className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-110" />
              ) : (
                <video src={template.media} className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-110" autoPlay loop muted playsInline />
              )}

              {/* Overlay and Content */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent transition-all duration-300"></div>

              {/* Badges */}
              {template.isPremium && (
                <div className="absolute top-2.5 right-2.5 bg-gradient-to-r from-yellow-400 to-orange-500 text-black text-xs font-bold px-2 py-1 rounded-full flex items-center gap-1 shadow-lg">
                  <Crown size={12} fill="currentColor" /> <span>PRO</span>
                </div>
              )}
              {template.trending && (
                <div className="absolute top-2.5 left-2.5 bg-gradient-to-r from-pink-500 to-red-500 text-white text-xs font-bold px-2 py-1 rounded-full flex items-center gap-1 shadow-lg">
                  <Sparkles size={12} fill="currentColor" /> <span>TREND</span>
                </div>
              )}

              {/* Card Info */}
              <div className="absolute bottom-0 left-0 right-0 p-3 text-white">
                <div className="flex justify-between items-end">
                  <div>
                    {/* UPDATED: Title font size changed to text-sm */}
                    <h3 className="font-semibold text-sm mb-1 group-hover:text-pink-300 transition-colors">{template.title}</h3>
                    <p className="text-gray-300 text-xs bg-black/40 px-2 py-0.5 rounded-full inline-block">{template.category}</p>
                  </div>
                  <div className="bg-pink-500 text-white p-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0">
                    <Play size={16} fill="currentColor" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </main>

        {/* Load More Button */}
        <footer className="flex justify-center mt-10">
          <button className="bg-primary hover:from-pink-600 hover:to-purple-700 text-white font-bold py-3 px-8 rounded-lg transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl hover:shadow-pink-500/30 rounded-sm">
            Load More
          </button>
        </footer>
      </div>
    </div>
  );
};

export default TemplatesGrid;