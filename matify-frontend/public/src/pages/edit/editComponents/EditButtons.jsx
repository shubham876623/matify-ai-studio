import React from "react";
import {
  Heart,
  Wand2,
  Copy,
  Droplet,
  ArrowUpRight,
  Trash2,
} from "lucide-react";

const EditButtons = () => {
  const buttons = [
    { label: "Add to fav", icon: Heart },
    { label: "Inpaint", icon: Wand2 },
    { label: "BG Replace", icon: Copy },
    { label: "Color Correct", icon: Droplet },
    { label: "Upscale", icon: ArrowUpRight },
    { label: "Delete", icon: Trash2 },
  ];

  return (
    <div className="w-full max-w-md lg:max-w-none lg:w-1/3 flex flex-col items-center justify-center">
      <h2 className="text-sm font-bold text-pink-400 mb-3">Actions</h2>
      <div className="w-full max-w-[320px] grid grid-cols-2 gap-3">
        {buttons.map((btn, idx) => {
          const Icon = btn.icon;
          return (
            <button
              key={idx}
              className="p-3 rounded-sm bg-black border border-pink-500/30 hover:bg-pink-500/10 transition-all duration-200 flex flex-col items-center gap-2"
              title={btn.label}
            >
              <Icon size={20} className="text-pink-400" />
              <span className="text-xs text-white">{btn.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default EditButtons;