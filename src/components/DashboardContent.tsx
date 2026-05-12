"use client";

import { useRef } from "react";
import { 
  CheckCircle2, 
  Video, 
  UserPlus,
  Play,
  VolumeX,
  X,
  Wand2,
  ChevronLeft,
  ChevronRight,
  FileText,
  ImageIcon
} from "lucide-react";
import Image from "next/image";

export function DashboardContent() {
  const templatesScrollRef = useRef<HTMLDivElement>(null);

  const scrollTemplates = (direction: 'left' | 'right') => {
    if (templatesScrollRef.current) {
      const scrollAmount = 350;
      templatesScrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };
  return (
    <div className="flex-1 bg-[#f9fafc] h-screen overflow-y-auto modern-scrollbar px-10 py-8">
      {/* Top Progress Widget */}
      <div className="bg-white border border-gray-200 rounded-2xl p-6 mb-12 relative shadow-sm w-full">
        <button className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
          <X className="w-5 h-5" />
        </button>
        <h2 className="text-xl font-bold text-gray-900 mb-2">Your first steps on revid.ai</h2>
        <p className="text-sm text-gray-500 mb-8">Complete these missions to get familiar with the platform and earn free credits.</p>
        
        <div className="flex items-start gap-4">
          {/* Step 1 */}
          <div className="relative">
            <div className="bg-white border-2 border-emerald-400 rounded-xl p-4 w-64 shadow-[0_4px_15px_rgba(16,185,129,0.1)]">
              <div className="flex gap-3 mb-4">
                <div className="w-10 h-10 bg-emerald-50 rounded-lg flex items-center justify-center text-emerald-500 shrink-0">
                  <UserPlus className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 text-sm">Create your account</h3>
                  <p className="text-xs text-gray-500 mt-0.5">Sign up for free on revid.ai</p>
                </div>
              </div>
              <div className="text-xs font-semibold text-gray-400 line-through decoration-gray-400">+70 free credits</div>
            </div>
            <div className="absolute -top-3 -right-3 bg-emerald-400 rounded-full w-6 h-6 flex items-center justify-center text-white border-2 border-white">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          
          {/* Progress Line */}
          <div className="flex-1 h-px bg-gray-200 mt-10 relative">
            <div className="absolute w-1/2 h-full bg-emerald-400 left-0"></div>
            <div className="absolute left-1/2 -ml-2 -mt-1.5 w-3 h-3 rounded-full bg-emerald-400 ring-4 ring-white"></div>
            <div className="absolute right-0 top-1/2 -translate-y-1/2 flex gap-1">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="w-1 h-1 rounded-full bg-gray-200"></div>
              ))}
            </div>
          </div>

          {/* Step 2 */}
          <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 w-64 opacity-60">
            <div className="flex gap-3 mb-4">
              <div className="w-10 h-10 bg-white border border-gray-200 rounded-lg flex items-center justify-center text-gray-600 shrink-0">
                <Video className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 text-sm">Create your first video</h3>
                <p className="text-xs text-gray-500 mt-0.5">Customize & generate a video</p>
              </div>
            </div>
            <div className="inline-block bg-gray-200/50 text-gray-600 text-[10px] font-semibold px-2 py-1 rounded-full">
              +10 free credits
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="w-full">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Start Creating!</h1>
        <p className="text-gray-400 text-sm mb-10">Choose how you want to get started</p>

        {/* Learn Section */}
        <div className="mb-12">
          <div className="flex items-center gap-4 mb-4">
            <h2 className="text-xl font-bold text-gray-900">Learn how to use revid.ai</h2>
            <button className="text-xs text-gray-400 hover:text-gray-600">hide all</button>
          </div>
          
          <div className="flex gap-4 overflow-x-auto pb-4 snap-x modern-scrollbar">
            {/* Video Card 1 */}
            <div className="snap-start shrink-0 w-72 flex flex-col gap-2">
              <div className="relative h-40 rounded-xl overflow-hidden group cursor-pointer bg-gray-200">
                <img src="https://images.unsplash.com/photo-1557862921-37829c790f19?w=400&q=80" alt="Thumbnail" className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors"></div>
                <div className="absolute top-2 right-2 bg-black/60 rounded-full p-1.5 backdrop-blur-sm">
                  <VolumeX className="w-3.5 h-3.5 text-white" />
                </div>
              </div>
              <p className="text-xs text-gray-500 font-medium px-1">Welcome to revid.ai</p>
            </div>

            {/* Video Card 2 */}
            <div className="snap-start shrink-0 w-72 flex flex-col gap-2">
              <div className="relative h-40 rounded-xl overflow-hidden group cursor-pointer bg-[#0A0B10] flex flex-col items-center justify-center p-4">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&q=80')] opacity-20 mix-blend-overlay object-cover"></div>
                <h3 className="text-white font-bold text-lg text-center mb-1 relative z-10">Seedance 2.0 LIVE</h3>
                <p className="text-gray-300 text-xs text-center mb-4 relative z-10">Now available in Revid</p>
                <button className="px-4 py-1.5 border border-gray-600 rounded-md text-white text-xs relative z-10 hover:bg-white/10 transition-colors">Try Now</button>
              </div>
              <p className="text-xs text-gray-500 font-medium px-1">now live as 'Ultra' quality</p>
            </div>

            {/* Video Card 3 */}
            <div className="snap-start shrink-0 w-72 flex flex-col gap-2">
              <div className="relative h-40 rounded-xl overflow-hidden group cursor-pointer bg-gray-200">
                <img src="https://images.unsplash.com/photo-1618365908648-e71bd5716cba?w=400&q=80" alt="Thumbnail" className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors flex items-center justify-center">
                  <div className="w-12 h-10 bg-red-600 rounded-xl flex items-center justify-center text-white pl-1 shadow-lg">
                    <Play className="w-5 h-5 fill-current" />
                  </div>
                </div>
                <div className="absolute top-2 left-2 flex items-center gap-1.5">
                   <div className="w-6 h-6 rounded-full bg-black/50 flex items-center justify-center">
                     <Play className="w-3 h-3 fill-current text-white" />
                   </div>
                   <span className="text-white text-xs font-bold text-shadow-sm">How to create an AI Anim...</span>
                </div>
              </div>
              <p className="text-xs text-gray-500 font-medium px-1">How to create an Animated Film</p>
            </div>

            {/* Video Card 4 */}
            <div className="snap-start shrink-0 w-72 flex flex-col gap-2">
              <div className="relative h-40 rounded-xl overflow-hidden group cursor-pointer bg-[#0B1221] flex flex-col items-center justify-center p-4">
                 <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=400&q=80')] opacity-30 mix-blend-overlay object-cover"></div>
                 <h3 className="text-white font-bold text-lg text-center mb-1 relative z-10">New Tool</h3>
                <p className="text-gray-300 text-xs text-center mb-4 relative z-10">New 'Educational' Preset</p>
                <button className="px-4 py-1.5 border border-gray-600 rounded-md text-white text-xs relative z-10 hover:bg-white/10 transition-colors">Try Now</button>
              </div>
              <p className="text-xs text-gray-500 font-medium px-1">Using Nano-Banana-Pro</p>
            </div>

            {/* Video Card 5 */}
            <div className="snap-start shrink-0 w-72 flex flex-col gap-2">
              <div className="relative h-40 rounded-xl overflow-hidden group cursor-pointer bg-gray-200">
                <img src="https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?w=400&q=80" alt="Thumbnail" className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors flex items-center justify-center">
                  <div className="w-12 h-10 bg-red-600 rounded-xl flex items-center justify-center text-white pl-1 shadow-lg">
                    <Play className="w-5 h-5 fill-current" />
                  </div>
                </div>
                 <div className="absolute top-2 left-2 flex items-center gap-1.5">
                   <div className="w-6 h-6 rounded-full bg-black/50 flex items-center justify-center">
                     <Play className="w-3 h-3 fill-current text-white" />
                   </div>
                   <span className="text-white text-xs font-bold text-shadow-sm">I Made a Kids Nursery Rh...</span>
                </div>
              </div>
              <p className="text-xs text-gray-500 font-medium px-1">Creating a music video in Revid</p>
            </div>
          </div>
        </div>

        {/* Templates Section */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Wand2 className="w-5 h-5 text-emerald-500" />
              <h2 className="text-xl font-bold text-gray-900">What will you create today?</h2>
              <span className="text-xs text-gray-400 ml-2 font-medium">suggestions refreshed daily</span>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => scrollTemplates('left')} className="w-6 h-6 rounded-md hover:bg-gray-100 flex items-center justify-center text-gray-400 transition-colors">
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button onClick={() => scrollTemplates('right')} className="w-6 h-6 rounded-md hover:bg-gray-100 flex items-center justify-center text-gray-600 transition-colors">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
          
          <div ref={templatesScrollRef} className="flex gap-4 overflow-x-auto pb-4 snap-x modern-scrollbar">
            
            {/* Vertical Card 1 */}
            <div className="snap-start shrink-0 w-44 h-64 rounded-2xl overflow-hidden relative group cursor-pointer bg-black">
              <div className="absolute top-3 left-3 flex items-center gap-1.5 z-10 text-white/80">
                <span className="text-[10px] font-medium border border-white/20 rounded px-1.5 py-0.5 bg-black/40 backdrop-blur-sm">Instrumental Music ...</span>
              </div>
            </div>

            {/* Vertical Card 2 */}
            <div className="snap-start shrink-0 w-44 h-64 rounded-2xl overflow-hidden relative group cursor-pointer bg-[#0c1424]">
               <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/60 z-10"></div>
               <div className="absolute top-3 left-3 flex items-center gap-1.5 z-20 text-white/80">
                <span className="text-[10px] font-medium border border-white/20 rounded px-1.5 py-0.5 bg-black/40 backdrop-blur-sm">Website Review Video</span>
              </div>
              <div className="absolute inset-0 flex flex-col items-center justify-center p-4 z-20 text-center">
                 <h3 className="text-white font-bold text-sm leading-tight mb-2">Create viral videos in <span className="text-emerald-400">Minutes</span></h3>
                 <div className="w-full h-24 bg-black/40 rounded border border-white/10 mt-4 relative overflow-hidden">
                    <div className="absolute bottom-2 left-2 right-2 text-[8px] font-bold text-white uppercase text-shadow">Mindblowing AI just</div>
                 </div>
              </div>
            </div>

            {/* Vertical Card 3 */}
            <div className="snap-start shrink-0 w-44 h-64 rounded-2xl overflow-hidden relative group cursor-pointer">
              <img src="https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=300&q=80" alt="Face" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/80 z-10"></div>
              <div className="absolute top-3 left-3 flex items-center gap-1.5 z-20 text-white/80">
                <span className="text-[10px] font-medium border border-white/20 rounded px-1.5 py-0.5 bg-black/40 backdrop-blur-sm flex items-center gap-1">
                   <FileText className="w-2.5 h-2.5" /> PDF to Video
                </span>
              </div>
              <div className="absolute bottom-4 left-0 w-full text-center z-20">
                <p className="text-white font-bold text-sm text-shadow">That is clever and nasty</p>
              </div>
            </div>

            {/* Vertical Card 4 */}
            <div className="snap-start shrink-0 w-44 h-64 rounded-2xl overflow-hidden relative group cursor-pointer">
              <img src="https://images.unsplash.com/photo-1534447677768-be436bb09401?w=300&q=80" alt="Hero" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60 z-10"></div>
               <div className="absolute top-3 left-3 flex items-center gap-1.5 z-20 text-white/80">
                <span className="text-[10px] font-medium border border-white/20 rounded px-1.5 py-0.5 bg-black/40 backdrop-blur-sm flex items-center gap-1">
                   <ImageIcon className="w-2.5 h-2.5" /> Image to Video Effect
                </span>
              </div>
            </div>

            {/* Vertical Card 5 */}
            <div className="snap-start shrink-0 w-44 h-64 rounded-2xl overflow-hidden relative group cursor-pointer">
              <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&q=80" alt="Guy" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60 z-10"></div>
               <div className="absolute top-3 left-3 flex items-center gap-1.5 z-20 text-white/80">
                <span className="text-[10px] font-medium border border-white/20 rounded px-1.5 py-0.5 bg-black/40 backdrop-blur-sm flex items-center gap-1">
                   <Video className="w-2.5 h-2.5" /> Add Caption to Video
                </span>
              </div>
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20">
                <span className="bg-purple-600 text-white font-bold text-xs px-2 py-0.5 rounded shadow-lg">if</span>
              </div>
            </div>
            
            {/* Vertical Card 6 */}
            <div className="snap-start shrink-0 w-44 h-64 rounded-2xl overflow-hidden relative group cursor-pointer">
              <img src="https://images.unsplash.com/photo-1517841905240-472988babdf9?w=300&q=80" alt="Couple" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60 z-10"></div>
               <div className="absolute top-3 left-3 flex items-center gap-1.5 z-20 text-white/80">
                <span className="text-[10px] font-medium border border-white/20 rounded px-1.5 py-0.5 bg-black/40 backdrop-blur-sm flex items-center gap-1">
                   <Video className="w-2.5 h-2.5" /> Audio/Video to Video
                </span>
              </div>
            </div>

            {/* Vertical Card 7 */}
            <div className="snap-start shrink-0 w-44 h-64 rounded-2xl overflow-hidden relative group cursor-pointer">
              <img src="https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=300&q=80" alt="City" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60 z-10"></div>
               <div className="absolute top-3 left-3 flex items-center gap-1.5 z-20 text-white/80">
                <span className="text-[10px] font-medium border border-white/20 rounded px-1.5 py-0.5 bg-black/40 backdrop-blur-sm flex items-center gap-1">
                   <Video className="w-2.5 h-2.5" /> News Video Generator
                </span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
