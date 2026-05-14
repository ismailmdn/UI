"use client";

import { useEffect } from "react";
import { X, Upload, Send } from "lucide-react";

interface PublishDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PublishDrawer({ isOpen, onClose }: PublishDrawerProps) {
  // Prevent body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  return (
    <div className={`fixed inset-0 z-50 pointer-events-none ${isOpen ? "pointer-events-auto" : ""}`}>
      {/* Backdrop */}
      <div 
        className={`absolute inset-0 bg-black/40 transition-opacity duration-300 ${isOpen ? "opacity-100" : "opacity-0 pointer-events-none"}`}
        onClick={onClose}
      />

      {/* Drawer */}
      <div 
        className={`absolute inset-y-0 right-0 w-full md:w-[400px] bg-white shadow-2xl flex flex-col transform transition-transform duration-300 ease-in-out pointer-events-auto ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header Section */}
        <div className="flex items-center justify-between p-6 pb-4">
          <h2 className="text-lg font-bold text-gray-900">Schedule Custom Video</h2>
          <button 
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors p-1"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 pt-2">
          {/* Upload Area */}
          <div className="bg-emerald-50/50 border-2 border-dashed border-emerald-100 rounded-xl p-8 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-emerald-50 transition-colors mb-10">
            <Upload className="w-6 h-6 text-emerald-500 mb-3" />
            <p className="text-sm font-medium text-gray-600">
              Drop a custom music or<br />
              <span className="text-emerald-600">click here</span> to browse files.
            </p>
          </div>

          {/* My Exports Section */}
          <div>
            <h3 className="text-[15px] font-bold text-gray-900 mb-8 border-b border-gray-100 pb-2">My Exports</h3>
            
            <div className="flex flex-col items-center justify-center text-center py-10">
              <div className="w-12 h-12 flex items-center justify-center text-gray-800 mb-4">
                <Send className="w-8 h-8 -rotate-45" strokeWidth={1.5} />
              </div>
              <h4 className="font-bold text-gray-900 mb-2">Export your videos to publish</h4>
              <p className="text-[13px] text-gray-400 leading-relaxed mb-6 max-w-[250px]">
                To publish your videos, they need to be exported. Open a project and click on the "export" button on the top right corner.
              </p>
              <button className="bg-[#0d1321] hover:bg-black text-white px-6 py-2.5 rounded-lg text-sm font-bold transition-colors shadow-md">
                Open Your Videos
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
