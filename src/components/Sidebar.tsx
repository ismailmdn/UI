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
  Link,
  Settings,
  LogOut,
  ChevronRight
} from "lucide-react";
import Image from "next/image";
import { createClient } from "@/utils/supabase/client";
import { useRouter } from "next/navigation";

export function Sidebar() {
  const router = useRouter();
  const supabase = createClient();

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.push("/");
  };

  return (
    <div className="w-64 border-r border-gray-200 bg-white h-screen flex flex-col justify-between sticky top-0 text-sm overflow-y-auto">
      <div>
        {/* Logo */}
        <div className="flex items-center gap-2 p-6">
          <div className="w-6 h-6 rounded-md border-2 border-green-400 flex items-center justify-center relative">
            <div className="w-2.5 h-2.5 rounded-full border border-black flex items-center justify-center">
              <div className="w-1 h-1 bg-black rounded-full"></div>
            </div>
          </div>
          <span className="text-xl font-bold tracking-tight">revid.ai</span>
        </div>

        {/* Primary Action Button */}
        <div className="px-4 mb-6">
          <button className="w-full bg-[#0d1321] hover:bg-gray-900 text-white flex items-center justify-center gap-2 py-2 rounded-lg font-medium text-sm transition-colors">
            <span>+</span> Create New Video
          </button>
        </div>

        {/* Navigation */}
        <nav className="px-3 space-y-0.5">
          <a href="#" className="flex items-center gap-3 px-3 py-2 bg-gray-100 rounded-lg text-gray-900 font-medium">
            <Home className="w-4 h-4" strokeWidth={2} />
            <span>Home</span>
          </a>
          <a href="#" className="flex items-center gap-3 px-3 py-2 text-gray-500 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors">
            <Send className="w-4 h-4" />
            <span>Publish</span>
          </a>
          <a href="#" className="flex items-center gap-3 px-3 py-2 text-gray-500 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors">
            <BarChart2 className="w-4 h-4" />
            <span>Stats</span>
          </a>
          <a href="#" className="flex items-center gap-3 px-3 py-2 text-gray-500 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors">
            <LayoutGrid className="w-4 h-4" />
            <span>All tools</span>
          </a>

          {/* Section: CREATION */}
          <div className="pt-6 pb-2 px-3 text-xs font-semibold text-gray-400 tracking-wider">
            CREATION
          </div>
          <a href="#" className="flex items-center gap-3 px-3 py-2 text-gray-500 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors">
            <PlaySquare className="w-4 h-4" />
            <span>Videos</span>
          </a>
          <a href="#" className="flex items-center gap-3 px-3 py-2 text-gray-500 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors">
            <Bot className="w-4 h-4" />
            <span>Auto-Mode</span>
          </a>
          <a href="#" className="flex items-center gap-3 px-3 py-2 text-gray-500 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors">
            <UserSquare2 className="w-4 h-4" />
            <span>AI Characters</span>
          </a>

          {/* Section: INSPIRATION */}
          <div className="pt-6 pb-2 px-3 text-xs font-semibold text-gray-400 tracking-wider">
            INSPIRATION
          </div>
          <a href="#" className="flex items-center gap-3 px-3 py-2 text-gray-500 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors">
            <Search className="w-4 h-4" />
            <span>Repurpose</span>
          </a>

          {/* Section: MORE */}
          <div className="pt-6 pb-2 px-3 text-xs font-semibold text-gray-400 tracking-wider">
            MORE
            <ChevronDown className="w-3.5 h-3.5 inline-block ml-1 opacity-50" />
          </div>
        </nav>
      </div>

      {/* Footer / User Profile */}
      <div className="p-4 space-y-4">
        {/* Upgrade Now Button */}
        <button className="w-full bg-[#0d1321] hover:bg-gray-900 text-white flex items-center justify-center gap-2 py-2 rounded-xl shadow-[0_0_15px_rgba(0,0,0,0.2)] font-medium text-sm transition-colors relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-blue-500/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <Zap className="w-4 h-4 fill-current text-purple-400" />
          <span className="relative z-10">Upgrade Now</span>
        </button>

        {/* Links */}
        <div className="flex items-center justify-between px-2 text-xs text-gray-500 font-medium">
          <a href="#" className="flex items-center gap-1.5 hover:text-gray-900 transition-colors">
            <FileText className="w-3.5 h-3.5" /> API
          </a>
          <a href="#" className="flex items-center gap-1.5 hover:text-gray-900 transition-colors">
            <Link className="w-3.5 h-3.5" /> Affiliate
          </a>
          <a href="#" className="flex items-center gap-1.5 hover:text-gray-900 transition-colors">
            <Settings className="w-3.5 h-3.5" /> Settings
          </a>
        </div>

        {/* User Card */}
        <div onClick={handleSignOut} className="border border-gray-200 rounded-xl p-3 bg-white hover:bg-gray-50 transition-colors cursor-pointer">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 bg-gray-100 rounded-full flex items-center justify-center text-gray-500">
                <UserSquare2 className="w-4 h-4" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-semibold text-gray-900">Personal</span>
                <span className="text-[10px] text-gray-500 truncate w-24">elyassinlsafouat2...</span>
              </div>
            </div>
            <div className="text-gray-400 flex flex-col gap-1 items-end">
              <div className="flex -space-y-1 flex-col items-center">
                 <ChevronRight className="w-3.5 h-3.5 -rotate-90" />
                 <ChevronRight className="w-3.5 h-3.5 -rotate-90 opacity-50" />
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between pt-2 border-t border-gray-100">
            <span className="text-xs text-gray-500 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-yellow-400"></span>
              Credits: 70
            </span>
            <LogOut className="w-3.5 h-3.5 text-gray-400" />
          </div>
        </div>
      </div>
    </div>
  );
}
