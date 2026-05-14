"use client";

import { useState } from "react";
import { 
  X, CheckCircle2, UserSquare2, Camera, 
  HelpCircle, Plus, AlertTriangle
} from "lucide-react";
import { PublishDrawer } from "@/components/PublishDrawer";

// A custom TikTok icon since lucide-react doesn't have an exact match for the logo
const TikTokIcon = ({ className }: { className?: string }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
  </svg>
);

const InstagramIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

const YoutubeIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z"></path>
    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
  </svg>
);

export default function PublishPage() {
  const [activeTab, setActiveTab] = useState<"scheduled" | "past">("scheduled");
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isBannerVisible, setIsBannerVisible] = useState(true);

  // Hardcoded dates for the UI preview based on screenshots
  const calendarDays = [
    { day: "Tomorrow", date: "May 13", time: "02:00 pm", isFirst: true },
    { day: "Thursday", date: "May 14", time: "02:00 pm", isFirst: false },
    { day: "Friday", date: "May 15", time: "02:00 pm", isFirst: false },
    { day: "Saturday", date: "May 16", time: "02:00 pm", isFirst: false },
    { day: "Sunday", date: "May 17", time: "02:00 pm", isFirst: false },
    { day: "Monday", date: "May 18", time: "02:00 pm", isFirst: false },
    { day: "Tuesday", date: "May 19", time: "02:00 pm", isFirst: false },
  ];

  return (
    <div className="p-6 md:p-10 w-full text-gray-800">
      
      {/* Top Banner */}
      {isBannerVisible && (
        <div className="bg-white border border-gray-200 rounded-2xl p-6 mb-10 relative shadow-[0_2px_10px_rgba(0,0,0,0.02)]">
          <button 
            onClick={() => setIsBannerVisible(false)}
            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <h2 className="text-lg font-bold mb-1">Your first steps on revid.ai</h2>
          <p className="text-sm text-gray-500 mb-6">Complete these missions to get familiar with the platform and earn free credits.</p>
          
          <div className="flex items-center gap-4 relative overflow-x-auto pb-4 pt-2">
            {/* Progress Line */}
            <div className="absolute left-[80px] top-[45%] -translate-y-1/2 w-[200px] h-0.5 bg-gray-100 -z-10 hidden md:block"></div>
            
            {/* Step 1 */}
            <div className="flex flex-col relative shrink-0">
              <div className="bg-green-50/50 border border-green-200 rounded-xl p-4 pr-12 relative min-w-[240px]">
                <div className="absolute -top-2 -right-2 bg-emerald-500 rounded-full p-0.5 shadow-sm border-2 border-white">
                  <CheckCircle2 className="w-4 h-4 text-white" strokeWidth={3} />
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-600 shrink-0">
                    <UserSquare2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900">Create your account</h3>
                    <p className="text-xs text-gray-500">Sign up for free on revid.ai</p>
                  </div>
                </div>
                <div className="mt-3 text-xs font-semibold text-gray-400 line-through">+70 free credits</div>
              </div>
              <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-2 h-2 bg-emerald-500 rounded-full hidden md:block"></div>
            </div>

            {/* Step 2 */}
            <div className="flex flex-col relative shrink-0">
              <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 pr-12 min-w-[240px]">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 shrink-0">
                    <Camera className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900">Create your first video</h3>
                    <p className="text-xs text-gray-500">Customize & generate a video</p>
                  </div>
                </div>
                <div className="mt-3 text-xs font-semibold text-gray-600">+10 free credits</div>
              </div>
              <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-2 h-2 bg-gray-300 rounded-full hidden md:block"></div>
            </div>
          </div>
        </div>
      )}

      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h1 className="text-[22px] font-bold tracking-tight text-gray-900">Your Posting Queue</h1>
            <div className="relative">
              <HelpCircle className="w-4 h-4 text-gray-400" />
              <div className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 bg-red-500 rounded-full border border-white"></div>
            </div>
          </div>
          <p className="text-[15px] text-gray-400 font-medium">Your content published while you sleep</p>
        </div>
        
        <button 
          onClick={() => setIsDrawerOpen(true)}
          className="bg-[#0d1321] hover:bg-black text-white px-4 py-2.5 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors shadow-sm"
        >
          <Plus className="w-4 h-4" strokeWidth={3} /> Publish New Content
        </button>
      </div>

      {/* Tabs */}
      <div className="bg-gray-50/80 p-1 rounded-xl flex items-center border border-gray-100 mb-10 overflow-x-auto">
        <button 
          onClick={() => setActiveTab("scheduled")}
          className={`flex-1 py-2 px-4 text-sm font-semibold rounded-lg transition-all whitespace-nowrap ${
            activeTab === "scheduled" 
              ? "bg-white text-gray-900 shadow-sm border border-gray-200/50" 
              : "text-gray-500 hover:text-gray-700"
          }`}
        >
          Scheduled
        </button>
        <button 
          onClick={() => setActiveTab("past")}
          className={`flex-1 py-2 px-4 text-sm font-semibold rounded-lg transition-all whitespace-nowrap ${
            activeTab === "past" 
              ? "bg-white text-gray-900 shadow-sm border border-gray-200/50" 
              : "text-gray-500 hover:text-gray-700"
          }`}
        >
          Past Publications
        </button>
      </div>

      {/* Tab Content */}
      {activeTab === "scheduled" ? (
        <div className="space-y-8">
          {/* Warning Box */}
          <div className="bg-[#f0f7ff] border border-[#d6eaff] rounded-xl p-4 flex items-start gap-3 w-fit">
            <AlertTriangle className="w-5 h-5 text-[#3b82f6] shrink-0 mt-0.5" strokeWidth={1.5} />
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="font-semibold text-[#3b82f6] text-[15px]">Connect Social Accounts</span>
                <div className="flex items-center gap-1.5 text-[#3b82f6]">
                  <TikTokIcon className="w-3.5 h-3.5" />
                  <YoutubeIcon className="w-4 h-4" />
                  <InstagramIcon className="w-3.5 h-3.5" />
                </div>
              </div>
              <p className="text-[13px] text-[#60a5fa] font-medium">
                To use scheduling feature, you need to connect social accounts
              </p>
            </div>
          </div>

          {/* Calendar List */}
          <div className="space-y-8 mt-12">
            {calendarDays.map((day, index) => (
              <div key={index}>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-[17px] font-bold text-gray-900">
                    {day.day} <span className="mx-1.5 font-normal text-gray-300">|</span> {day.date}
                  </h3>
                  {day.isFirst && (
                    <button className="px-4 py-1.5 border border-gray-200 rounded-full text-xs font-semibold text-gray-500 hover:bg-gray-50 hover:text-gray-700 transition-colors bg-white">
                      Edit Queue
                    </button>
                  )}
                </div>
                
                <div className="bg-[#f8fafc] border border-gray-100 rounded-xl p-3 px-4 flex items-center min-h-[44px]">
                  <span className="text-[13px] font-bold text-gray-800 shrink-0 w-[70px]">{day.time}</span>
                  {day.isFirst && (
                    <span className="text-[13px] text-gray-400 font-medium italic">
                      Press "Add to queue" to place your next video here
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-32">
          <p className="text-[15px] font-bold text-gray-900">No content published via revid</p>
        </div>
      )}

      {/* Drawer */}
      <PublishDrawer isOpen={isDrawerOpen} onClose={() => setIsDrawerOpen(false)} />
    </div>
  );
}
