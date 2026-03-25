import React, { useState } from 'react';
import { Upload, Heart, Palette, Image, Zap, Trash2 } from 'lucide-react';
// import ObjectRemoval from './editComponents/ObjectRemoval';
// import Inpainting from './editComponents/Inpainting';
// import BackgroundReplacement from './editComponents/BackgroundReplacement';
// import ColorCorrection from './editComponents/ColorCorrection';
// import Upscale from './editComponents/Upscale';
import ObjectRemovalWithOutput from './editComponents/ObjectRemovalWithOutput';
import Inpainting from './editComponents/Inpainting';
import BackgroundReplacement from './editComponents/BackgroundReplacement';
import ColorCorrection from './editComponents/ColorCorrection';
import Upscale from './editComponents/Upscale';

const Edit = () => {
    const [activeTab, setActiveTab] = useState('Object Removal');
    const [inputImage, setInputImage] = useState(null);
    const [outputImage, setOutputImage] = useState(null);

    const tabs = [
        'Object Removal',
        'Inpainting',
        'Background Replacement',
        'Color Correction',
        'Upscale'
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
        // Simulate processing - in real app this would call your AI service
        setTimeout(() => {
            setOutputImage(inputImage); // For demo, just copy input
        }, 2000);
    };

    const renderTabContent = () => {
        switch (activeTab) {
            case 'Object Removal':
                return (
                    <div className="text-gray-400 text-sm mb-2">
                        <div>
                            <ObjectRemovalWithOutput />
                        </div>
                    </div>
                );
            case 'Inpainting':
                return (
                    <div className="text-gray-400 text-sm mb-4">
                        <div>
                            <Inpainting />
                        </div>
                    </div>
                );
            case 'Background Replacement':
                return (
                    <div className="text-gray-400 text-sm mb-4">
                        <div >
                            <BackgroundReplacement />
                        </div>
                    </div>
                );
            case 'Color Correction':
                return (
                    <div className="text-gray-400 text-sm mb-4">
                        <div>
                            <ColorCorrection />
                        </div>
                    </div>
                );
            case 'Upscale':
                return (
                    <div className="text-gray-400 text-sm mb-4">
                        <div >
                            <Upscale />
                        </div>
                    </div>
                );
            default:
                return null;
        }
    };

    return (
        <div className="min-h-screen text-white px-4 py-4">
            {/* Responsive Tab Navigation */}
            <div className="relative mb-1">
                <div className="flex space-x-1 overflow-x-auto pb-2 scrollbar-hide">
                    {tabs.map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                           className={`flex-shrink-0 px-4 py-2 text-sm font-medium  transition-colors ${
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

            {/* Tab Content */}
            {renderTabContent()}
        </div>
    );
};

export default Edit;