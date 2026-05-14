import { X, Check, Info } from "lucide-react";

interface PricingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PricingModal({ isOpen, onClose }: PricingModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-12 overflow-y-auto animate-in fade-in duration-300">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-md transition-opacity" 
        onClick={onClose}
      />

      {/* Modal Content */}
      <div className="relative w-full max-w-5xl bg-[#faf7ef] rounded-3xl shadow-[0_0_60px_rgba(21,17,12,0.15)] border border-[#15110c]/10 flex flex-col max-h-full overflow-y-auto overflow-x-hidden [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] text-[#15110c] mt-10 mb-10 animate-in slide-in-from-bottom-8 zoom-in-95 duration-500 ease-out">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-zinc-400 hover:text-[#15110c] transition-colors z-10"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-8 md:p-12 pb-16 flex flex-col items-center relative">
          
          {/* Header */}
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4 tracking-tight text-[#15110c]">Choose your plan</h2>
          <p className="text-zinc-600 text-center max-w-xl mb-8 font-medium">
            Replace 8+ tools with a simple AI workflow: write, edit, voice, caption, and publish in minutes.
          </p>

          {/* Trust Badge */}
          <div className="flex items-center gap-3 bg-white border border-zinc-200/80 rounded-full py-2 px-5 mb-10 shadow-sm hover:shadow transition-shadow cursor-default">
            <div className="flex -space-x-2">
              <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&q=80" alt="User" className="w-7 h-7 rounded-full border-2 border-white object-cover" />
              <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&q=80" alt="User" className="w-7 h-7 rounded-full border-2 border-white object-cover" />
              <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80" alt="User" className="w-7 h-7 rounded-full border-2 border-white object-cover" />
              <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80" alt="User" className="w-7 h-7 rounded-full border-2 border-white object-cover" />
            </div>
            <div className="flex flex-col">
              <div className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <svg key={star} className="w-3 h-3 text-[#ff5c0b] fill-[#ff5c0b]" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="text-[10px] text-zinc-700 font-bold tracking-wide">Trusted by 14,000+ creators</span>
            </div>
          </div>

          {/* Toggle */}
          <div className="flex items-center bg-[#f2ece1] rounded-full p-1.5 mb-14 border border-zinc-200/60 shadow-inner relative">
            <button className="px-8 py-2.5 rounded-full bg-[#15110c] text-sm font-bold text-white transition-all shadow-md relative z-10">
              Monthly
            </button>
            <button className="px-8 py-2.5 rounded-full text-sm font-bold text-zinc-600 hover:text-[#15110c] transition-all relative z-10">
              Annually
            </button>
          </div>

          {/* Pricing Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl items-stretch relative px-4">
            
            {/* HOBBY */}
            <div className="bg-white border border-zinc-200/80 rounded-[32px] p-8 flex flex-col hover:-translate-y-2 hover:border-zinc-300 hover:shadow-xl hover:shadow-zinc-200/50 transition-all duration-500 ease-out group">
              <h3 className="text-sm font-extrabold tracking-widest text-[#15110c] mb-6">HOBBY</h3>
              <div className="flex items-baseline mb-8">
                <span className="text-5xl font-black text-[#15110c]">$39</span>
                <span className="text-zinc-500 ml-1 font-medium">/month</span>
              </div>
              <ul className="space-y-4 mb-8 flex-1">
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#ff5c0b] shrink-0 stroke-[2.5]" />
                  <span className="text-sm text-zinc-700 font-medium">Create from text, links or recordings</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#ff5c0b] shrink-0 stroke-[2.5]" />
                  <span className="text-sm text-zinc-700 font-medium">3M+ viral videos to remix</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#ff5c0b] shrink-0 stroke-[2.5]" />
                  <span className="text-sm text-zinc-700 font-medium">Editable short-form videos</span>
                </li>
              </ul>
              <button className="w-full py-4 rounded-2xl bg-[#15110c] hover:bg-black text-white font-bold transition-all shadow-md mb-4 hover:shadow-lg active:scale-95">
                Select Plan
              </button>
              <p className="text-center text-[11px] text-zinc-500 font-medium tracking-wide">cancel anytime • 100% content ownership</p>
            </div>

            {/* GROWTH - Dark theme pop to contrast gorgeously */}
            <div className="bg-[#15110c] border-2 border-[#ff5c0b] rounded-[32px] p-8 flex flex-col relative shadow-[0_0_40px_rgba(255,92,11,0.15)] hover:shadow-[0_0_60px_rgba(255,92,11,0.25)] hover:-translate-y-2 transition-all duration-500 ease-out group z-10 scale-[1.02]">
              <div className="absolute -top-4 right-6 bg-[#ff5c0b] text-white text-xs font-extrabold px-4 py-1.5 rounded-full shadow-[0_0_15px_rgba(255,92,11,0.4)] tracking-wide">
                Best Value
              </div>
              <h3 className="text-sm font-extrabold tracking-widest text-zinc-300 mb-6">GROWTH</h3>
              <div className="flex items-baseline mb-8">
                <span className="text-3xl font-bold text-zinc-500 line-through mr-2">$99</span>
                <span className="text-5xl font-black text-white">$39</span>
                <span className="text-zinc-400 ml-1 font-medium">/month</span>
              </div>
              <ul className="space-y-4 mb-8 flex-1">
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#ff5c0b] shrink-0 stroke-[2.5]" />
                  <span className="text-sm text-zinc-200 font-medium">Latest AI video models</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#ff5c0b] shrink-0 stroke-[2.5]" />
                  <span className="text-sm text-zinc-200 font-medium flex items-center gap-1.5">100+ AI video tools <Info className="w-3.5 h-3.5 text-zinc-500" /></span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#ff5c0b] shrink-0 stroke-[2.5]" />
                  <span className="text-sm text-zinc-200 font-medium">3M+ viral videos to remix</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#ff5c0b] shrink-0 stroke-[2.5]" />
                  <span className="text-sm text-zinc-200 font-medium">70+ language voiceovers</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#ff5c0b] shrink-0 stroke-[2.5]" />
                  <span className="text-sm text-zinc-200 font-medium flex items-center gap-1.5">Hooks, scripts & rewrites <Info className="w-3.5 h-3.5 text-zinc-500" /></span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#ff5c0b] shrink-0 stroke-[2.5]" />
                  <span className="text-sm text-zinc-200 font-medium flex items-center gap-1.5">Create from text, links or recordings <Info className="w-3.5 h-3.5 text-zinc-500" /></span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#ff5c0b] shrink-0 stroke-[2.5]" />
                  <span className="text-sm text-zinc-200 font-medium">Publish to TikTok, Instagram & YouTube</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#ff5c0b] shrink-0 stroke-[2.5]" />
                  <span className="text-sm text-zinc-200 font-medium">AI avatars, face swaps & podcasts</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#ff5c0b] shrink-0 stroke-[2.5]" />
                  <span className="text-sm text-zinc-200 font-medium">Full access to API, MCP and CLI</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#ff5c0b] shrink-0 stroke-[2.5]" />
                  <span className="text-sm text-zinc-200 font-medium flex items-center gap-1.5">3 Auto-Mode Workers <Info className="w-3.5 h-3.5 text-zinc-500" /></span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#ff5c0b] shrink-0 stroke-[2.5]" />
                  <span className="text-sm text-zinc-200 font-medium">2,000 AI credits / month</span>
                </li>
              </ul>
              <button className="w-full py-4 rounded-2xl bg-[#ff5c0b] hover:bg-[#e04e07] text-white font-extrabold transition-all shadow-[0_0_20px_rgba(255,92,11,0.4)] hover:shadow-[0_0_30px_rgba(255,92,11,0.6)] hover:scale-[1.02] active:scale-95 mb-4 text-base relative overflow-hidden group">
                <div className="absolute inset-0 bg-white/20 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] skew-x-12"></div>
                Select Plan
              </button>
              <p className="text-center text-[11px] text-zinc-500 font-medium tracking-wide">cancel anytime • 100% content ownership</p>
            </div>

            {/* ULTRA */}
            <div className="bg-white border border-zinc-200/80 rounded-[32px] p-8 flex flex-col hover:-translate-y-2 hover:border-zinc-300 hover:shadow-xl hover:shadow-zinc-200/50 transition-all duration-500 ease-out group">
              <h3 className="text-sm font-extrabold tracking-widest text-[#15110c] mb-6">ULTRA</h3>
              <div className="flex items-baseline mb-8">
                <span className="text-5xl font-black text-[#15110c]">$199</span>
                <span className="text-zinc-500 ml-1 font-medium">/month</span>
              </div>
              <ul className="space-y-4 mb-8 flex-1">
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#ff5c0b] shrink-0 stroke-[2.5]" />
                  <span className="text-sm text-zinc-700 font-medium">Everything in Growth</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#ff5c0b] shrink-0 stroke-[2.5]" />
                  <span className="text-sm text-zinc-700 font-medium flex items-center gap-1.5">Create & clone voices <Info className="w-3.5 h-3.5 text-zinc-400" /></span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#ff5c0b] shrink-0 stroke-[2.5]" />
                  <span className="text-sm text-zinc-700 font-medium flex items-center gap-1.5">10 Auto-Mode Workers <Info className="w-3.5 h-3.5 text-zinc-400" /></span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#ff5c0b] shrink-0 stroke-[2.5]" />
                  <span className="text-sm text-zinc-700 font-medium">12,000 AI credits / month</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#ff5c0b] shrink-0 stroke-[2.5]" />
                  <span className="text-sm text-zinc-700 font-medium">Scale brands, niches or clients</span>
                </li>
              </ul>
              <button className="w-full py-4 rounded-2xl bg-[#15110c] hover:bg-black text-white font-bold transition-all shadow-md mb-4 mt-auto hover:shadow-lg active:scale-95">
                Select Plan
              </button>
              <p className="text-center text-[11px] text-zinc-500 font-medium tracking-wide">cancel anytime • 100% content ownership</p>
            </div>
            
          </div>

          {/* Bottom Section */}
          <div className="mt-20 w-full max-w-4xl border border-zinc-200/80 rounded-3xl bg-white/60 p-8 md:p-12 text-center flex flex-col items-center shadow-sm">
            <h3 className="text-2xl md:text-3xl font-extrabold mb-4 text-[#15110c]">Generate professional videos in minutes, not days.</h3>
            <p className="text-zinc-600 mb-8 font-medium">Save up to $3,000 per video compared to traditional production costs.</p>
            
            <div className="flex flex-wrap justify-center gap-3 mb-12">
              <div className="flex items-center gap-2 bg-white border border-zinc-200 px-4 py-2 rounded-xl text-sm text-zinc-800 font-bold shadow-sm">
                <svg className="w-4 h-4 text-[#ff5c0b]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Save 90% Time
              </div>
              <div className="flex items-center gap-2 bg-white border border-zinc-200 px-4 py-2 rounded-xl text-sm text-zinc-800 font-bold shadow-sm">
                <svg className="w-4 h-4 text-[#ff5c0b]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Save $3k per video
              </div>
              <div className="flex items-center gap-2 bg-white border border-zinc-200 px-4 py-2 rounded-xl text-sm text-zinc-800 font-bold shadow-sm">
                <Check className="w-4 h-4 text-[#ff5c0b] stroke-[2.5]" />
                Powerful Editor
              </div>
              <div className="flex items-center gap-2 bg-white border border-zinc-200 px-4 py-2 rounded-xl text-sm text-zinc-800 font-bold shadow-sm">
                <svg className="w-4 h-4 text-[#ff5c0b]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                98% Satisfaction
              </div>
            </div>

            <p className="text-sm font-bold tracking-wide text-zinc-700 mb-6">Trusted by professional creators worldwide</p>
            
            <div className="bg-white border border-zinc-200 rounded-2xl p-8 text-center max-w-2xl mb-12 shadow-md relative hover:border-zinc-300 transition-colors duration-300">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#ff5c0b] text-white text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">Testimonial</div>
              <p className="text-zinc-800 mb-6 font-semibold text-base sm:text-lg leading-relaxed">"Revid got me 3 millions views on my TikTok educational channel. Absolute game-changer for my content production."</p>
              <div className="flex items-center justify-center gap-3">
                <img src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=100&q=80" alt="Alex M." className="w-10 h-10 rounded-full border-2 border-zinc-200 object-cover" />
                <div className="text-left">
                  <p className="text-sm text-[#15110c] font-bold">Alex M.</p>
                  <p className="text-xs text-zinc-500 font-medium">Content Creator with 500K+ Followers</p>
                </div>
              </div>
            </div>

            <div className="flex -space-x-3 mb-6">
              <img src="https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=100&q=80" alt="User" className="w-12 h-12 rounded-full border-[3px] border-[#faf7ef] object-cover hover:scale-110 hover:z-10 transition-transform cursor-pointer shadow-sm" />
              <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80" alt="User" className="w-12 h-12 rounded-full border-[3px] border-[#faf7ef] object-cover hover:scale-110 hover:z-10 transition-transform cursor-pointer shadow-sm" />
              <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80" alt="User" className="w-12 h-12 rounded-full border-[3px] border-[#faf7ef] object-cover hover:scale-110 hover:z-10 transition-transform cursor-pointer shadow-sm" />
              <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&q=80" alt="User" className="w-12 h-12 rounded-full border-[3px] border-[#faf7ef] object-cover hover:scale-110 hover:z-10 transition-transform cursor-pointer shadow-sm" />
              <img src="https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?w=100&q=80" alt="User" className="w-12 h-12 rounded-full border-[3px] border-[#faf7ef] object-cover hover:scale-110 hover:z-10 transition-transform cursor-pointer shadow-sm" />
              <div className="w-12 h-12 rounded-full border-[3px] border-[#faf7ef] bg-[#ff5c0b] flex items-center justify-center hover:scale-110 hover:z-10 transition-transform cursor-pointer shadow-sm">
                <span className="text-white text-xs font-black">+14k</span>
              </div>
            </div>
            
            <p className="text-lg font-extrabold mb-2 text-[#15110c]">14,258+ users creating 10,000+ videos monthly</p>
            <p className="text-sm text-zinc-600 max-w-lg font-medium">Join creators who have increased their engagement by an average of 43% with our AI-powered videos</p>

          </div>
        </div>
      </div>
    </div>
  );
}
