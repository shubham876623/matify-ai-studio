import React, { useState, useRef, useEffect } from "react";

import { useLocation } from "react-router-dom";
import {
  Plus,
  Heart,
  Share2,
  Download,
  X,
  ChevronDown,
  Check,
  Edit,
  Sparkles,
  Lock,
  Globe,
  FileAudio,
  Crop,
  FileImage,
  Film,
  Star,
  Bookmark,
  Camera,
} from "lucide-react";

// --- (Import all your components as before) ---
import VFXTab from "./generatedTabs/VFXTab";
// import ProShotsTab from './generatedTabs/proshotsTab';

import ShotTab from "./generatedTabs/ShotTab";
import ReelTab from "./generatedTabs/ReelTab";
import AvatarsTab from "./generatedTabs/AvatarsTab";
import TemplateTab from "./templates/TemplateTab";
import TriggerTab from "./templates/TriggerTab";
import MyTabs from "./templates/MyTabs";
import QuickShotTemplate from "./templates/QuickShotTemplate";
import ProShotsTemplates from "./templates/ProShotsTemplates";
import ReelsTemplates from "./templates/ReelsTemplates";
import VFXEffectsTemplate from "./templates/VFXEffectsTemplate";
import OutFitTemplate from "./templates/OutFitTemplate";
import ProShotsTab from './generatedTabs/proshotsTab';







import api from "../../api/axiosWithRefresh"; // axios instance
import { toast } from "react-toastify";

// --- Character data is now defined in the main component ---
const initialCharacterData = [
  {
    id: 1,
    image:
      "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=600",
    name: "Monica",
    createdDate: "15/6/25",
    status: "Ready",
  },
  {
    id: 2,
    image:
      "https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=600",
    name: "John",
    createdDate: "15/6/25",
    status: "Training",
  },
  {
    id: 3,
    image:
      "https://images.pexels.com/photos/1065084/pexels-photo-1065084.jpeg?auto=compress&cs=tinysrgb&w=600",
    name: "Elara",
    createdDate: "14/6/25",
    status: "Ready",
  },
  {
    id: 4,
    image:
      "https://images.pexels.com/photos/837358/pexels-photo-837358.jpeg?auto=compress&cs=tinysrgb&w=600",
    name: "Kenji",
    createdDate: "12/6/25",
    status: "Ready",
  },
];

// --- (Modal component definitions) ---
const QuickShotModal = ({ isOpen, onClose, onTemplateSelect }) => {
  if (!isOpen) return null;
  return (
    <div
      className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex justify-center items-center p-4"
      onClick={onClose}
    >
      <div
        className="relative bg-transparent max-h-[95vh] flex flex-col w-full max-w-7xl"
        onClick={(e) => e.stopPropagation()}
      >
        <QuickShotTemplate
          onTemplateSelect={onTemplateSelect}
          onClose={onClose}
        />
      </div>
    </div>
  );
};
const ProShotsTemplatesModal = ({ isOpen, onClose, onTemplateSelect }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 backdrop-blur-sm z-50 flex justify-center items-center p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative bg-[#1F1F1F] shadow-xl max-h-[95vh] overflow-hidden flex flex-col w-full max-w-6xl rounded-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex-1 overflow-y-auto">
          <ProShotsTemplates
            onTemplateSelect={(prompt) => {
              onTemplateSelect(prompt); // ⬅️ update parent prompt state
              onClose();                 // ⬅️ close modal after selection
            }}
            onClose={onClose} // ⬅️ fallback for internal usage
          />
        </div>
      </div>
    </div>
  );
};

// export default ProShotsTemplatesModal;
const ReelsTemplatesModal = ({ isOpen, onClose, onTemplateSelect }) => {
  if (!isOpen) return null;
  return (
    <div
      className="fixed inset-0 backdrop-blur-sm z-50 flex justify-center items-center p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative  shadow-xl max-h-[95vh] overflow-hidden flex flex-col w-full max-w-6xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex-1 overflow-y-auto">
          <ReelsTemplates
            onTemplateSelect={onTemplateSelect}
            onClose={onClose}
          />
        </div>
      </div>
    </div>
  );
};
const VFXEffectsModal = ({ isOpen, onClose, onTemplateSelect }) => {
  if (!isOpen) return null;
  return (
    <div
      className="fixed inset-0 backdrop-blur-sm z-50 flex justify-center items-center p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative  shadow-xl max-h-[95vh] overflow-hidden flex flex-col w-full max-w-6xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex-1 overflow-y-auto">
          <VFXEffectsTemplate
            onTemplateSelect={onTemplateSelect}
            onClose={onClose}
          />
        </div>
      </div>
    </div>
  );
};
const OutFitTemplateModal = ({ isOpen, onClose, onTemplateSelect }) => {
  if (!isOpen) return null;
  return (
    <div
      className="fixed inset-0 backdrop-blur-sm z-50 flex justify-center items-center p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative  shadow-xl max-h-[95vh] overflow-hidden flex flex-col w-full max-w-6xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex-1 overflow-y-auto">
          <OutFitTemplate
            onTemplateSelect={onTemplateSelect}
            onClose={onClose}
          />
        </div>
      </div>
    </div>
  );
};
const TriggerModal = ({ isOpen, onClose }) => {
  const [activeModalTab, setActiveModalTab] = useState("Trigger");
  if (!isOpen) return null;
  return (
    <div
      className="fixed inset-0 backdrop-blur-sm z-50 flex justify-center items-center p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative rounded-sm shadow-xl max-h-[95vh] overflow-hidden flex flex-col w-full max-w-5xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-3 right-3 sm:top-4 sm:right-6 z-40 text-gray-500 hover:text-black transition-colors p-1 bg-primary rounded-sm"
          aria-label="Close modal"
        >
          <X size={24} />
        </button>
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          {activeModalTab === "Trigger" && <TriggerTab />}
          {activeModalTab === "Templates" && (
            <TemplateTab title="Choose a Template" />
          )}
        </div>
      </div>
    </div>
  );
};
const MyTabsModal = ({
  isOpen,
  onClose,
  characters,
  selectedCharacterId,
  onCharacterSelect,
}) => {
  if (!isOpen) return null;
  return (
    <div
      className="fixed inset-0 backdrop-blur-sm z-50 flex justify-center items-center p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative  shadow-xl max-h-[95vh] overflow-hidden flex flex-col w-full max-w-6xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-3 right-3 sm:top-4 sm:right-6 z-40 text-gray-500 hover:text-black transition-colors p-1 bg-primary"
          aria-label="Close modal"
        >
          <X size={24} />
        </button>
        <div className="flex-1 overflow-y-auto">
          <MyTabs
            characters={characters}
            selectedCharacterId={selectedCharacterId}
            onCharacterSelect={onCharacterSelect}
          />
        </div>
      </div>
    </div>
  );
};

const AIGenerator = () => {
  // --- (All states are the same as before, with fixes) ---
  const [prompt, setPrompt] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [activeTab, setActiveTab] = useState("Shots");
  const [isTabLoading, setIsTabLoading] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [creationType, setCreationType] = useState("Quick Shots");
  const dropdownRef = useRef(null);
  const promptTextareaRef = useRef(null);
  const [isAspectDropdownOpen, setIsAspectDropdownOpen] = useState(false);
  const [isQualityDropdownOpen, setIsQualityDropdownOpen] = useState(false);
  const [isPrivacyDropdownOpen, setIsPrivacyDropdownOpen] = useState(false);
  const [isFormatDropdownOpen, setIsFormatDropdownOpen] = useState(false);
  const [isModelDropdownOpen, setIsModelDropdownOpen] = useState(false);
  const [selectedAspect, setSelectedAspect] = useState("1:1");
  const [selectedQuality, setSelectedQuality] = useState("Basic");
  const [selectedPrivacy, setSelectedPrivacy] = useState("Public");
  const [selectedFormat, setSelectedFormat] = useState("png");

  // File/image for Quick Shots / Reels / Avatars
  const [imagePreview, setImagePreview] = useState(null);
  const [imageFile, setImageFile] = useState(null);

  const [addMusic, setAddMusic] = useState(false);
  const [enhancePrompt, setEnhancePrompt] = useState(false);
  const aspectDropdownRef = useRef(null);
  const qualityDropdownRef = useRef(null);
  const privacyDropdownRef = useRef(null);
  const formatDropdownRef = useRef(null);
  const modelDropdownRef = useRef(null);
  const fileInputRef = useRef(null);
  const location = useLocation();
  const { trigger_word, version_id, image_url, training_id } = location.state || {};
  // console.log(trigger_word)
  const [uploadedImage1, setUploadedImage1] = useState(null);
  const [uploadedImage2, setUploadedImage2] = useState(null);
  const fileInputRef1 = useRef(null);
  const fileInputRef2 = useRef(null);

  const [uploadedAudio, setUploadedAudio] = useState(null);
  const audioFileInputRef = useRef(null);

  const [isQuickShotModalOpen, setQuickShotModalOpen] = useState(false);
  const [isProShotsModalOpen, setProShotsModalOpen] = useState(false);
  const [isReelsModalOpen, setReelsModalOpen] = useState(false);
  const [isVFXModalOpen, setVFXModalOpen] = useState(false);
  const [isOutFitModalOpen, setOutFitModalOpen] = useState(false);
  const [isTriggerModalOpen, setTriggerModalOpen] = useState(false);
  const [isMyTabsModalOpen, setMyTabsModalOpen] = useState(false);
  const [infoTooltip, setInfoTooltip] = useState({ visible: false, text: "" });
  const [isResolutionDropdownOpen, setIsResolutionDropdownOpen] =
    useState(false);
  const [selectedResolution, setSelectedResolution] = useState("720p");
  const resolutionDropdownRef = useRef(null);
  const [isDurationDropdownOpen, setIsDurationDropdownOpen] = useState(false);
  const [selectedDuration, setSelectedDuration] = useState("5s");
  const durationDropdownRef = useRef(null);

  // Generated result (optional, in case you want to show it)
  const [generatedImage, setGeneratedImage] = useState(null);
  const [generatedVideo, setGeneratedVideo] = useState(null);
  const [generatedPrompt, setGeneratedPrompt] = useState("");

  // --- MODIFICATION: State for characters is now managed here ---
  const [characters, setCharacters] = useState(initialCharacterData);
  const [selectedCharacterId, setSelectedCharacterId] = useState(null); // No character selected by default

  const tabs = ["Shots","Pro Shots", "Reels", "VFX", "Avatars", "Edits"];
  const dropdownOptions = [
    "Quick Shots",
    "Pro Shots",
    "Reels",
    "Avatars",
    "VFX",
    "OutFit Swap",
    "Recraft",
  ];
  const formatBasedTypes = [
    "OutFit Swap",
    "Recraft",
    "BG Replace",
    "Pro Shots",
    "BG FRemove",
    "Color Correct",
    "upscale",
  ];
  const aspectRatios = [
    { value: "9:16", label: "9:16" },
    { value: "3:4", label: "3:4" },
    { value: "2:3", label: "2:3" },
    { value: "1:1", label: "1:1" },
    { value: "4:3", label: "4:3" },
    { value: "16:9", label: "16:9" },
    { value: "3:2", label: "3:2" },
  ];
  const qualityOptions = [
    {
      value: "Basic",
      label: "Basic",
      description: "Fastest generation, standard quality",
    },
    {
      value: "High",
      label: "High",
      description: "Best visual fidelity, slower generation",
    },
  ];
  const resolutionOptions = [
    {
      value: "520p",
      label: "520p",
      description: "Low definition for faster exports",
    },
    { value: "720p", label: "720p", description: "Standard HD, good balance" },
    {
      value: "1080p",
      label: "1080p",
      description: "Full HD for highest quality",
    },
  ];
  const privacyOptions = [
    {
      value: "Public",
      label: "Public",
      icon: Globe,
      description: "Visible to everyone",
    },
    {
      value: "Private",
      label: "Private",
      icon: Lock,
      description: "Only visible to you",
    },
  ];
  const formatOptions = [
    {
      value: "PNG",
      label: "PNG",
      description: "Best for images with transparency",
    },
    {
      value: "JPG",
      label: "JPG",
      description: "Smaller file size, good for photos",
    },
  ];
  const durationOptions = [
    { value: "5s", label: "5 sec" },
    { value: "10s", label: "10 sec" },
  ];

  const creditCostMap = {
    "Quick Shots": 15,
    "Pro Shots": 10,
    Reels: 60,
    VFX: 30,
    Avatars: 25,
    "OutFit Swap": 15,
    Recraft: 10,
  };

  // --- (useEffect hooks) ---
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target))
        setIsDropdownOpen(false);
      if (
        aspectDropdownRef.current &&
        !aspectDropdownRef.current.contains(event.target)
      )
        setIsAspectDropdownOpen(false);
      if (
        qualityDropdownRef.current &&
        !qualityDropdownRef.current.contains(event.target)
      )
        setIsQualityDropdownOpen(false);
      if (
        privacyDropdownRef.current &&
        !privacyDropdownRef.current.contains(event.target)
      )
        setIsPrivacyDropdownOpen(false);
      if (
        formatDropdownRef.current &&
        !formatDropdownRef.current.contains(event.target)
      )
        setIsFormatDropdownOpen(false);
      if (
        modelDropdownRef.current &&
        !modelDropdownRef.current.contains(event.target)
      )
        setIsModelDropdownOpen(false);
      if (
        resolutionDropdownRef.current &&
        !resolutionDropdownRef.current.contains(event.target)
      )
        setIsResolutionDropdownOpen(false);
      if (
        durationDropdownRef.current &&
        !durationDropdownRef.current.contains(event.target)
      )
        setIsDurationDropdownOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const textarea = promptTextareaRef.current;
    if (textarea) {
      textarea.style.height = "auto";
      textarea.style.height = `${textarea.scrollHeight}px`;
    }
  }, [prompt]);

  // PASTE handler: support pasting image blobs for Quick Shots
  useEffect(() => {
    const textarea = promptTextareaRef.current;
    if (!textarea) return;

    const handlePaste = async (event) => {
      const items = (event.clipboardData || window.clipboardData).items;
      let pastedImageFile = null;

      for (let i = 0; i < items.length; i++) {
        if (items[i].type.indexOf("image") !== -1) {
          pastedImageFile = items[i].getAsFile();
          break;
        }
      }

      if (pastedImageFile) {
        event.preventDefault();
        const previewUrl = URL.createObjectURL(pastedImageFile);

        if (creationType === "OutFit Swap") {
          if (!uploadedImage1) {
            console.log(uploadedImage1)
            setUploadedImage1(previewUrl);
          } else if (!uploadedImage2) {
            setUploadedImage2(previewUrl);
            if (prompt.trim()) setPrompt("");
          }
          return;
        }

        if (creationType === "Quick Shots" || creationType === "Avatars") {
          setImagePreview(previewUrl);
          setImageFile(pastedImageFile);
          return;
        }
      }
    };

    textarea.addEventListener("paste", handlePaste);
    return () => {
      textarea.removeEventListener("paste", handlePaste);
    };
  }, [creationType, uploadedImage1, uploadedImage2, prompt]);

  // --- Reusable image removal functions ---
  const removeImage = () => {
    if (imagePreview?.startsWith("blob:")) URL.revokeObjectURL(imagePreview);
    setImagePreview(null);
    setImageFile(null);
    if (fileInputRef.current) fileInputRef.current.value = null;
  };
  const removeImage1 = () => {
    setUploadedImage1(null);
    if (fileInputRef1.current) fileInputRef1.current.value = null;
  };
  const removeImage2 = () => {
    setUploadedImage2(null);
    if (fileInputRef2.current) fileInputRef2.current.value = null;
  };

  const handleTabChange = (tab) => {
    setIsTabLoading(true);
    setActiveTab(tab);
    setTimeout(() => {
      setIsTabLoading(false);
    }, 500);
  };

  // helper: wait
  // ---- helpers ---------------------------------------------------------
const delay = (ms) => new Promise((res) => setTimeout(res, ms));

/**
 * Polls backend status endpoints.
 * - type: "Quick Shots" | "Reels"
 * - id: prediction_id
 * Returns server JSON: { status, output, ... }
 */
const checkStatus = async (type, id) => {
  let endpoint;
  if (type === "Quick Shots") {
    endpoint = `/api/quickshot/status/${id}/`;
  } else if (type === "Reels") {
    endpoint = `/api/reel-status/${id}/`;
  } else {
    throw new Error("Unsupported type for status check");
  }
  const r = await api.get(endpoint);
  return r?.data ?? {};
};

// Normalize any replicate-style output -> single URL string
const normalizeOutputUrl = (out) => {
  if (!out) return null;
  if (Array.isArray(out)) return out[0] || null;
  if (typeof out === "object" && out !== null) {
    // sometimes backends wrap the url
    return out.video_url || out.image_url || out.url || null;
  }
  if (typeof out === "string") return out;
  return null;
};
// ---------------------------oldercodefff------------------------------------------

const handleGenerate = async () => {
  if (isGenerating) {
    console.warn("Generation already in progress. Ignoring extra call.");
    return;
  }

  setIsGenerating(true);

  const requiredCredits = creditCostMap[creationType] || 10;

  try {
    // 1. Credit Check
    const creditRes = await api.get("/api/credits/");
    const credits = creditRes?.data?.credits_remaining ?? 0;

    if (credits < requiredCredits) {
      toast.error(`❌ Not enough credits. You need ${requiredCredits}.`);
      setIsGenerating(false);
      return;
    }

    // 2. Input Validation
    if (creationType === "Quick Shots" || creationType === "Reels") {
      if (!prompt && !imageFile) {
        toast.error("Please enter a prompt or upload an image.");
        setIsGenerating(false);
        return;
      }
    } else if (creationType === "Avatars") {
      if (!imageFile || !uploadedAudio) {
        toast.error("Please upload both image and audio for Avatars.");
        setIsGenerating(false);
        return;
      }
    } else if (creationType === "Pro Shots") {
      if (!prompt || !version_id) {
        toast.error("Missing prompt or model information for Pro Shots.");
        setIsGenerating(false);
        return;
      }
    } else if (creationType === "OutFit Swap") {
      if (!uploadedImage1 || !uploadedImage2) {
        toast.error("Please upload both person and outfit image.");
        setIsGenerating(false);
        return;
      }
    }

    let outputUrl = null;

    // 3. Handle Pro Shots
    if (creationType === "Pro Shots") {
      const response = await api.post('/api/predict/', {
        version: version_id,
        input: {
          prompt: `${trigger_word} ${prompt}`,
          aspect_ratio: selectedAspect,
          format: selectedFormat
        }
      });

      outputUrl =
        normalizeOutputUrl(response.data.output) ||
        normalizeOutputUrl(response.data.image_url);

      if (!outputUrl) {
        toast.error("Failed to generate Pro Shot.");
        setIsGenerating(false);
        return;
      }

      await api.post("/api/dedctcredit/", { amount: requiredCredits });
      toast.success("✅ Pro Shot generated & saved!");
      setGeneratedPrompt(prompt);
      setGeneratedImage(outputUrl);
      setIsGenerating(false);
      return;
    }

    // 4. Prepare FormData
   const formData = new FormData();

// ✅ Quick Shots & Reels
if (creationType === "Quick Shots" || creationType === "Reels") {
  formData.append("prompt", prompt || "");
  if (imageFile) formData.append("image", imageFile);
}

// ✅ Avatars (⚡ abhi sirf image, audio baad me)
else if (creationType === "Avatars") {
  if (imageFile) {
    formData.append("image", imageFile);   // only image for now
  }
  formData.append("audio", uploadedAudio); // baad me enable karna
}

// ✅ OutFit Swap
else if (creationType === "OutFit Swap") {
  if (imageFile) {
    formData.append("person_image", imageFile); // if uploaded
  } else if (uploadedImage1?.startsWith("http")) {
    formData.append("person_url", uploadedImage1); // fallback to pasted
  }

  if (uploadedImage2) {
    if (typeof uploadedImage2 === "string" && uploadedImage2.startsWith("http")) {
      formData.append("outfit_url", uploadedImage2);
    } else {
      formData.append("outfit_image", uploadedImage2);
    }
  }
}


    // 5. Select API Endpoint
    let apiEndpoint = {
      "Quick Shots": "/api/quickshot/",
      "Reels": "/api/quickreel/",
      "Avatars": "/api/avatar/",
      "OutFit Swap": "/api/outfit-swap/",
    }[creationType];

    const response = await api.post(apiEndpoint, formData);
    const data = response?.data ?? {};

    // 6. Polling (if needed)
    if (["Quick Shots", "Reels"].includes(creationType)) {
      const predictionId = data.prediction_id;
      const pollType = creationType;

      if (!predictionId) {
        toast.error("Prediction ID missing.");
        setIsGenerating(false);
        return;
      }

      toast.info(`Generating ${creationType.toLowerCase()}...`);

      for (let i = 0; i < 30; i++) {
        console.log(`[Poll #${i + 1}] ${pollType} ID: ${predictionId}`);
        const statusData = await checkStatus(pollType, predictionId);
        if (statusData.status === "succeeded") {
          outputUrl =
            normalizeOutputUrl(statusData.output) ||
            normalizeOutputUrl(statusData.image_url) ||
            normalizeOutputUrl(statusData.video_url);
          break;
        } else if (statusData.status === "failed") {
          toast.error(`${pollType} generation failed.`);
          setIsGenerating(false);
          return;
        }
        await delay(3000);
      }

      if (!outputUrl) {
        toast.error("Timeout. Please try again.");
        setIsGenerating(false);
        return;
      }
    } else {
      outputUrl =
        normalizeOutputUrl(data.output) ||
        normalizeOutputUrl(data.image_url) ||
        normalizeOutputUrl(data.video_url) ||
        normalizeOutputUrl(data.avatar_url);
    }

    if (!outputUrl) {
      toast.error("No output received.");
      setIsGenerating(false);
      return;
    }

    // 7. Save output & deduct credits
    await api.post("/api/generated-images/", {
      image_url: outputUrl,
      prompt: prompt || "",
      type: creationType,
    });
    await api.post("/api/dedctcredit/", { amount: requiredCredits });

    // 8. Update UI
    if (creationType === "Quick Shots") setGeneratedImage(outputUrl);
    else setGeneratedVideo(outputUrl);

    setGeneratedPrompt(prompt || "");
    toast.success(`${creationType} generated & credits deducted!`);
  } catch (err) {
    console.error("Generation Error:", err);
    toast.error(err?.response?.data?.detail || err.message || "Something went wrong.");
  } finally {
    setIsGenerating(false);
  }
};



  const handlePromptChange = (event) => {
    const text = event.target.value;
    setPrompt(text);

    const imageUrlRegex = /(https?:\/\/[^\s]+?\.(?:jpg|jpeg|png|gif|bmp|webp))/i;
    const match = text.match(imageUrlRegex);

    // If user pastes an http(s) image URL for Quick Shots/Avatars, fetch to File
    if (match && (creationType === "Quick Shots" || creationType === "Avatars")) {
      const remoteUrl = match[0];

      // show preview immediately
      setImagePreview(remoteUrl);

      // Convert remote image URL -> real File
      (async () => {
        try {
          const res = await fetch(remoteUrl, { mode: "cors" });
          const blob = await res.blob();
          const ext = blob.type.split("/")[1] || "png";
          const file = new File([blob], `input.${ext}`, { type: blob.type });
          setImageFile(file);
        } catch (e) {
          console.error("Failed to fetch remote image:", e);
          toast.error("Could not fetch the image URL. Try uploading instead.");
        }
      })();

      // Optional: clear prompt
      setTimeout(() => setPrompt(""), 100);
      return;
    }

    // Original behavior for Outfit Swap: detect URL and fill slots
    if (match && creationType === "OutFit Swap") {
      const imageUrl = match[0];
      setTimeout(() => {
        if (!uploadedImage1) {
          setUploadedImage1(imageUrl);
        } else if (!uploadedImage2) {
          setUploadedImage2(imageUrl);
          if (prompt.trim()) {
            setPrompt("");
          }
        }
        setPrompt("");
      }, 100);
    }
  };

  const handleTemplateSelect = (selectedPrompt) => {
    if (selectedPrompt) {
      setPrompt(selectedPrompt);
      if (creationType === "OutFit Swap" && uploadedImage2) {
        removeImage2();
      }
    }
    setQuickShotModalOpen(false);
    setProShotsModalOpen(false);
    setReelsModalOpen(false);
    setVFXModalOpen(false);
    setOutFitModalOpen(false);
  };

  // --- MODIFICATION: New handler for character selection ---
  const handleCharacterSelect = (id) => {
    setSelectedCharacterId(id);
    setMyTabsModalOpen(false); // Close modal on selection
  };

  // --- MODIFICATION: Find the selected character object ---
  const selectedCharacter = characters.find((c) => c.id === selectedCharacterId);

  const handleDropdownSelect = (option) => {
    setCreationType(option);
    setIsDropdownOpen(false);
    setPrompt("");

    // Reset Quick Shots/Avatars image states when switching
    removeImage();

    // Reset Outfit swap images as well
    removeImage1();
    removeImage2();
  };

  const handleOpenTemplatesModal = () => {
    switch (creationType) {
      case "Quick Shots":
        setQuickShotModalOpen(true);
        break;
      case "Pro Shots":
        setProShotsModalOpen(true);
        break;
      case "Reels":
        setReelsModalOpen(true);
        break;
      case "VFX":
        setVFXModalOpen(true);
        break;
      case "OutFit Swap":
        setOutFitModalOpen(true);
        break;
      default:
        break;
    }
  };

  // Quick Shots / Avatars file selection
  const handleUploadClick = () => fileInputRef.current?.click();
  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setImagePreview(URL.createObjectURL(file)); // for UI
    setImageFile(file); // real file
  };

  // Outfit Swap file selections
  const handleUploadClick1 = () => fileInputRef1.current?.click();
  const handleUploadClick2 = () => fileInputRef2.current?.click();
  const handleFileChange1 = (event) => {
    const file = event.target.files[0];
    if (file) {
      setUploadedImage1(URL.createObjectURL(file));
    }
  };
  const handleFileChange2 = (event) => {
    const file = event.target.files[0];
    if (file) {
      setUploadedImage2(URL.createObjectURL(file));
      if (prompt.trim()) {
        setPrompt("");
      }
    }
  };

  const handleAudioUploadClick = () => audioFileInputRef.current?.click();
  const handleAudioFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setUploadedAudio(file);
      toast.info(`Audio file selected: ${file.name}`);
    }
  };
  const removeAudio = () => {
    setUploadedAudio(null);
    if (audioFileInputRef.current) audioFileInputRef.current.value = null;
  };

//  import ProShot from "./components/ProShot"; // path adjust karo

const renderTabContent = () => {
  switch (activeTab) {
    case "Shots":
      return <ShotTab title="" />;

    case "Reels":
      return <ReelTab title="" imageCount={4} />;

    case "VFX":
      return <VFXTab title="" imageCount={6} />;

    case "Avatars":
      return <AvatarsTab title="" imageCount={12} />;

    case "Pro Shots":
  return (
    <div className="space-y-8">
      <ProShotsTab  imageCount={12} />
      
    </div>
  );;

    case "Edits":
      return <h3>Update Soon...</h3>;

    default:
      return null;
  }
};


  // --- (All Dropdown and Toggle components) ---
  const AspectRatioDropdown = () => (
    <div className="relative" ref={aspectDropdownRef}>
      <button
        onClick={() => setIsAspectDropdownOpen(!isAspectDropdownOpen)}
        className="flex items-center space-x-2  py-1.5 text-xs font-medium text-gray-300 hover:text-white transition-colors text-[12px]"
      >
        <Crop size={12} />
        <span>{selectedAspect}</span>
      </button>
      {isAspectDropdownOpen && (
        <div className="absolute bottom-full mb-1 left-0 w-24 bg-gray-800 shadow-lg z-20">
          <div className="p-3">
            <div className="py-2 text-xs text-gray-400">Aspect ratio</div>
            {aspectRatios.map((ratio) => (
              <button
                key={ratio.value}
                onClick={() => {
                  setSelectedAspect(ratio.value);
                  setIsAspectDropdownOpen(false);
                }}
                className="flex items-center justify-between w-full py-2 text-xs text-white hover:bg-gray-700"
              >
                <span>{ratio.label}</span>
                {selectedAspect === ratio.value && (
                  <Check className="w-4 h-4 text-pink-500" />
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
  const PrivacyDropdown = () => (
    <div className="relative" ref={privacyDropdownRef}>
      <button
        onClick={() => setIsPrivacyDropdownOpen(!isPrivacyDropdownOpen)}
        className="flex items-center space-x-2  py-1.5 text-xs font-medium text-gray-300 hover:text-white transition-colors text-[12px]"
      >
        {selectedPrivacy === "Public" ? <Globe size={12} /> : <Lock size={12} />}
        <span>{selectedPrivacy}</span>
      </button>
      {isPrivacyDropdownOpen && (
        <div className="absolute bottom-full mb-1 left-0 w-48 bg-gray-800 shadow-lg z-20">
          <div className="py-1">
            <div className="px-3 py-2 text-xs text-gray-400 border-b border-gray-700">
              Privacy setting
            </div>
            {privacyOptions.map((privacy) => {
              const IconComponent = privacy.icon;
              return (
                <button
                  key={privacy.value}
                  onClick={() => {
                    setSelectedPrivacy(privacy.value);
                    setIsPrivacyDropdownOpen(false);
                  }}
                  className="flex items-start justify-between w-full px-3 py-3 text-left hover:bg-gray-700"
                >
                  <div className="flex items-start space-x-2">
                    <IconComponent className="w-4 h-4 text-gray-400 mt-0.5" />
                    <div className="flex-1">
                      <div className="text-xs text-white">{privacy.label}</div>
                      <div className="text-xs text-gray-400">
                        {privacy.description}
                      </div>
                    </div>
                  </div>
                  {selectedPrivacy === privacy.value && (
                    <Check className="w-4 h-4 text-pink-500 ml-2 mt-0.5" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
  const FormatDropdown = () => (
    <div className="relative" ref={formatDropdownRef}>
      <button
        onClick={() => setIsFormatDropdownOpen(!isFormatDropdownOpen)}
        className="flex items-center space-x-2  py-1.5 text-xs font-medium text-gray-300 hover:text-white transition-colors text-[12px]"
      >
        <FileImage size={12} />
        <span>{selectedFormat}</span>
      </button>
      {isFormatDropdownOpen && (
        <div className="absolute bottom-full mb-1 left-0 w-56 bg-gray-800 border border-gray-700 shadow-lg z-20">
          <div className="py-1">
            <div className="px-3 py-2 text-xs text-gray-400 border-b border-gray-700">
              File format
            </div>
            {formatOptions.map((format) => (
              <button
                key={format.value}
                onClick={() => {
                  setSelectedFormat(format.value);
                  setIsFormatDropdownOpen(false);
                }}
                className="flex items-start justify-between w-full px-3 py-3 text-left hover:bg-gray-700"
              >
                <div className="flex-1">
                  <div className="text-xs text-white">{format.label}</div>
                  <div className="text-xs text-gray-400">
                    {format.description}
                  </div>
                </div>
                {selectedFormat === format.value && (
                  <Check className="w-4 h-4 text-pink-500 ml-2 mt-0.5" />
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
  const QualityDropdown = ({ options }) => (
    <div className="relative" ref={qualityDropdownRef}>
      <button
        onClick={() => setIsQualityDropdownOpen(!isQualityDropdownOpen)}
        className="flex items-center space-x-2  py-1.5 text-xs font-medium text-gray-300 hover:text-white transition-colors text-[12px]"
      >
        <Star size={12} />
        <span>{selectedQuality}</span>
      </button>
      {isQualityDropdownOpen && (
        <div className="absolute bottom-full mb-1 left-0 w-64 bg-gray-800 border border-gray-700 shadow-lg z-20">
          <div className="py-1">
            <div className="px-3 py-2 text-xs text-gray-400 border-b border-gray-700">
              Select quality
            </div>
            {options.map((quality) => (
              <button
                key={quality.value}
                onClick={() => {
                  setSelectedQuality(quality.value);
                  setIsQualityDropdownOpen(false);
                }}
                className="flex items-start justify-between w-full px-3 py-3 text-left hover:bg-gray-700"
              >
                <div className="flex-1">
                  <div className="text-xs text-white">{quality.label}</div>
                  <div className="text-xs text-gray-400">
                    {quality.description}
                  </div>
                </div>
                {selectedQuality === quality.value && (
                  <Check className="w-4 h-4 text-pink-500 ml-2 mt-0.5" />
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
  const ResolutionDropdown = () => (
    <div className="relative" ref={resolutionDropdownRef}>
      <button
        onClick={() =>
          setIsResolutionDropdownOpen(!isResolutionDropdownOpen)
        }
        className="flex items-center space-x-2  py-1.5 text-xs font-medium text-gray-300 hover:text-white transition-colors text-[12px]"
      >
        <Star size={12} />
        <span>{selectedResolution}</span>
      </button>
      {isResolutionDropdownOpen && (
        <div className="absolute bottom-full mb-1 left-0 w-64 bg-gray-800 border border-gray-700 shadow-lg z-20">
          <div className="py-1">
            <div className="px-3 py-2 text-xs text-gray-400 border-b border-gray-700">
              Select Quality
            </div>
            {resolutionOptions.map((res) => (
              <button
                key={res.value}
                onClick={() => {
                  setSelectedResolution(res.value);
                  setIsResolutionDropdownOpen(false);
                }}
                className="flex items-start justify-between w-full px-3 py-3 text-left hover:bg-gray-700"
              >
                <div className="flex-1">
                  <div className="text-xs text-white">{res.label}</div>
                  <div className="text-xs text-gray-400">{res.description}</div>
                </div>
                {selectedResolution === res.value && (
                  <Check className="w-4 h-4 text-pink-500 ml-2 mt-0.5" />
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
  const DurationDropdown = () => (
    <div className="relative" ref={durationDropdownRef}>
      <button
        onClick={() => setIsDurationDropdownOpen(!isDurationDropdownOpen)}
        className="flex items-center space-x-2 py-1.5 text-xs font-medium text-gray-300 hover:text-white transition-colors text-[12px]"
      >
        <Film size={12} />
        <span>{selectedDuration}</span>
      </button>
      {isDurationDropdownOpen && (
        <div className="absolute bottom-full mb-1 left-0 w-24 bg-gray-800 shadow-lg z-20">
          <div className="p-3">
            <div className="py-2 text-xs text-gray-400">Duration</div>
            {durationOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => {
                  setSelectedDuration(option.value);
                  setIsDurationDropdownOpen(false);
                }}
                className="flex items-center justify-between w-full py-2 text-xs text-white hover:bg-gray-700"
              >
                <span>{option.label}</span>
                {selectedDuration === option.value && (
                  <Check className="w-4 h-4 text-pink-500" />
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
 const ModelDropdown = () => (
  <div className="relative" ref={modelDropdownRef}>
    <button
      onClick={() => setMyTabsModalOpen(true)}
      className="flex items-center space-x-2 py-1.5 text-xs font-medium text-gray-300 hover:text-white transition-colors text-[12px]"
    >
      <Bookmark size={12} />
      <span>
        {selectedCharacter
          ? selectedCharacter.name
          : trigger_word
          ? trigger_word
          : "My AI Characters"}
      </span>
    </button>
  </div>
);


  const AudioUploadButton = () => (
    <div>
      <input
        type="file"
        ref={audioFileInputRef}
        onChange={handleAudioFileChange}
        accept="audio/*"
        className="hidden"
      />
      {uploadedAudio ? (
        <div className="flex items-center space-x-2">
          <span className="text-xs text-pink-400 truncate max-w-[100px]">
            {uploadedAudio.name}
          </span>
          <button onClick={removeAudio} className="p-1 text-gray-400 hover:text-white">
            <X size={12} />
          </button>
        </div>
      ) : (
        <button
          onClick={handleAudioUploadClick}
          className="flex items-center space-x-1 px-2 py-1.5 text-[12px]  transition-colors bg-gray-800 hover:border-gray-600 text-white"
        >
          <FileAudio size={12} />
          <span>Add Audio</span>
        </button>
      )}
    </div>
  );
  const EnhancePromptToggle = ({ label }) => (
    <label htmlFor="enhance-prompt-toggle" className="flex items-center cursor-pointer">
      <span className=" py-1 flex items-center space-x-1 font-medium text-white text-[13px] mr-1">
        {label}
      </span>
      <div className="relative">
        <input
          id="enhance-prompt-toggle"
          type="checkbox"
          className="sr-only "
          checked={enhancePrompt}
          onChange={(e) => setEnhancePrompt(e.target.checked)}
        />
        <div className="w-9 h-5 rounded-full border border-gray-400 transition-colors bg-transparent"></div>
        <div
          className={`absolute left-1 top-1 h-3 w-3 rounded-full transition-transform duration-300 ease-in-out ${
            enhancePrompt ? "transform translate-x-4 bg-pink-500" : "bg-gray-400"
          }`}
        ></div>
      </div>
    </label>
  );

  const MusicToggle = ({ label }) => (
    <label htmlFor="music-toggle" className="flex items-center cursor-pointer">
      <span className="px-1 py-1 flex items-center  font-medium text-white text-[13px]">
        {label}
      </span>
      <div className="relative">
        <input
          id="music-toggle"
          type="checkbox"
          className="sr-only"
          checked={addMusic}
          onChange={(e) => setAddMusic(e.target.checked)}
        />
        <div className="w-9 h-5 rounded-full border border-gray-400 transition-colors bg-transparent"></div>
        <div
          className={`absolute left-1 top-1 h-3 w-3 rounded-full transition-transform duration-300 ease-in-out ${
            addMusic ? "transform translate-x-4 bg-pink-500" : "bg-gray-400"
          }`}
        ></div>
      </div>
    </label>
  );
  const renderSettings = () => {
    const settings = [];
    switch (creationType) {
      case "Quick Shots":
        settings.push(
          { key: "aspect", component: <AspectRatioDropdown /> },
          { key: "format", component: <FormatDropdown /> },
          { key: "privacy", component: <PrivacyDropdown /> },
          { key: "enhance", component: <EnhancePromptToggle label="Enhance Prompt" /> }
        );
        break;

      case "Pro Shots":
        settings.push(
          { key: "aspect", component: <AspectRatioDropdown /> },
          { key: "format", component: <FormatDropdown /> },
          { key: "model", component: <ModelDropdown /> },
          { key: "enhance", component: <EnhancePromptToggle label="Generate Prompt" /> },
          { key: "privacy", component: <PrivacyDropdown /> }
        );
        break;

      case "Reels":
        settings.push(
          { key: "aspect", component: <AspectRatioDropdown /> },
          { key: "duration", component: <DurationDropdown /> },
          { key: "resolution", component: <ResolutionDropdown /> },
          { key: "enhance", component: <EnhancePromptToggle label="Enhance Prompt" /> },
          { key: "music", component: <MusicToggle label="Generate Music" /> },
          { key: "privacy", component: <PrivacyDropdown /> }
        );
        break;
      case "Avatars":
        settings.push(
          { key: "aspect", component: <AspectRatioDropdown /> },
          { key: "resolution", component: <ResolutionDropdown /> },
          { key: "privacy", component: <PrivacyDropdown /> }
        );
        break;
      case "VFX":
        settings.push(
          { key: "aspect", component: <AspectRatioDropdown /> },
          { key: "resolution", component: <ResolutionDropdown /> },
          { key: "privacy", component: <PrivacyDropdown /> }
        );
        break;
      default:
        if (formatBasedTypes.includes(creationType)) {
          settings.push(
            { key: "aspect", component: <AspectRatioDropdown /> },
            { key: "format", component: <FormatDropdown /> },
            { key: "privacy", component: <PrivacyDropdown /> }
          );
        } else {
          settings.push(
            { key: "aspect", component: <AspectRatioDropdown /> },
            { key: "quality", component: <QualityDropdown options={qualityOptions} /> },
            { key: "privacy", component: <PrivacyDropdown /> }
          );
        }
        break;
    }
    return settings.map((setting, index) => (
      <div
        key={setting.key}
        className={`flex items-center ${
          index < settings.length - 1 ? "border-r border-gray-600 pr-3" : ""
        }`}
      >
        {setting.component}
      </div>
    ));
  };

  const placeholderMap = {
    "Quick Shots":
      "Upload your photo, describe the look (use Enhance Prompt for suggestions), or choose from ready-made templates",
    Reels:
      "Upload your picture, describe how you want the video (use Enhance Prompt for better results), or pick a template. Add music by checking the ‘Add Music’ button",
    Avatars:
      "Upload your picture and an audio recording of your voice to make your photo speak in your own voice",
    VFX: "Upload your photo and apply VFX from the Effects tab",
    "Pro Shots":
      "Create your AI character, select it from the dropdown, and either enter a prompt, choose a template, or copy-paste a photo from the internet to auto-generate a prompt",
    Recraft:
      "Upload your photo and describe what you want to change (e.g., change dress colour to blue)",
    "OutFit Swap":
      "Upload your photo, paste a reference outfit image or choose from templates, then click Generate",
    default: "A cinematic, breathtaking shot of...",
  };
  const infoTextMap = {
    "Quick Shots":
      "Generate high-quality, professional-style portraits from a simple text prompt.",
    Reels: "Create short, engaging video clips from a sequence of ideas or images.",
    Avatars: "Design unique, stylized avatars for your online profiles.",
    VFX: "Add stunning visual effects to your images or videos.",
    "OutFit Swap": "Swap clothing between two images seamlessly.",
    Recraft: "Reimagine and enhance your existing images with AI.",
    "Pro Shots": "Advanced portrait generation using custom models and triggers.",
    default: "Select a creation type to see more information.",
  };

  const isOutfitBoxDisabled =
    creationType === "OutFit Swap" && !!prompt.trim();
  const isTemplateButtonDisabled =
    creationType === "OutFit Swap" && !!uploadedImage2;
  const creditCost = creditCostMap[creationType] || 10;

  return (
    <>
      <div className="min-h-screen bg-black text-white font-sans">
        <main className="container mx-auto px-4 mt-10">
          <div className="flex sm:flex-row justify-center items-center space-y-3 sm:space-y-0 sm:space-x-4 mb-5 pt-5 md:pt-10">
            <h3 className="text-lg sm:text-xl text-white px-4 text-center mb-1">
              What you want to create?
            </h3>

            <div className="relative bg-black" ref={dropdownRef}>
              {infoTooltip.visible && (
                <div className="absolute bg-black bottom-full left-1/2 -translate-x-1/2 mb-2 w-max max-w-xs bg-gray-900 text-white text-xs rounded-lg py-2 px-3 z-50 shadow-lg transition-opacity duration-300">
                  {infoTooltip.text}
                </div>
              )}

              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="inline-flex items-center space-x-2 bg-gray-800 px-2 py-2 cursor-pointer text-primary border-primary transition-colors min-w-[140px] justify-between"
              >
                <div className="flex items-center space-x-2">
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    onMouseEnter={() =>
                      setInfoTooltip({
                        visible: true,
                        text: infoTextMap[creationType] || infoTextMap.default,
                      })
                    }
                    onMouseLeave={() => setInfoTooltip({ visible: false, text: "" })}
                  >
                    <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="1.5" />
                    <text
                      x="50%"
                      y="50%"
                      textAnchor="middle"
                      dy=".3em"
                      fill="white"
                      fontSize="12"
                      fontFamily="Arial, sans-serif"
                    >
                      i
                    </text>
                  </svg>

                  <span className="truncate font-semibold text-sm">
                    {creationType}
                  </span>
                </div>

                <ChevronDown
                  className={`w-6 h-6 transition-transform duration-200 flex-shrink-0 ${
                    isDropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {isDropdownOpen && (
                <div className="origin-top-right absolute right-0 mt-2 w-48 shadow-lg bg-gray-800 ring-1 ring-black ring-opacity-5 z-50 border border-gray-700">
                  <div className="py-1" role="menu">
                    {dropdownOptions.map((option) => (
                      <a
                        key={option}
                        href="#"
                        onClick={(e) => {
                          e.preventDefault();
                          handleDropdownSelect(option);
                        }}
                        className="block px-4 py-2 text-xs text-pink-400 hover:bg-gray-700 transition-colors"
                      >
                        {option}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="py-4 backdrop-blur-md max-w-4xl mx-auto">
            {creationType === "Pro Shots" && (
              <div className="pro-snap ">
                <div>
                  <button
                    onClick={() => setTriggerModalOpen(true)}
                    className="text-primary p-1 text-white font-bold text-[13px]"
                  >
                    Create my AI Character
                  </button>
                </div>
              </div>
            )}
            <div className="mx-auto border-gray-700" style={{ backgroundColor: "rgb(38, 39, 43)" }}>
              <div className="p-2 relative">
                {creationType !== "OutFit Swap" ? (
                  <div className="flex flex-col md:flex-row items-stretch">
                    <div className="flex items-start justify-center relative pr-4">
                      {/* Quick Shots file input */}
                      <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleFileChange}
                        accept="image/*"
                        className="hidden"
                      />
                      {imagePreview && (
                        <div className="relative group w-24 h-24 mb-2 md:mb-0 md:mr-4">
                          <img
                            src={imagePreview}
                            alt="Upload preview"
                            className="w-full h-full object-cover border-gray-700"
                          />
                          <button
                            onClick={removeImage}
                            className="absolute -top-2 -right-2 p-1 rounded-full bg-primary text-white hover:bg-pink-600 transition-colors"
                          >
                            <X size={12} />
                          </button>
                        </div>
                      )}
                    </div>
                    <div className="flex-grow flex flex-col justify-between space-y-4">
                      <textarea
                        ref={promptTextareaRef}
                        value={prompt}
                        onChange={handlePromptChange}
                        placeholder={placeholderMap[creationType] || placeholderMap["default"]}
                        className="w-full flex-grow bg-transparent px-2 py-1 text-white placeholder-gray-500 outline-none resize-none transition-colors focus:border-pink-500 min-h-[50px] max-h-70 text-[13px] read-only:opacity-70 read-only:cursor-not-allowed"
                        rows="3"
                        readOnly={creationType === "VFX"}
                      />
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col gap-4 p-4">
                    <div className="flex sm:flex-row gap-4">
                      <div className="flex-shrink-0 mr-2">
                        <input
                          type="file"
                          ref={fileInputRef1}
                          onChange={handleFileChange1}
                          accept="image/*"
                          className="hidden"
                        />
                        {uploadedImage1 ? (
                          <div className="relative group w-20 h-20 mx-auto">
                            <img
                              src={uploadedImage1}
                              alt="Upload 1"
                              className="w-full h-full object-cover border border-gray-700"
                            />
                            <button
                              onClick={removeImage1}
                              className="absolute -top-2 -right-2 p-1 bg-primary rounded-full text-white"
                            >
                              <X size={12} />
                            </button>
                          </div>
                        ) : (
                          <div
                            onClick={handleUploadClick1}
                            className="w-20 h-20 mx-auto border-2 border-dashed border-gray-700 hover:border-pink-500/50 flex flex-col justify-center items-center cursor-pointer bg-gray-800/50"
                          >
                            <Plus size={24} className="text-pink-400 mb-1" />
                            <p className="text-pink-400 text-[10px] text-center">Add Character</p>
                          </div>
                        )}
                      </div>
                      <div className="flex-shrink-0">
                        <input
                          type="file"
                          ref={fileInputRef2}
                          onChange={handleFileChange2}
                          accept="image/*"
                          className="hidden"
                        />
                        {uploadedImage2 ? (
                          <div className="relative group w-20 h-20 mx-auto">
                            <img
                              src={uploadedImage2}
                              alt="Upload 2"
                              className="w-full h-full object-cover border border-gray-700"
                            />
                            <button
                              onClick={removeImage2}
                              className="absolute -top-2 -right-2 p-1 bg-primary rounded-full text-white"
                            >
                              <X size={12} />
                            </button>
                          </div>
                        ) : (
                          <div
                            onClick={!isOutfitBoxDisabled ? handleUploadClick2 : undefined}
                            className={`w-20 h-20 mx-auto border-2 border-dashed border-gray-700 flex flex-col justify-center items-center bg-gray-800/50 transition-opacity ${
                              isOutfitBoxDisabled
                                ? "opacity-50 cursor-not-allowed"
                                : "hover:border-pink-500/50 cursor-pointer"
                            }`}
                          >
                            <Plus size={24} className="text-pink-400 mb-1" />
                            <p className="text-pink-400 text-[10px] text-center">Add Outfit</p>
                          </div>
                        )}
                      </div>
                      <div className="flex-grow">
                        <textarea
                          ref={promptTextareaRef}
                          value={prompt}
                          onChange={handlePromptChange}
                          placeholder={placeholderMap[creationType]}
                          className="w-full h-full bg-transparent px-2 py-1 text-white placeholder-gray-500 outline-none resize-none transition-colors focus:border-pink-500 text-[13px] read-only:opacity-70 read-only:cursor-not-allowed"
                          rows="3"
                          readOnly
                        />
                      </div>
                    </div>
                  </div>
                )}
                <div className="flex flex-wrap items-center justify-between px-2 pt-2 gap-y-2">
                  <div className="flex items-center space-x-2 flex-wrap gap-y-2">
                    {renderSettings()}
                  </div>
                  <div className="flex items-center space-x-1 flex-wrap gap-y-2">
                    {creationType !== "OutFit Swap" && (
                      <>
                        <button
                          onClick={handleUploadClick}
                          className="p-2 bg-gray-800 hover:bg-gray-700 border border-gray-600 text-white transition-colors"
                          aria-label="Upload image"
                        >
                          <Camera size={16} />
                        </button>
                      </>
                    )}

                    {creationType !== "Avatars" && creationType !== "Recraft" && (
                      <button
                        onClick={handleOpenTemplatesModal}
                        disabled={isTemplateButtonDisabled}
                        className="px-4 py-1 border border-gray-700 text-white hover:bg-gray-800 hover:border-pink-500/50 transition-colors text-[12px] disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {creationType === "VFX" ? "Effects" : "Templates"}
                      </button>
                    )}

                    {creationType === "Avatars" && <AudioUploadButton />}

                    <button
                      onClick={handleGenerate}
                      // disabled={creationType === "Pro Shots"}
                      className="px-6 py-1 bg-primary text-white font-bold transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2 text-[12px]"
                    >
                      {isGenerating ? (
                        <>
                          <div className="animate-spin h-4 w-4 border-2 border-white/30 border-t-white"></div>
                          <span>Generating...</span>
                        </>
                      ) : (
                        <>
                          <img src="_next/sidebar/Credits.png" alt="Credits" className="w-5 h-5" />
                          <span>Generate ({creditCost})</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex space-x-2 md:space-x-8 mb-6 overflow-x-auto pt-4 md:pt-10">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => handleTabChange(tab)}
                className={`pb-3 text-xs md:text-lg px-2 md:px-4 font-medium transition-colors relative -mb-px whitespace-nowrap ${
                  activeTab === tab ? "text-white" : "text-gray-500 hover:text-white"
                }`}
              >
                {tab}
                {activeTab === tab && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-pink-500"></div>
                )}
              </button>
            ))}
          </div>
          {isTabLoading ? (
            <div className="flex justify-center items-center py-20">
              <img src="_next/logo.png" alt="Loading..." className="heartbeat-loading" />
            </div>
          ) : (
            renderTabContent()
          )}
        </main>
      </div>

      {/* Modals */}
      <QuickShotModal
        isOpen={isQuickShotModalOpen}
        onClose={() => setQuickShotModalOpen(false)}
        onTemplateSelect={handleTemplateSelect}
      />
      <ProShotsTemplatesModal
        isOpen={isProShotsModalOpen}
        onClose={() => setProShotsModalOpen(false)}
        onTemplateSelect={handleTemplateSelect}
      />
      <ReelsTemplatesModal
        isOpen={isReelsModalOpen}
        onClose={() => setReelsModalOpen(false)}
        onTemplateSelect={handleTemplateSelect}
      />
      <VFXEffectsModal
        isOpen={isVFXModalOpen}
        onClose={() => setVFXModalOpen(false)}
        onTemplateSelect={handleTemplateSelect}
      />
      <OutFitTemplateModal
        isOpen={isOutFitModalOpen}
        onClose={() => setOutFitModalOpen(false)}
        onTemplateSelect={handleTemplateSelect}
      />

      <TriggerModal
        isOpen={isTriggerModalOpen}
        onClose={() => setTriggerModalOpen(false)}
      />

      <MyTabsModal
        isOpen={isMyTabsModalOpen}
        onClose={() => setMyTabsModalOpen(false)}
        characters={characters}
        selectedCharacterId={selectedCharacterId}
        onCharacterSelect={handleCharacterSelect}
      />
    </>
  );
};

export default AIGenerator;
