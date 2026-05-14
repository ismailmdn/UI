"use client";

import { useState } from "react";
import { 
  X, CheckCircle2, UserSquare2, Camera, 
  RefreshCcw, Info
} from "lucide-react";
import Link from "next/link";

export default function StatsPage() {
  const [isBannerVisible, setIsBannerVisible] = useState(true);
  const [isToastVisible, setIsToastVisible] = useState(true);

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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-[22px] font-bold tracking-tight text-gray-900 mb-1">Performance Stats</h1>
          <p className="text-[15px] text-gray-400 font-medium">Your posts activity from the last 30 days.</p>
        </div>
        
        <button 
          className="flex items-center gap-2 text-[13px] font-bold text-gray-600 hover:text-gray-900 transition-colors"
        >
          <RefreshCcw className="w-3.5 h-3.5" /> Refresh Stats
        </button>
      </div>

      {/* Main Empty State Box */}
      <div className="bg-[#f4f9ff] border border-[#e0efff] rounded-2xl p-10 py-24 flex flex-col items-center justify-center text-center shadow-[0_2px_10px_rgba(0,0,0,0.01)]">
        <h2 className="text-[17px] font-bold text-gray-900 mb-2">No Activity Yet?</h2>
        <p className="text-[#3b82f6] font-medium text-[15px] mb-2">
          We couldn't find any post stats for you from the last 30 days.
        </p>
        <p className="text-[13px] text-gray-500 font-medium">
          Add new socials in <Link href="#" className="underline hover:text-gray-700 transition-colors">your account settings</Link> and share your videos in <Link href="/dashboard/publish" className="underline hover:text-gray-700 transition-colors">the publish section</Link>.
        </p>
      </div>

      {/* Toast Notification */}
      {isToastVisible && (
        <div className="fixed bottom-6 right-6 z-50 animate-in slide-in-from-bottom-5 fade-in duration-300">
          <div className="bg-[#f0fdf4] border-t-[3px] border-[#4ade80] rounded-b-lg rounded-tl-lg shadow-lg relative overflow-hidden w-[350px]">
            {/* Close Button */}
            <button 
              onClick={() => setIsToastVisible(false)}
              className="absolute top-1.5 right-1.5 text-gray-400 hover:text-gray-600 p-0.5"
            >
              <X className="w-3 h-3" />
            </button>
            
            <div className="bg-white p-4 pt-5 pb-4 flex items-start gap-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.5)]">
              <div className="w-5 h-5 rounded-full bg-[#3b82f6] flex items-center justify-center shrink-0 mt-0.5">
                <Info className="w-3 h-3 text-white" strokeWidth={3} />
              </div>
              <p className="text-[13px] font-bold text-[#1e40af] leading-tight pr-4">
                No post data found for the last 30 days.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
