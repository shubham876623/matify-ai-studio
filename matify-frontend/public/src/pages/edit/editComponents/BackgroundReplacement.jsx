import React, { useState, useRef } from "react";
import {
  Upload,
  Sparkles,
  Download,
  Share2,
  RotateCcw,
  Wand2,
} from "lucide-react";
import EditedGallery from '../EditGallery/EditedGallery'


const BackgroundReplacement = () => {
  const [image, setImage] = useState(null);
  const [result, setResult] = useState(null);
  const [prompt, setPrompt] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [isHoveringResult, setIsHoveringResult] = useState(false);

  const fileInputRef = useRef(null);

  const samplePrompts = [
    "Beautiful sunset beach",
    "Modern office space",
    "Cozy living room",
    "Mountain landscape",
    "Futuristic cityscape",
  ];

  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setImage(event.target.result);
        setResult(null);
        setPrompt("");
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGenerate = () => {
    if (!image || !prompt.trim()) return;
    setIsProcessing(true);
    // Placeholder for actual AI processing
    setTimeout(() => {
      setResult(image);
      setIsProcessing(false);
    }, 2000);
  };

  const handleStartOver = () => {
    setImage(null);
    setResult(null);
    setPrompt("");
    setIsProcessing(false);
  };

  const downloadResult = () => {
    if (result) {
      const link = document.createElement("a");
      link.href = result;
      link.download = "background_replaced.png";
      link.click();
    }
  };

  const shareResult = () => {
    if (navigator.share && result) {
      navigator
        .share({
          title: "Check out my AI background replacement",
          text: "I created this using AI background replacement",
          url: result,
        })
        .catch(console.error);
    } else {
      alert("Web Share API not supported in your browser");
    }
  };

  const copyPrompt = (samplePrompt) => {
    setPrompt(samplePrompt);
  };

  // Initial Upload Screen
  if (!image) {
    return (
      <div className="w-full  bg-black text-pink-500 flex flex-col items-center justify-center p-4">
        <div className="text-center p-8 md:p-12 border-2 border-primary rounded-sm backdrop-blur-lg bg-pink-500/5 max-w-md w-full">
          <div className="mb-8">
            <img src="_next/sidebar/Sparkles.png" alt="sparkles-img" className="w-13 h-13  text-pink-500 mx-auto mb-4" />
            <h3 className="text-lg md:text-xl font-bold mb-3 text-primary">
              AI Background Magic
            </h3>
            <p className="text-sm text-pink-300 mb-6">
              Transform your photos with AI-powered background replacement
            </p>
          </div>
          <label htmlFor="file-upload" className="group bg-primary hover:bg-pink-600 text-white font-bold py-3 md:py-4 px-6 md:px-8 rounded-sm cursor-pointer transition-all duration-300 inline-flex items-center gap-3 shadow-xl hover:scale-105">
            <Upload size={20} className="group-hover:rotate-12 transition-transform duration-300" />
            Choose Image
          </label>
          <input id="file-upload" type="file" className="hidden" onChange={handleUpload} accept="image/*" ref={fileInputRef} />
          <div className="mt-6 text-xs text-pink-400">
            <p>Supports JPG, PNG, GIF • Max 10MB</p>
          </div>
        </div>
      </div>
    );
  }

  // Main Editor View
  return (
    <div className="w-full bg-black text-pink-500 flex flex-col">
      {/* Main Content */}
      <div>
        <div className="flex-1 flex flex-col lg:flex-row gap-6 px-6">
          {/* Column 1: Editor Panel */}
          <div className="w-full lg:w-1/2 flex flex-col">
            <div className="w-full flex justify-between items-center my-3">
              <h6 className="text-lg font-bold text-pink-400">Original & Controls</h6>
              <button
                onClick={handleStartOver}
                className="p-2 rounded-sm bg-black hover:bg-pink-500/10 transition-all duration-200"
                title="Start Over"
              >
                <RotateCcw size={16} className="text-pink-400" />
              </button>
            </div>
            <div className="w-full bg-black flex justify-center items-center overflow-hidden" style={{ height: '350px' }}>
              <img
                src={image}
                alt="Original"
                className="w-full h-full object-contain"
              />
            </div>

          </div>
          {/* Column 2: Output Panel */}
          <div className="w-full lg:w-1/2 flex flex-col mt-2">
            <div className="w-full flex justify-between items-center my-3">
              <h6 className="text-lg font-bold text-pink-400">Result</h6>
            </div>
            <div
              className="relative w-full bg-black flex justify-center items-center overflow-hidden"
              onMouseEnter={() => setIsHoveringResult(true)}
              onMouseLeave={() => setIsHoveringResult(false)}
              style={{ height: '350px' }}
            >
              {result ? (
                <>
                  <img
                    src={result}
                    alt="Processed result"
                    className="w-full h-full object-contain"
                  />
                  {isHoveringResult && (
                    <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2 bg-black/90 p-2 rounded-sm border border-pink-500/30">
                      <button
                        onClick={downloadResult}
                        className="p-2 rounded-sm bg-black border border-pink-500/30 hover:bg-pink-500/10 transition-all duration-200"
                        title="Download"
                      >
                        <Download size={16} className="text-pink-400" />
                      </button>
                      <button
                        onClick={shareResult}
                        className="p-2 rounded-sm bg-black border border-pink-500/30 hover:bg-pink-500/10 transition-all duration-200"
                        title="Share"
                      >
                        <Share2 size={16} className="text-pink-400" />
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <div className="text-center text-pink-400/50">
                  <Sparkles size={48} className="mx-auto mb-4" />
                  <p>Result will appear here</p>
                </div>
              )}
            </div>
          </div>
        </div>
        <div className="mt-5 space-y-5 px-6">
          <div>
            <label className="block text-sm font-semibold text-pink-400 mb-2 flex items-center gap-2">
              <Wand2 className="w-4 h-4" />
              Describe your ideal background:
            </label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g., 'A serene mountain landscape at sunset...'"
              className="w-full p-3  bg-black/50 border border-white/30 text-pink-200 placeholder-pink-400/50 focus:border-pink-400 focus:ring-2 focus:ring-pink-400/20 transition-all resize-none"
              rows={2}
            />
          </div>
          <div>
            <p className="text-xs text-pink-400/70 font-medium mb-2">Suggestions:</p>
            <div className="flex flex-wrap gap-2">
              {samplePrompts.map((samplePrompt, i) => (
                <button
                  key={i}
                  onClick={() => copyPrompt(samplePrompt)}
                  className="px-3 py-1 text-xs bg-black border border-white/30 hover:bg-white/10 rounded-full text-pink-300 transition-all"
                >
                  {samplePrompt}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Footer / Action Button */}
      <footer className="w-full p-4 mt-4">
        <div className="max-w-6xl mx-auto flex items-center justify-center">
          <button
            onClick={handleGenerate}
            disabled={isProcessing || !prompt.trim()}
            className="bg-primary hover:bg-pink-600 text-white font-semibold py-2 px-4 rounded-sm flex items-center gap-2 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed text-sm"
          >
            {isProcessing ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                Generating...
              </>
            ) : (
              <>
                <Sparkles size={16} />
                Generate Background
              </>
            )}
          </button>
        </div>
      </footer>
      {/* Saved Images gallery */}
      <div className="mt-10">
        <EditedGallery />
      </div>
    </div>
  );
};

export default BackgroundReplacement;