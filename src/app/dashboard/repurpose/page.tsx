"use client";

import { WelcomeWidget } from "@/components/WelcomeWidget";
import { HelpCircle, ChevronDown } from "lucide-react";

export default function RepurposePage() {
  return (
    <div className="flex-1 bg-[#f9fafc] min-h-screen p-10 modern-scrollbar overflow-y-auto w-full">
      <WelcomeWidget />
      
      <div className="max-w-4xl">
        <div className="flex items-center gap-2 mb-2">
          <h1 className="text-2xl font-bold text-gray-900">Search Viral TikTok Videos</h1>
          <div className="relative">
            <HelpCircle className="w-5 h-5 text-gray-500 fill-gray-200" />
            <div className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border-[1.5px] border-[#f9fafc] translate-x-1/3 -translate-y-1/4"></div>
          </div>
        </div>
        <p className="text-[#a0aec0] mb-6">Input a topic and hit "Search" to find viral TikTok videos</p>
        
        {/* Search Input Area */}
        <div className="flex items-center gap-4 mb-4">
          <div className="flex-1 relative">
            <input 
              type="text" 
              placeholder="ai tools" 
              className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-gray-900 placeholder:text-gray-300 shadow-sm"
            />
          </div>
          <button className="bg-[#0d1321] text-white px-8 py-2.5 rounded-lg font-medium hover:bg-gray-900 transition-colors shadow-sm">
            Search
          </button>
        </div>
        
        {/* Suggestions */}
        <div className="flex flex-wrap gap-2 mb-8">
          {["how to create a startup", "how to go viral on TikTok", "best AI tools", "create personal brand"].map((suggestion) => (
            <button key={suggestion} className="px-4 py-1.5 rounded-full bg-[#e2e8f0]/60 text-[#718096] text-xs font-semibold hover:bg-gray-200 transition-colors">
              {suggestion}
            </button>
          ))}
        </div>
        
        {/* Advanced Filters */}
        <button className="flex items-center gap-1 text-sm font-bold text-gray-900 mb-10 hover:text-gray-600 transition-colors">
          Advanced Filters
          <ChevronDown className="w-4 h-4" />
        </button>
        
        {/* Diagram Area */}
        <div className="border border-gray-200 rounded-2xl bg-[#fafcff] p-12 mb-8 relative overflow-hidden flex flex-col items-center justify-center min-h-[300px]">
          {/* Dotted Grid Background */}
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#94a3b8 1.5px, transparent 1.5px)', backgroundSize: '24px 24px' }}></div>
          
          <div className="relative z-10 flex items-center justify-center w-full max-w-2xl gap-0">
            
            {/* Left Icons */}
            <div className="flex flex-col gap-8 relative z-20">
              <div className="flex flex-col items-center gap-2">
                <div className="w-14 h-14 bg-white rounded-2xl shadow-sm border border-gray-100 flex items-center justify-center text-red-500">
                  <svg viewBox="0 0 24 24" className="w-7 h-7 fill-current"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                </div>
                <span className="text-[10px] font-bold text-gray-500">YouTube</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="w-14 h-14 bg-white rounded-2xl shadow-sm border border-gray-100 flex items-center justify-center text-black">
                  <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/></svg>
                </div>
                <span className="text-[10px] font-bold text-gray-500">TikTok</span>
              </div>
            </div>

            {/* Connecting lines 1 */}
            <div className="w-24 h-48 relative -ml-2 z-10">
               {/* Line from YouTube to Center Box */}
               <svg className="absolute top-0 left-0 w-full h-full" preserveAspectRatio="none">
                 <path d="M0,45 C40,45 60,96 100,96" stroke="#f97316" strokeWidth="2.5" strokeDasharray="6 6" fill="none" opacity="0.5"/>
                 <circle cx="100" cy="96" r="3" fill="#f97316" opacity="0.5"/>
               </svg>
               {/* Line from TikTok to Center Box */}
               <svg className="absolute top-0 left-0 w-full h-full" preserveAspectRatio="none">
                 <path d="M0,145 C40,145 60,96 100,96" stroke="#f97316" strokeWidth="2.5" strokeDasharray="6 6" fill="none" opacity="0.5"/>
               </svg>
            </div>

            {/* Center Box */}
            <div className="relative bg-white border-2 border-orange-500 rounded-[20px] p-6 shadow-[0_0_20px_rgba(249,115,22,0.1)] flex flex-col items-center justify-center w-[180px] h-[130px] z-20">
              <div className="absolute -top-3 -right-3 bg-orange-500 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wide">Remix</div>
              <div className="flex flex-col items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center text-orange-500">
                  <svg viewBox="0 0 24 24" className="w-6 h-6 fill-none stroke-current" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-5 h-5 rounded-[4px] border-2 border-[#10b981] flex items-center justify-center relative">
                    <div className="w-2 h-2 rounded-full border-[1.5px] border-black flex items-center justify-center">
                      <div className="w-0.5 h-0.5 bg-black rounded-full"></div>
                    </div>
                  </div>
                  <span className="font-bold text-gray-900 text-sm tracking-tight">revid.ai</span>
                </div>
              </div>
            </div>

            {/* Connecting line 2 */}
            <div className="w-24 h-48 relative -ml-2 z-10">
               <svg className="absolute top-0 left-0 w-full h-full" preserveAspectRatio="none">
                 <path d="M0,96 L100,96" stroke="#f97316" strokeWidth="2.5" strokeDasharray="6 6" fill="none" opacity="0.5"/>
                 <circle cx="100" cy="96" r="3" fill="#f97316" opacity="0.5"/>
               </svg>
            </div>

            {/* Right Box */}
            <div className="relative bg-white border-2 border-[#10b981] rounded-[20px] p-6 shadow-[0_0_20px_rgba(16,185,137,0.1)] flex flex-col items-center justify-center w-[140px] h-[100px] z-20">
               <div className="absolute -top-3 -right-3 bg-[#10b981] text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wide">Fresh</div>
               <div className="flex flex-col items-center gap-3">
                 <div className="text-[#10b981]">
                   <svg viewBox="0 0 24 24" className="w-7 h-7 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m22 8-6 4 6 4V8Z"/><rect width="14" height="12" x="2" y="6" rx="2" ry="2"/></svg>
                 </div>
                 <span className="text-xs font-bold text-gray-900 text-center">Unique Video</span>
               </div>
            </div>

          </div>
        </div>

        {/* Bottom Text */}
        <div className="text-center max-w-lg mx-auto pb-20">
          <h2 className="text-xl font-bold text-gray-900 mb-2">Find viral content to repurpose</h2>
          <p className="text-sm text-gray-500 leading-relaxed font-medium">
            Input a topic above and hit "Search" to find trending TikTok videos.<br/>
            Revid will help you remix them into your own unique content.
          </p>
        </div>

      </div>
    </div>
  );
}
