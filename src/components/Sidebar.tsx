"use client";

import { 

  Home, 
  Send, 
  BarChart2, 
  LayoutGrid, 
  PlaySquare, 
  Bot, 
  UserSquare2, 
  Search, 
  ChevronDown,
  Zap,
  FileText,
  Settings,
  LogOut,
  ChevronRight,
  Link as LinkIcon
} from "lucide-react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { createClient } from "@/utils/supabase/client";
import { useState, useEffect } from "react";
import { AllToolsDrawer } from "@/components/AllToolsDrawer";
import { PricingModal } from "@/components/PricingModal";

export function Sidebar() {
  const router = useRouter();
  const pathname = usePathname();
  const supabase = createClient();
  const [isAllToolsOpen, setIsAllToolsOpen] = useState(false);
  const [isPricingModalOpen, setIsPricingModalOpen] = useState(false);

  useEffect(() => {
    const handleOpen = () => setIsAllToolsOpen(true);
    window.addEventListener("open-all-tools", handleOpen);
    return () => window.removeEventListener("open-all-tools", handleOpen);
  }, []);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.push("/");
  };

  return (
    <>
      <div className="w-64 border-r border-[#15110c]/10 bg-[#faf7ef] h-screen flex flex-col justify-between sticky top-0 text-sm overflow-y-auto">
      <div>
        {/* Logo */}
        <div className="flex items-center gap-2 p-6">
          <div className="w-6 h-6 rounded-md border-2 border-[#ff5c0b] flex items-center justify-center relative shadow-sm">
            <div className="w-2.5 h-2.5 rounded-full border border-[#15110c] flex items-center justify-center">
              <div className="w-1 h-1 bg-[#15110c] rounded-full"></div>
            </div>
          </div>
          <span className="text-xl font-extrabold tracking-tight text-[#15110c]">revid.ai</span>
        </div>

        {/* Primary Action Button */}
        <div className="px-4 mb-6">
          <button onClick={() => router.push('/dashboard/create')} className="w-full bg-[#15110c] hover:bg-black text-white flex items-center justify-center gap-2 py-2.5 rounded-xl font-bold text-sm transition-all shadow-sm active:scale-95">
            <span className="text-[#ff5c0b] font-black text-base">+</span> Create New Video
          </button>
        </div>

        {/* Navigation */}
        <nav className="px-3 space-y-1">
          <Link href="/dashboard" className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all ${pathname === '/dashboard' ? 'bg-[#ff5c0b]/10 text-[#ff5c0b] font-bold shadow-sm' : 'text-zinc-600 hover:text-[#15110c] hover:bg-[#15110c]/5'}`}>
            <Home className="w-4 h-4" strokeWidth={pathname === '/dashboard' ? 2.5 : 1.5} />
            <span>Home</span>
          </Link>
          <Link href="/dashboard/publish" className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all ${pathname === '/dashboard/publish' ? 'bg-[#ff5c0b]/10 text-[#ff5c0b] font-bold shadow-sm' : 'text-zinc-600 hover:text-[#15110c] hover:bg-[#15110c]/5'}`}>
            <Send className="w-4 h-4" strokeWidth={pathname === '/dashboard/publish' ? 2.5 : 1.5} />
            <span>Publish</span>
          </Link>
          <Link href="/dashboard/stats" className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all ${pathname === '/dashboard/stats' ? 'bg-[#ff5c0b]/10 text-[#ff5c0b] font-bold shadow-sm' : 'text-zinc-600 hover:text-[#15110c] hover:bg-[#15110c]/5'}`}>
            <BarChart2 className="w-4 h-4" strokeWidth={pathname === '/dashboard/stats' ? 2.5 : 1.5} />
            <span>Stats</span>
          </Link>
          <button onClick={() => setIsAllToolsOpen(true)} className="w-full flex items-center gap-3 px-3 py-2.5 text-zinc-600 hover:text-[#15110c] hover:bg-[#15110c]/5 rounded-xl transition-all">
            <LayoutGrid className="w-4 h-4" />
            <span>All tools</span>
          </button>

          {/* Section: CREATION */}
          <div className="pt-6 pb-2 px-3 text-xs font-extrabold text-zinc-400 tracking-wider">
            CREATION
          </div>
          <Link href="/dashboard/videos" className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all ${pathname === '/dashboard/videos' ? 'bg-[#ff5c0b]/10 text-[#ff5c0b] font-bold shadow-sm' : 'text-zinc-600 hover:text-[#15110c] hover:bg-[#15110c]/5'}`}>
            <PlaySquare className="w-4 h-4" strokeWidth={pathname === '/dashboard/videos' ? 2.5 : 1.5} />
            <span>Videos</span>
          </Link>
          <Link href="/dashboard/auto-mode" className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all ${pathname === '/dashboard/auto-mode' ? 'bg-[#ff5c0b]/10 text-[#ff5c0b] font-bold shadow-sm' : 'text-zinc-600 hover:text-[#15110c] hover:bg-[#15110c]/5'}`}>
            <Bot className="w-4 h-4" strokeWidth={pathname === '/dashboard/auto-mode' ? 2.5 : 1.5} />
            <span>Auto-Mode</span>
          </Link>
          <Link href="/dashboard/ai-characters" className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all ${pathname === '/dashboard/ai-characters' ? 'bg-[#ff5c0b]/10 text-[#ff5c0b] font-bold shadow-sm' : 'text-zinc-600 hover:text-[#15110c] hover:bg-[#15110c]/5'}`}>
            <UserSquare2 className="w-4 h-4" strokeWidth={pathname === '/dashboard/ai-characters' ? 2.5 : 1.5} />
            <span>AI Characters</span>
          </Link>

          {/* Section: INSPIRATION */}
          <div className="pt-6 pb-2 px-3 text-xs font-extrabold text-zinc-400 tracking-wider">
            INSPIRATION
          </div>
          <Link href="/dashboard/repurpose" className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all ${pathname === '/dashboard/repurpose' ? 'bg-[#ff5c0b]/10 text-[#ff5c0b] font-bold shadow-sm' : 'text-zinc-600 hover:text-[#15110c] hover:bg-[#15110c]/5'}`}>
            <Search className="w-4 h-4" strokeWidth={pathname === '/dashboard/repurpose' ? 2.5 : 1.5} />
            <span>Repurpose</span>
          </Link>

          {/* Section: MORE */}
          <div className="pt-6 pb-2 px-3 text-xs font-extrabold text-zinc-400 tracking-wider">
            MORE
            <ChevronDown className="w-3.5 h-3.5 inline-block ml-1 opacity-50" />
          </div>
        </nav>
      </div>

      {/* Footer / User Profile */}
      <div className="p-4 space-y-4">
        {/* Upgrade Now Button */}
        <button onClick={() => setIsPricingModalOpen(true)} className="w-full bg-[#ff5c0b] hover:bg-[#e04e07] text-white flex items-center justify-center gap-2 py-2.5 rounded-xl shadow-[0_4px_15px_rgba(255,92,11,0.25)] font-extrabold text-sm transition-all active:scale-95 relative overflow-hidden group">
          <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <Zap className="w-4 h-4 fill-current text-white" />
          <span className="relative z-10">Upgrade Now</span>
        </button>

        {/* Links */}
        <div className="flex items-center justify-between px-2 text-xs text-zinc-500 font-semibold">
          <a href="#" className="flex items-center gap-1.5 hover:text-[#15110c] transition-colors">
            <FileText className="w-3.5 h-3.5" /> API
          </a>
          <a href="#" className="flex items-center gap-1.5 hover:text-[#15110c] transition-colors">
            <LinkIcon className="w-3.5 h-3.5" /> Affiliate
          </a>
          <a href="#" className="flex items-center gap-1.5 hover:text-[#15110c] transition-colors">
            <Settings className="w-3.5 h-3.5" /> Settings
          </a>
        </div>

        {/* User Card */}
        <div onClick={handleSignOut} className="border border-[#15110c]/10 rounded-xl p-3 bg-white/60 hover:bg-white shadow-sm transition-all cursor-pointer">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 bg-[#ff5c0b]/10 rounded-full flex items-center justify-center text-[#ff5c0b] font-bold">
                <UserSquare2 className="w-4 h-4" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-extrabold text-[#15110c]">Personal</span>
                <span className="text-[10px] text-zinc-500 truncate w-24 font-medium">elyassinlsafouat...</span>
              </div>
            </div>
            <div className="text-zinc-400 flex flex-col gap-1 items-end">
              <div className="flex -space-y-1 flex-col items-center">
                 <ChevronRight className="w-3.5 h-3.5 -rotate-90 stroke-[2.5]" />
                 <ChevronRight className="w-3.5 h-3.5 -rotate-90 opacity-50 stroke-[2.5]" />
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between pt-2 border-t border-zinc-200/60">
            <span className="text-xs text-zinc-600 font-bold flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#ff5c0b]"></span>
              Credits: 70
            </span>
            <LogOut className="w-3.5 h-3.5 text-zinc-400 hover:text-[#ff5c0b] transition-colors" />
          </div>
        </div>
      </div>
      </div>
      
      <AllToolsDrawer isOpen={isAllToolsOpen} onClose={() => setIsAllToolsOpen(false)} />
      <PricingModal isOpen={isPricingModalOpen} onClose={() => setIsPricingModalOpen(false)} />
    </>
  );
}
