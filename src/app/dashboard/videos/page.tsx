"use client";

import { useState } from "react";
import { 
  X, CheckCircle2, UserSquare2, Camera, 
  FileText, Music, Image as ImageIcon, Settings, 
  Play, Plus, Video, Search
} from "lucide-react";
import Link from "next/link";

export default function VideosPage() {
  const [isBannerVisible, setIsBannerVisible] = useState(true);

  return (
    <div className="p-6 md:p-10 w-full text-gray-800 relative min-h-screen pb-32">
      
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
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
        <div>
          <h1 className="text-[22px] font-bold tracking-tight text-gray-900 mb-1">Your Videos</h1>
          <p className="text-[15px] text-[#94a3b8] font-medium">Here are all the videos that you created.</p>
        </div>
        
        <Link 
          href="/dashboard/create"
          className="bg-[#0d1321] hover:bg-black text-white px-5 py-2.5 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors shadow-sm"
        >
          <Plus className="w-4 h-4" strokeWidth={3} /> New Video
        </Link>
      </div>

      {/* Main Container */}
      <div className="bg-white border border-gray-100 rounded-2xl p-2 pb-10 shadow-[0_2px_15px_rgba(0,0,0,0.03)]">
        
        {/* Diagram Area */}
        <div 
          className="w-full bg-[#f8fafc] rounded-xl relative overflow-hidden mb-12 border border-gray-50"
          style={{ 
            backgroundImage: 'radial-gradient(#cbd5e1 1px, transparent 1px)', 
            backgroundSize: '24px 24px',
            backgroundPosition: '-12px -12px'
          }}
        >
          {/* Fading Edges for the pattern */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#f8fafc] via-transparent to-[#f8fafc] pointer-events-none"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-[#f8fafc] via-transparent to-[#f8fafc] pointer-events-none"></div>

          <div className="relative z-10 py-16 flex items-center justify-center min-w-[800px] overflow-x-auto mx-auto w-full">
            
            {/* Left Column: Inputs */}
            <div className="flex flex-col gap-6 relative z-10 w-[100px]">
              {/* Script Box */}
              <div className="bg-white shadow-sm border border-gray-100 rounded-xl p-3 flex flex-col items-center justify-center text-center">
                <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center mb-1">
                  <FileText className="w-4 h-4 text-blue-500" />
                </div>
                <span className="text-[11px] font-semibold text-gray-500">Script</span>
              </div>
              
              {/* Audio Box */}
              <div className="bg-white shadow-sm border border-gray-100 rounded-xl p-3 flex flex-col items-center justify-center text-center">
                <div className="w-8 h-8 rounded-lg bg-purple-50 flex items-center justify-center mb-1">
                  <Music className="w-4 h-4 text-purple-500" />
                </div>
                <span className="text-[11px] font-semibold text-gray-500">Audio</span>
              </div>

              {/* Media Box */}
              <div className="bg-white shadow-sm border border-gray-100 rounded-xl p-3 flex flex-col items-center justify-center text-center">
                <div className="w-8 h-8 rounded-lg bg-orange-50 flex items-center justify-center mb-1">
                  <ImageIcon className="w-4 h-4 text-orange-500" />
                </div>
                <span className="text-[11px] font-semibold text-gray-500">Media</span>
              </div>
            </div>

            {/* SVG Connecting Lines (Left to Center) */}
            <div className="w-[120px] h-[200px] relative shrink-0">
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 120 200" preserveAspectRatio="none">
                <path d="M0,40 C60,40 60,100 120,100" fill="none" stroke="#60a5fa" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.6"/>
                <path d="M0,100 L120,100" fill="none" stroke="#60a5fa" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.6"/>
                <path d="M0,160 C60,160 60,100 120,100" fill="none" stroke="#60a5fa" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.6"/>
              </svg>
            </div>

            {/* Center: AI Engine */}
            <div className="relative z-10 shrink-0">
              <div className="bg-white shadow-[0_8px_30px_rgba(59,130,246,0.12)] border-[1.5px] border-[#3b82f6] rounded-2xl w-[160px] h-[100px] flex items-center justify-center relative">
                {/* Pill */}
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#3b82f6] text-white text-[9px] font-bold px-3 py-1 rounded-full tracking-wider">
                  AI ENGINE
                </div>
                
                <div className="flex flex-col items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-[#3b82f6]">
                    <Settings className="w-4 h-4" />
                  </div>
                  <span className="font-bold text-gray-900 text-[15px] flex items-center gap-1.5">
                    <span className="w-4 h-4 rounded-md border-2 border-green-400 flex items-center justify-center relative shrink-0 scale-75">
                      <span className="w-1.5 h-1.5 rounded-full border border-black flex items-center justify-center"></span>
                    </span>
                    revid.ai
                  </span>
                </div>
              </div>
            </div>

            {/* SVG Connecting Lines (Center to Right) */}
            <div className="w-[120px] h-[20px] relative shrink-0">
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 120 20" preserveAspectRatio="none">
                <path d="M0,10 L120,10" fill="none" stroke="#60a5fa" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.6"/>
              </svg>
            </div>

            {/* Right: Your Video */}
            <div className="relative z-10 shrink-0">
              <div className="bg-white shadow-[0_8px_30px_rgba(34,197,94,0.12)] border-[1.5px] border-[#22c55e] rounded-2xl w-[130px] h-[80px] flex items-center justify-center relative">
                {/* Pill */}
                <div className="absolute -top-3 right-2 bg-[#22c55e] text-white text-[9px] font-bold px-2.5 py-1 rounded-full tracking-wider">
                  READY
                </div>
                
                <div className="flex flex-col items-center gap-1.5">
                  <div className="w-6 h-6 rounded-full bg-green-50 flex items-center justify-center text-[#22c55e]">
                    <Play className="w-3 h-3 translate-x-[1px]" fill="currentColor" />
                  </div>
                  <span className="font-bold text-gray-800 text-[13px]">
                    Your Video
                  </span>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Creation Options */}
        <div className="px-4 md:px-10 text-center max-w-[800px] mx-auto">
          <h2 className="text-[19px] font-bold text-gray-900 mb-2">Pick the fastest way to create your first video</h2>
          <p className="text-[14px] text-gray-400 font-medium mb-10">
            Start from scratch, remix a viral video, or generate a script before you create.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Option 1 */}
            <Link href="/dashboard/create" className="group">
              <div className="bg-white border border-gray-100 rounded-2xl p-6 h-full flex flex-col items-center text-center shadow-sm hover:shadow-md hover:border-gray-200 transition-all cursor-pointer">
                <div className="w-14 h-14 rounded-full bg-blue-50 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                  <Video className="w-6 h-6 text-blue-500" strokeWidth={1.5} />
                </div>
                <h3 className="font-bold text-gray-900 text-[15px] mb-2">Start from scratch</h3>
                <p className="text-[13px] text-gray-400 leading-relaxed">
                  Start with a blank canvas and add your own media, text, and music.
                </p>
              </div>
            </Link>

            {/* Option 2 */}
            <Link href="/dashboard/create" className="group">
              <div className="bg-white border border-gray-100 rounded-2xl p-6 h-full flex flex-col items-center text-center shadow-sm hover:shadow-md hover:border-gray-200 transition-all cursor-pointer">
                <div className="w-14 h-14 rounded-full bg-orange-50 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                  <Search className="w-6 h-6 text-orange-500" strokeWidth={1.5} />
                </div>
                <h3 className="font-bold text-gray-900 text-[15px] mb-2">Remix a viral video</h3>
                <p className="text-[13px] text-gray-400 leading-relaxed">
                  Paste a link to an existing video and let AI remix it into a new format.
                </p>
              </div>
            </Link>

            {/* Option 3 */}
            <Link href="/dashboard/create" className="group">
              <div className="bg-white border border-gray-100 rounded-2xl p-6 h-full flex flex-col items-center text-center shadow-sm hover:shadow-md hover:border-gray-200 transition-all cursor-pointer">
                <div className="w-14 h-14 rounded-full bg-purple-50 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                  <FileText className="w-6 h-6 text-purple-500" strokeWidth={1.5} />
                </div>
                <h3 className="font-bold text-gray-900 text-[15px] mb-2">Generate a script</h3>
                <p className="text-[13px] text-gray-400 leading-relaxed">
                  Describe what you want, and our AI will write a complete script for you.
                </p>
              </div>
            </Link>

          </div>
        </div>
      </div>

    </div>
  );
}
