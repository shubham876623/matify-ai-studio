import React, { useState, useRef } from 'react';
import {
  Upload,
  Download,
  Sparkles,
  Share2,
  RotateCcw,
  Maximize2
} from 'lucide-react';
import EditedGallery from '../EditGallery/EditedGallery';
import api from '../../../api/axiosWithRefresh';
import { toast } from 'react-toastify';

const ColorCorrection = () => {
  // Image & Result State
  const [originalImage, setOriginalImage] = useState(null);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [outputImage, setOutputImage] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [originalDimensions, setOriginalDimensions] = useState({ w: 0, h: 0 });

  // UI State
  const [isHoveringResult, setIsHoveringResult] = useState(false);
  const fileInputRef = useRef(null);

  // Upload Handler
  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setUploadedFile(file);
      const reader = new FileReader();
      reader.onload = (event) => {
        const img = new Image();
        img.onload = () => {
          setOriginalDimensions({ w: img.width, h: img.height });
          setOriginalImage(event.target.result);
          setOutputImage(null);
        };
        img.src = event.target.result;
      };
      reader.readAsDataURL(file);
    }
  };

  // API Call
  const handleColorCorrection = async () => {
    if (!originalImage && !uploadedFile) {
      toast.error("Please upload an image first.");
      return;
    }

    setIsProcessing(true);
    setOutputImage(null);

    try {
      // ✅ Check credits
      const creditRes = await api.get("/api/credits/");
      const credits = creditRes.data.credits_remaining;
      if (credits < 2) {
        toast.error("Not enough credits to apply color correction.");
        setIsProcessing(false);
        return;
      }

      // ✅ Prepare request
      const formData = new FormData();
      if (uploadedFile) {
        formData.append("main_image", uploadedFile);
      } else {
        formData.append("image_url", originalImage);
      }

      // ✅ Call API
      const response = await api.post("/api/color-correction/", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      const result = response.data;

      // ✅ Handle response
      if (result?.image) {
        setOutputImage(`data:image/png;base64,${result.image}`);
        toast.success("Color correction applied successfully!");
        await api.post("/api/dedctcredit/", { amount: 2 });
      } else if (typeof result === "string") {
        setOutputImage(result);
        toast.success("Color correction applied successfully!");
        await api.post("/api/dedctcredit/", { amount: 2 });
      } else {
        toast.error("No output received.");
      }
    } catch (err) {
      console.error("Color Correction failed:", err);
      toast.error("Failed to apply color correction.");
    } finally {
      setIsProcessing(false);
    }
  };

  // Reset All
  const resetAll = () => {
    setOriginalImage(null);
    setUploadedFile(null);
    setOutputImage(null);
    setOriginalDimensions({ w: 0, h: 0 });
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    toast.info("All changes have been reset.");
  };

  // Download
  const downloadResult = () => {
    if (outputImage) {
      const link = document.createElement("a");
      link.href = outputImage;
      link.download = `color_corrected.png`;
      link.click();
    }
  };

  // Share
  const shareResult = () => {
    if (navigator.share && outputImage) {
      navigator
        .share({
          title: "AI Color Corrected Image",
          text: "Check out this image I color corrected with AI!",
          url: outputImage,
        })
        .catch(console.error);
    } else {
      toast.warn("Web Share API not supported in your browser");
    }
  };

  // ---------- UI ----------

  // Initial Upload Screen
  if (!originalImage) {
    return (
      <div className="w-full bg-black text-pink-500 flex flex-col items-center justify-center p-4">
        <div className="text-center p-8 md:p-12 border-2 border-primary rounded-sm backdrop-blur-lg bg-pink-500/5 max-w-md w-full">
          <div className="mb-8">
            <img
              src="_next/sidebar/Sparkles.png"
              alt="sparkles-img"
              className="w-13 h-13 text-pink-500 mx-auto mb-4"
            />
            <h3 className="text-lg md:text-xl font-bold mb-3 text-primary">
              Color Correction
            </h3>
            <p className="text-sm text-pink-300 mb-6">
              Adjust brightness, contrast, and colors to enhance your image.
            </p>
          </div>
          <label
            htmlFor="file-upload"
            className="group bg-primary hover:bg-pink-600 text-white font-bold py-3 md:py-4 px-6 md:px-8 rounded-sm cursor-pointer transition-all duration-300 inline-flex items-center gap-3 shadow-xl hover:scale-105"
          >
            <Upload
              size={20}
              className="group-hover:rotate-12 transition-transform duration-300"
            />
            Choose Image
          </label>
          <input
            id="file-upload"
            type="file"
            className="hidden"
            onChange={handleUpload}
            accept="image/*"
            ref={fileInputRef}
          />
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
      <div className="flex-1 flex flex-col lg:flex-row gap-6 px-6">
        {/* Column 1: Editor */}
        <div className="w-full lg:w-1/2 flex flex-col">
          <div className="w-full flex justify-between items-center my-3">
            <h6 className="text-lg font-bold text-pink-400">Editor</h6>
            <button
              onClick={resetAll}
              className="p-2 rounded-sm bg-black hover:bg-pink-500/10 transition-all duration-200"
              title="Reset"
            >
              <RotateCcw size={16} className="text-pink-400" />
            </button>
          </div>
          <div
            className="w-full flex items-center justify-center bg-black overflow-hidden"
            style={{ height: "350px" }}
          >
            <img
              src={originalImage}
              alt="Original"
              className="max-w-full max-h-full object-contain"
            />
          </div>

          <div className="w-full flex justify-end mt-2 gap-2">
            <button
              onClick={handleColorCorrection}
              disabled={isProcessing}
              className="bg-primary hover:bg-pink-600 text-white font-semibold py-2 px-4 rounded-sm flex items-center gap-2 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed text-sm"
            >
              {isProcessing ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  Processing...
                </>
              ) : (
                <>
                  <Maximize2 size={16} />
                  Color Correction
                </>
              )}
            </button>
          </div>
        </div>

        {/* Column 2: Result */}
        <div className="w-full lg:w-1/2 flex flex-col mt-2">
          <div className="w-full flex justify-between items-center my-3">
            <h6 className="text-lg font-bold text-pink-400">Result</h6>
          </div>

          <div
            className="relative w-full bg-black flex justify-center items-center overflow-hidden"
            onMouseEnter={() => setIsHoveringResult(true)}
            onMouseLeave={() => setIsHoveringResult(false)}
            style={{ height: "350px" }}
          >
            {isProcessing ? (
              <div className="flex flex-col items-center text-pink-400">
                <div className="w-8 h-8 border-2 border-pink-500/30 border-t-pink-500 rounded-full animate-spin mb-3"></div>
                <p className="text-sm">Processing...</p>
              </div>
            ) : outputImage ? (
              <>
                <img
                  src={outputImage}
                  alt="Color corrected result"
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

          {outputImage && (
            <div className="w-full flex justify-end mt-2 gap-2">
              <button className="p-2 bg-black border border-pink-500/30 text-pink-400 hover:bg-pink-500/10 transition-all duration-200">
                save
              </button>
              <button className="p-2 bg-black border border-pink-500/30 text-pink-400 hover:bg-pink-500/10 transition-all duration-200">
                delete
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Saved Images gallery */}
      <div className="mt-10">
        <EditedGallery />
      </div>
    </div>
  );
};

export default ColorCorrection;
