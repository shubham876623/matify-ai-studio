import React, { useState } from 'react';
// import LikedSnapsTab from './favouriteTabs/LikedSnapsTab';
// import LikedReelsTab from './favouriteTabs/LikedReelsTab';
// import LikedVFXTab from './favouriteTabs/LikedVFXTab';
// import LikedAvatarsTab from './favouriteTabs/LikedAvatarsTab';
import LikedSnapsTab from './favouriteTabs/LikedSnapsTab.js';
import LikedAvatarsTab from './favouriteTabs/LikedAvatarsTab';
import LikedReelsTab from './favouriteTabs/LikedReelsTab';
import LikedVFXTab from './favouriteTabs/LikedVFXTab';


const Favourites = () => {
    const [activeTab, setActiveTab] = useState('Snaps');
    const [inputImage, setInputImage] = useState(null);
    const [outputImage, setOutputImage] = useState(null);

    const tabs = [
        'Snaps',
        'Reels',
        'VFX',
        'Avatars',
        'Edits'
    ];

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => setInputImage(e.target.result);
            reader.readAsDataURL(file);
        }
    };

    const generateImage = () => {
        setTimeout(() => {
            setOutputImage(inputImage);
        }, 2000);
    };

    const renderTabContent = () => {
        switch (activeTab) {
            case 'Snaps':
                return <LikedSnapsTab />;
            case 'Reels':
                return <LikedReelsTab />;
            case 'VFX':
            return <LikedVFXTab />
            case 'Avatars':
                return <LikedAvatarsTab />;
            case 'Edits':
                // return <Edits />;
            default:
                return null;
        }
    };

    return (
        <div className="min-h-screen text-white py-4 px-4">
            <div className="relative mb-1">
                <div className="flex space-x-1 overflow-x-auto pb-2 scrollbar-hide">
                    {tabs.map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`flex-shrink-0 px-4 py-2 text-sm font-medium transition-colors ${
                                activeTab === tab
                                    ? 'border-b-2 border-bottom-primary text-white'
                                    : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                            }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>
            </div>
            {renderTabContent()}
        </div>
    );
};

export default Favourites;