"use client";

import { useEffect } from "react";
import { 
  X, 
  Search, 
  LayoutGrid, 
  Type, 
  Film, 
  Clapperboard, 
  Video, 
  PlaySquare,
  Music,
  AudioLines,
  Radio,
  Volume2,
  CheckCircle2
} from "lucide-react";

interface AllToolsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AllToolsDrawer({ isOpen, onClose }: AllToolsDrawerProps) {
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
        className={`absolute inset-y-0 right-0 w-full md:w-[85%] lg:w-[70%] max-w-[1000px] bg-white shadow-2xl flex flex-col transform transition-transform duration-300 ease-in-out pointer-events-auto ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header Section */}
        <div className="p-6 md:p-8 border-b border-gray-100 shrink-0">
          <div className="flex items-start justify-between mb-6">
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center text-emerald-500 border border-green-100">
                  <LayoutGrid className="w-5 h-5" />
                </div>
                <h2 className="text-xl font-bold text-gray-900">All tools</h2>
              </div>
              <p className="text-sm text-gray-500 mt-2">Search by goal, input, or format.</p>
            </div>

            <div className="flex items-center gap-4">
              <div className="relative hidden md:block w-[300px]">
                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input 
                  type="text" 
                  placeholder="Search tools..." 
                  className="w-full pl-9 pr-4 py-2 bg-white border border-gray-200 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-gray-200 shadow-sm"
                />
              </div>
              <button 
                onClick={onClose}
                className="text-gray-400 hover:text-gray-600 transition-colors p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="md:hidden relative mb-6">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input 
              type="text" 
              placeholder="Search tools..." 
              className="w-full pl-9 pr-4 py-2 bg-white border border-gray-200 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-gray-200 shadow-sm"
            />
          </div>

          {/* Categories */}
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            <button className="px-4 py-1.5 bg-[#0a0f1c] text-white rounded-full text-sm font-semibold whitespace-nowrap flex items-center gap-1.5 shadow-sm">
              All <span className="text-[10px] bg-white/20 px-1.5 py-0.5 rounded-md font-medium">151</span>
            </button>
            <button className="px-4 py-1.5 bg-white border border-gray-200 text-gray-600 hover:bg-gray-50 rounded-full text-sm font-medium whitespace-nowrap flex items-center gap-1.5 transition-colors">
              Creation <span className="text-[10px] bg-gray-100 px-1.5 py-0.5 rounded-md font-medium">30</span>
            </button>
            <button className="px-4 py-1.5 bg-white border border-gray-200 text-gray-600 hover:bg-gray-50 rounded-full text-sm font-medium whitespace-nowrap flex items-center gap-1.5 transition-colors">
              Music <span className="text-[10px] bg-gray-100 px-1.5 py-0.5 rounded-md font-medium">22</span>
            </button>
            <button className="px-4 py-1.5 bg-white border border-gray-200 text-gray-600 hover:bg-gray-50 rounded-full text-sm font-medium whitespace-nowrap flex items-center gap-1.5 transition-colors">
              Social <span className="text-[10px] bg-gray-100 px-1.5 py-0.5 rounded-md font-medium">18</span>
            </button>
            <button className="px-4 py-1.5 bg-white border border-gray-200 text-gray-600 hover:bg-gray-50 rounded-full text-sm font-medium whitespace-nowrap flex items-center gap-1.5 transition-colors">
              Editing <span className="text-[10px] bg-gray-100 px-1.5 py-0.5 rounded-md font-medium">13</span>
            </button>
            <button className="px-4 py-1.5 bg-white border border-gray-200 text-gray-600 hover:bg-gray-50 rounded-full text-sm font-medium whitespace-nowrap flex items-center gap-1.5 transition-colors">
              Avatars <span className="text-[10px] bg-gray-100 px-1.5 py-0.5 rounded-md font-medium">7</span>
            </button>
            <button className="px-4 py-1.5 bg-white border border-gray-200 text-gray-600 hover:bg-gray-50 rounded-full text-sm font-medium whitespace-nowrap flex items-center gap-1.5 transition-colors">
              Audio <span className="text-[10px] bg-gray-100 px-1.5 py-0.5 rounded-md font-medium">3</span>
            </button>
            <button className="px-4 py-1.5 bg-white border border-gray-200 text-gray-600 hover:bg-gray-50 rounded-full text-sm font-medium whitespace-nowrap flex items-center gap-1.5 transition-colors">
              Marketing <span className="text-[10px] bg-gray-100 px-1.5 py-0.5 rounded-md font-medium">13</span>
            </button>
            <button className="px-4 py-1.5 bg-white border border-gray-200 text-gray-600 hover:bg-gray-50 rounded-full text-sm font-medium whitespace-nowrap flex items-center gap-1.5 transition-colors">
              Education <span className="text-[10px] bg-gray-100 px-1.5 py-0.5 rounded-md font-medium">4</span>
            </button>
          </div>

          <div className="mt-4 text-xs font-semibold text-gray-400 flex items-center gap-1.5">
            Showing 151 tools <span className="w-1 h-1 bg-gray-300 rounded-full mx-1"></span> <span className="text-emerald-500">Current: Prompt to Video</span>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8">
          
          {/* CREATION SECTION */}
          <div className="mb-10">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-[10px] font-bold text-gray-400 tracking-wider uppercase mb-1">Creation</h3>
                <p className="text-sm font-semibold text-gray-500">Start from prompts, scripts, articles, or raw ideas.</p>
              </div>
              <div className="text-[10px] font-bold bg-gray-100 text-gray-600 px-2 py-1 rounded-md">5 tools</div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {/* Tool 1 (Current) */}
              <div className="bg-emerald-50/20 border-2 border-emerald-400 rounded-2xl p-5 shadow-sm cursor-pointer relative overflow-hidden transition-all hover:shadow-md">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-emerald-100/50 flex items-center justify-center text-emerald-500 shrink-0 border border-emerald-200">
                    <Type className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-bold text-gray-900 text-sm">Prompt to Video</h4>
                      <span className="text-[9px] bg-emerald-100 text-emerald-700 px-1.5 py-0.5 rounded uppercase font-bold tracking-wider">Current</span>
                    </div>
                    <p className="text-xs text-gray-500 leading-relaxed font-medium line-clamp-2">
                      Generate unique videos directly from text prompts. Describe your vision...
                    </p>
                  </div>
                </div>
                <div className="mt-4 pt-3 border-t border-emerald-100 flex items-center justify-between">
                  <div className="text-[10px] font-bold text-gray-400">Creation</div>
                  <div className="text-xs font-bold text-emerald-600 flex items-center gap-1.5">
                    Selected <CheckCircle2 className="w-4 h-4" />
                  </div>
                </div>
              </div>

              {/* Tool 2 */}
              <div className="bg-white border border-gray-200 hover:border-gray-300 rounded-2xl p-5 shadow-sm cursor-pointer transition-all hover:shadow-md">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center text-gray-500 shrink-0 border border-gray-100">
                    <Film className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm mb-1">AI Movie Maker</h4>
                    <p className="text-xs text-gray-500 leading-relaxed font-medium line-clamp-2">
                      Craft studio-quality AI videos from text or URLs in minutes. Bring your...
                    </p>
                  </div>
                </div>
                <div className="mt-4 pt-3 border-t border-gray-100 flex items-center gap-3">
                  <div className="text-[10px] font-bold text-gray-400">Creation</div>
                  <div className="text-xs font-bold text-gray-600">Use this tool</div>
                </div>
              </div>

              {/* Tool 3 */}
              <div className="bg-white border border-gray-200 hover:border-gray-300 rounded-2xl p-5 shadow-sm cursor-pointer transition-all hover:shadow-md">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center text-gray-500 shrink-0 border border-gray-100">
                    <Clapperboard className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm mb-1">Cinematic Videos</h4>
                    <p className="text-xs text-gray-500 leading-relaxed font-medium line-clamp-2">
                      Create a no-caption stunning Cinematic Videos in minutes. Input...
                    </p>
                  </div>
                </div>
                <div className="mt-4 pt-3 border-t border-gray-100 flex items-center gap-3">
                  <div className="text-[10px] font-bold text-gray-400">Creation</div>
                  <div className="text-xs font-bold text-gray-600">Use this tool</div>
                </div>
              </div>

              {/* Tool 4 */}
              <div className="bg-white border border-gray-200 hover:border-gray-300 rounded-2xl p-5 shadow-sm cursor-pointer transition-all hover:shadow-md">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center text-gray-500 shrink-0 border border-gray-100">
                    <PlaySquare className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm mb-1">Sora 2 (Physics & Audio Sync)</h4>
                    <p className="text-xs text-gray-500 leading-relaxed font-medium line-clamp-2">
                      Create stunning AI videos with Sora 2 online. Generate videos featuring...
                    </p>
                  </div>
                </div>
                <div className="mt-4 pt-3 border-t border-gray-100 flex items-center gap-3">
                  <div className="text-[10px] font-bold text-gray-400">Creation</div>
                  <div className="text-xs font-bold text-gray-600">Use this tool</div>
                </div>
              </div>

              {/* Tool 5 */}
              <div className="bg-white border border-gray-200 hover:border-gray-300 rounded-2xl p-5 shadow-sm cursor-pointer transition-all hover:shadow-md">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center text-gray-500 shrink-0 border border-gray-100">
                    <Video className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm mb-1">Veo3 (ASMR, Interview...)</h4>
                    <p className="text-xs text-gray-500 leading-relaxed font-medium line-clamp-2">
                      Generate ASMR videos, street interviews, product showcases,...
                    </p>
                  </div>
                </div>
                <div className="mt-4 pt-3 border-t border-gray-100 flex items-center gap-3">
                  <div className="text-[10px] font-bold text-gray-400">Creation</div>
                  <div className="text-xs font-bold text-gray-600">Use this tool</div>
                </div>
              </div>

            </div>
          </div>

          {/* MUSIC SECTION */}
          <div className="mb-10">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-[10px] font-bold text-gray-400 tracking-wider uppercase mb-1">Music</h3>
                <p className="text-sm font-semibold text-gray-500">Build beat-synced music videos for every genre.</p>
              </div>
              <div className="text-[10px] font-bold bg-gray-100 text-gray-600 px-2 py-1 rounded-md">4 tools</div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {/* Tool 1 */}
              <div className="bg-white border border-gray-200 hover:border-gray-300 rounded-2xl p-5 shadow-sm cursor-pointer transition-all hover:shadow-md">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center text-gray-500 shrink-0 border border-gray-100">
                    <Music className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm mb-1">Music to Video</h4>
                    <p className="text-xs text-gray-500 leading-relaxed font-medium line-clamp-2">
                      Turn any song into a professional music video instantly with our AI...
                    </p>
                  </div>
                </div>
                <div className="mt-4 pt-3 border-t border-gray-100 flex items-center gap-3">
                  <div className="text-[10px] font-bold text-gray-400">Music</div>
                  <div className="text-xs font-bold text-gray-600">Use this tool</div>
                </div>
              </div>

              {/* Tool 2 */}
              <div className="bg-white border border-gray-200 hover:border-gray-300 rounded-2xl p-5 shadow-sm cursor-pointer transition-all hover:shadow-md">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center text-gray-500 shrink-0 border border-gray-100">
                    <AudioLines className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-bold text-gray-900 text-sm">Lyrics to Music Video</h4>
                      <span className="text-[9px] bg-blue-100/50 text-blue-600 border border-blue-200 px-1.5 py-0.5 rounded uppercase font-bold tracking-wider">New</span>
                    </div>
                    <p className="text-xs text-gray-500 leading-relaxed font-medium line-clamp-2">
                      Generate a complete lyrics video with AI. Paste your lyrics and watch as AI...
                    </p>
                  </div>
                </div>
                <div className="mt-4 pt-3 border-t border-gray-100 flex items-center gap-3">
                  <div className="text-[10px] font-bold text-gray-400">Music</div>
                  <div className="text-xs font-bold text-gray-600">Use this tool</div>
                </div>
              </div>

              {/* Tool 3 */}
              <div className="bg-white border border-gray-200 hover:border-gray-300 rounded-2xl p-5 shadow-sm cursor-pointer transition-all hover:shadow-md">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center text-gray-500 shrink-0 border border-gray-100">
                    <Radio className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm mb-1">Animated Lyrics Video</h4>
                    <p className="text-xs text-gray-500 leading-relaxed font-medium line-clamp-2">
                      Turn your song into an animated lyric video instantly. Drop in your audio...
                    </p>
                  </div>
                </div>
                <div className="mt-4 pt-3 border-t border-gray-100 flex items-center gap-3">
                  <div className="text-[10px] font-bold text-gray-400">Music</div>
                  <div className="text-xs font-bold text-gray-600">Use this tool</div>
                </div>
              </div>

              {/* Tool 4 */}
              <div className="bg-white border border-gray-200 hover:border-gray-300 rounded-2xl p-5 shadow-sm cursor-pointer transition-all hover:shadow-md">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center text-gray-500 shrink-0 border border-gray-100">
                    <Volume2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm mb-1">Instrumental Music Visualizer</h4>
                    <p className="text-xs text-gray-500 leading-relaxed font-medium line-clamp-2">
                      Generate a stunning AI video from instrumental music! The AI will...
                    </p>
                  </div>
                </div>
                <div className="mt-4 pt-3 border-t border-gray-100 flex items-center gap-3">
                  <div className="text-[10px] font-bold text-gray-400">Music</div>
                  <div className="text-xs font-bold text-gray-600">Use this tool</div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
