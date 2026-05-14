"use client";

import { CheckCircle2, UserPlus, Video, X } from "lucide-react";

export function WelcomeWidget() {
  return (
    <div className="bg-white/70 backdrop-blur-sm border border-[#15110c]/10 rounded-[32px] p-8 mb-12 relative shadow-sm w-full transition-all hover:shadow-md">
      <button className="absolute top-6 right-6 text-zinc-400 hover:text-[#15110c] transition-colors">
        <X className="w-5 h-5" />
      </button>
      <h2 className="text-2xl font-black text-[#15110c] mb-2 tracking-tight">Your first steps on revid.ai</h2>
      <p className="text-sm text-zinc-600 mb-10 font-medium">Complete these missions to get familiar with the platform and earn free credits.</p>
      
      <div className="flex items-start gap-6">
        {/* Step 1 */}
        <div className="relative">
          <div className="bg-white border-2 border-[#ff5c0b] rounded-[24px] p-5 w-72 shadow-[0_4px_20px_rgba(255,92,11,0.1)]">
            <div className="flex gap-4 mb-4">
              <div className="w-12 h-12 bg-[#ff5c0b]/10 rounded-xl flex items-center justify-center text-[#ff5c0b] shrink-0">
                <UserPlus className="w-6 h-6 stroke-[2.5]" />
              </div>
              <div>
                <h3 className="font-extrabold text-[#15110c] text-base">Create your account</h3>
                <p className="text-xs text-zinc-500 font-medium mt-0.5">Sign up for free on revid.ai</p>
              </div>
            </div>
            <div className="text-xs font-bold text-zinc-400 line-through decoration-zinc-400 tracking-wide">+70 free credits</div>
          </div>
          <div className="absolute -top-3 -right-3 bg-[#ff5c0b] rounded-full w-7 h-7 flex items-center justify-center text-white border-2 border-white shadow-md">
            <CheckCircle2 className="w-4 h-4 stroke-[3]" />
          </div>
        </div>
        
        {/* Progress Line */}
        <div className="flex-1 h-0.5 bg-zinc-200 mt-12 relative">
          <div className="absolute w-1/2 h-full bg-[#ff5c0b] left-0"></div>
          <div className="absolute left-1/2 -ml-2 -mt-1.5 w-4 h-4 rounded-full bg-[#ff5c0b] ring-4 ring-white shadow-sm"></div>
          <div className="absolute right-0 top-1/2 -translate-y-1/2 flex gap-1.5">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="w-1.5 h-1.5 rounded-full bg-zinc-200"></div>
            ))}
          </div>
        </div>

        {/* Step 2 */}
        <div className="bg-white/40 border border-zinc-200 rounded-[24px] p-5 w-72 opacity-60 grayscale-[0.5]">
          <div className="flex gap-4 mb-4">
            <div className="w-12 h-12 bg-white border border-zinc-200 rounded-xl flex items-center justify-center text-zinc-400 shrink-0">
              <Video className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-extrabold text-[#15110c] text-base">Create your first video</h3>
              <p className="text-xs text-zinc-500 font-medium mt-0.5">Customize & generate a video</p>
            </div>
          </div>
          <div className="inline-block bg-zinc-200/50 text-[#15110c] text-[10px] font-black px-3 py-1 rounded-full tracking-wider">
            +10 FREE CREDITS
          </div>
        </div>
      </div>
    </div>
  );
}
