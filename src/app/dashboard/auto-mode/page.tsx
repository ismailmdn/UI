"use client";

import { WelcomeWidget } from "@/components/WelcomeWidget";
import { HelpCircle, Music, Rss, Type } from "lucide-react";

export default function AutoModePage() {
  return (
    <div className="flex-1 bg-[#f9fafc] min-h-screen p-10 modern-scrollbar overflow-y-auto w-full">
      <WelcomeWidget />

      <div className="max-w-6xl">
        <div className="flex items-center gap-2 mb-2">
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Auto-Mode</h1>
          <div className="relative">
            <HelpCircle className="w-5 h-5 text-gray-500 fill-gray-200" />
            <div className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border-[1.5px] border-[#f9fafc] translate-x-1/3 -translate-y-1/4"></div>
          </div>
        </div>
        <p className="text-[#a0aec0] mb-8 font-medium">Create Workers to automate your video creation process. Each Worker will generate 1 video for you, every day.</p>

        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
            <h3 className="text-xs font-bold text-gray-400 tracking-wider mb-2 uppercase">Active Workers</h3>
            <div className="text-3xl font-bold text-gray-900 mb-1">0</div>
            <p className="text-xs text-gray-400 font-medium">Running out of 0 total workers</p>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
            <h3 className="text-xs font-bold text-gray-400 tracking-wider mb-2 uppercase">Auto-Queue Workers</h3>
            <div className="text-3xl font-bold text-gray-900 mb-1">0</div>
            <p className="text-xs text-gray-400 font-medium">Ready to feed your posting schedule</p>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
            <h3 className="text-xs font-bold text-gray-400 tracking-wider mb-2 uppercase">Automated Outputs</h3>
            <div className="text-3xl font-bold text-gray-900 mb-1">0</div>
            <p className="text-xs text-gray-400 font-medium">Generated videos linked to workers</p>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
            <h3 className="text-xs font-bold text-gray-400 tracking-wider mb-2 uppercase">Average Success Rate</h3>
            <div className="text-3xl font-bold text-gray-900 mb-1">0%</div>
            <p className="text-xs text-gray-400 font-medium">Across recent worker runs</p>
          </div>
        </div>

        {/* Command Center */}
        <div className="bg-white border border-gray-200 rounded-xl p-5 flex items-center justify-between mb-8 shadow-sm">
          <div>
            <h2 className="text-base font-bold text-gray-900 mb-1">Worker command center</h2>
            <p className="text-sm text-gray-400 font-medium">Track performance and output. Workers run daily between 1 AM and 5 AM.</p>
          </div>
          <button className="bg-[#0d1321] hover:bg-gray-900 text-white px-5 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm">
            New Worker
          </button>
        </div>

        {/* Diagram Area */}
        <div className="border border-gray-200 rounded-2xl bg-[#fafcff] p-12 mb-16 relative overflow-hidden flex flex-col items-center justify-center min-h-[350px]">
          {/* Dotted Grid Background */}
          <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'radial-gradient(#94a3b8 1.5px, transparent 1.5px)', backgroundSize: '24px 24px' }}></div>

          <div className="relative z-10 flex items-center justify-center w-full max-w-4xl gap-2">

            {/* Left Icons */}
            <div className="flex flex-col gap-4 relative z-20 items-end">
              <div className="w-12 h-12 bg-white rounded-xl shadow-sm border border-gray-100 flex items-center justify-center text-red-500 mr-8">
                <svg viewBox="0 0 24 24" className="w-6 h-6 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 7.1C2.5 5.4 3.9 4 5.6 4h12.8c1.7 0 3.1 1.4 3.1 3.1v9.8c0 1.7-1.4 3.1-3.1 3.1H5.6c-1.7 0-3.1-1.4-3.1-3.1V7.1z" /><path d="M10 15l5-3-5-3v6z" fill="currentColor" /></svg>
              </div>
              <div className="w-12 h-12 bg-white rounded-xl shadow-sm border border-gray-100 flex items-center justify-center text-orange-500 mr-2">
                <Rss className="w-6 h-6" strokeWidth={2.5} />
              </div>
              <div className="w-12 h-12 bg-white rounded-xl shadow-sm border border-gray-100 flex items-center justify-center text-blue-500 mr-2">
                <Music className="w-6 h-6 fill-current" />
              </div>
              <div className="w-12 h-12 bg-white rounded-xl shadow-sm border border-gray-100 flex items-center justify-center text-gray-800 mr-8">
                <Type className="w-6 h-6" strokeWidth={3} />
              </div>
            </div>

            {/* Connecting lines Left -> Center */}
            <div className="w-32 h-64 relative -ml-14 z-10">
              <svg className="absolute top-0 left-0 w-full h-full" preserveAspectRatio="none">
                {/* From Youtube */}
                <path d="M0,32 C40,32 80,128 128,128" stroke="#10b981" strokeWidth="2.5" strokeDasharray="6 6" fill="none" opacity="0.3" />
                <circle cx="20" cy="38" r="4" fill="#ef4444" opacity="0.8" className="shadow-[0_0_10px_#ef4444]" />

                {/* From RSS */}
                <path d="M24,85 C60,85 80,128 128,128" stroke="#10b981" strokeWidth="2.5" strokeDasharray="6 6" fill="none" opacity="0.3" />
                <circle cx="44" cy="95" r="4" fill="#f97316" opacity="0.8" className="shadow-[0_0_10px_#f97316]" />

                {/* From Music */}
                <path d="M24,171 C60,171 80,128 128,128" stroke="#10b981" strokeWidth="2.5" strokeDasharray="6 6" fill="none" opacity="0.3" />
                <circle cx="70" cy="155" r="4" fill="#3b82f6" opacity="0.8" className="shadow-[0_0_10px_#3b82f6]" />

                {/* From Text */}
                <path d="M0,224 C40,224 80,128 128,128" stroke="#10b981" strokeWidth="2.5" strokeDasharray="6 6" fill="none" opacity="0.3" />
                <circle cx="50" cy="205" r="4" fill="#1f2937" opacity="0.8" className="shadow-[0_0_10px_#1f2937]" />
              </svg>
            </div>

            {/* Center Box */}
            <div className="relative bg-white border-2 border-[#10b981] rounded-2xl p-6 shadow-[0_0_20px_rgba(16,185,129,0.15)] flex flex-col items-center justify-center w-48 h-32 z-20 mx-2">
              <div className="absolute -top-3 right-4 bg-[#10b981] text-white text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">Revid AI</div>
              <div className="flex flex-col items-center gap-3">
                <div className="text-[#10b981]">
                  <svg viewBox="0 0 24 24" className="w-8 h-8 fill-current"><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" /><circle cx="12" cy="12" r="3" fill="white" /></svg>
                </div>
                <div className="flex flex-col items-center">
                  <div className="flex items-center gap-1.5 mb-0.5">
                    <div className="w-4 h-4 rounded-[3px] border-[1.5px] border-[#10b981] flex items-center justify-center relative">
                      <div className="w-1.5 h-1.5 rounded-full border border-black flex items-center justify-center">
                        <div className="w-0.5 h-0.5 bg-black rounded-full"></div>
                      </div>
                    </div>
                    <span className="font-bold text-gray-900 text-sm tracking-tight">revid.ai</span>
                  </div>
                  <span className="text-xs font-bold text-gray-900">Worker</span>
                </div>
              </div>
            </div>

            {/* Connecting lines Center -> Right */}
            <div className="w-32 h-48 relative -mr-12 z-10">
              <svg className="absolute top-0 left-0 w-full h-full" preserveAspectRatio="none">
                {/* To TikTok */}
                <path d="M0,96 C40,96 80,32 128,32" stroke="#10b981" strokeWidth="2.5" strokeDasharray="6 6" fill="none" opacity="0.3" />
                <circle cx="80" cy="55" r="4" fill="#10b981" opacity="0.8" className="shadow-[0_0_10px_#10b981]" />

                {/* To Youtube Shorts */}
                <path d="M0,96 C40,96 80,96 128,96" stroke="#10b981" strokeWidth="2.5" strokeDasharray="6 6" fill="none" opacity="0.3" />
                <circle cx="100" cy="96" r="4" fill="#10b981" opacity="0.8" className="shadow-[0_0_10px_#10b981]" />

                {/* To Instagram */}
                <path d="M0,96 C40,96 80,160 128,160" stroke="#10b981" strokeWidth="2.5" strokeDasharray="6 6" fill="none" opacity="0.3" />
                <circle cx="80" cy="138" r="4" fill="#10b981" opacity="0.8" className="shadow-[0_0_10px_#10b981]" />
              </svg>
            </div>

            {/* Right Icons */}
            <div className="flex flex-col gap-6 relative z-20 items-start">
              <div className="flex flex-col items-center gap-1.5 ml-4">
                <div className="w-12 h-12 bg-white rounded-xl shadow-sm border border-gray-100 flex items-center justify-center text-black">
                  <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" /></svg>
                </div>
                <span className="text-[10px] font-bold text-gray-400">TikToks</span>
              </div>

              <div className="flex flex-col items-center gap-1.5 ml-12">
                <div className="w-12 h-12 bg-white rounded-xl shadow-sm border border-gray-100 flex items-center justify-center text-red-500">
                  <svg viewBox="0 0 24 24" className="w-6 h-6 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 7.1C2.5 5.4 3.9 4 5.6 4h12.8c1.7 0 3.1 1.4 3.1 3.1v9.8c0 1.7-1.4 3.1-3.1 3.1H5.6c-1.7 0-3.1-1.4-3.1-3.1V7.1z" /><path d="M10 15l5-3-5-3v6z" fill="currentColor" /></svg>
                </div>
                <span className="text-[10px] font-bold text-gray-400">Shorts</span>
              </div>

              <div className="flex flex-col items-center gap-1.5 ml-4">
                <div className="w-12 h-12 bg-white rounded-xl shadow-sm border border-gray-100 flex items-center justify-center text-pink-500">
                  <svg viewBox="0 0 24 24" className="w-6 h-6 fill-none stroke-current" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" x2="17.51" y1="6.5" y2="6.5" /></svg>
                </div>
                <span className="text-[10px] font-bold text-gray-400">Reels</span>
              </div>
            </div>

          </div>
        </div>

        {/* Lower Section */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-xl font-bold text-gray-800 mb-2">Get a new video - every day</h2>
          <p className="text-sm text-gray-400 font-medium">
            <span className="font-bold text-gray-500">revid.ai</span> will create a new video for you every day,<br />automatically, based on your preferences.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 max-w-4xl mx-auto">
          {/* Card 1 */}
          <div className="bg-white border border-gray-200 rounded-2xl p-8 flex flex-col items-center text-center shadow-sm hover:shadow-md transition-shadow cursor-pointer">
            <div className="text-red-500 mb-4">
              <svg viewBox="0 0 24 24" className="w-6 h-6 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 7.1C2.5 5.4 3.9 4 5.6 4h12.8c1.7 0 3.1 1.4 3.1 3.1v9.8c0 1.7-1.4 3.1-3.1 3.1H5.6c-1.7 0-3.1-1.4-3.1-3.1V7.1z" /><path d="M10 15l5-3-5-3v6z" fill="currentColor" /></svg>
            </div>
            <h3 className="font-bold text-gray-900 mb-3">YouTube to Shorts</h3>
            <p className="text-xs text-gray-400 font-medium leading-relaxed px-2">Input YouTube channels and let Revid create shorts automatically every day for you.</p>
          </div>

          {/* Card 2 */}
          <div className="bg-white border border-gray-200 rounded-2xl p-8 flex flex-col items-center text-center shadow-sm hover:shadow-md transition-shadow cursor-pointer">
            <div className="text-orange-500 mb-4">
              <Rss className="w-6 h-6" strokeWidth={2.5} />
            </div>
            <h3 className="font-bold text-gray-900 mb-3">Blog to Video</h3>
            <p className="text-xs text-gray-400 font-medium leading-relaxed px-2">Monitor a blog, and create a video from every new article published.</p>
          </div>

          {/* Card 3 */}
          <div className="bg-white border border-gray-200 rounded-2xl p-8 flex flex-col items-center text-center shadow-sm hover:shadow-md transition-shadow cursor-pointer">
            <div className="text-blue-500 mb-4">
              <Music className="w-6 h-6 fill-current" />
            </div>
            <h3 className="font-bold text-gray-900 mb-3">Daily Kids Music</h3>
            <p className="text-xs text-gray-400 font-medium leading-relaxed px-2">Create a music video every day for kids, create the music and the video from scratch based on a prompt.</p>
          </div>
        </div>

        <div className="text-center pb-20 relative">
          <p className="text-gray-400 text-sm mb-6">or</p>
          <div className="relative inline-block group cursor-pointer">
            <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-cyan-400 rounded-xl blur opacity-30 group-hover:opacity-60 transition duration-1000 group-hover:duration-200"></div>
            <button className="relative bg-[#0d1321] text-white px-8 py-3 rounded-xl font-medium shadow-sm w-full">
              Create Custom Worker
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
