"use client";

import { useState } from "react";
import { 
  X, Code, Search, Sparkles, Upload, 
  Play, Music, ChevronDown, 
  CheckCircle2, Type, LayoutGrid, FileText, 
  Bot, Camera, VolumeX, UserSquare2, ChevronRight
} from "lucide-react";
import Image from "next/image";

export default function CreateVideoPage() {
  const [duration, setDuration] = useState(30);
  const [isAuto, setIsAuto] = useState(true);
  
  return (
    <div className="p-6 md:p-10 max-w-[1400px] mx-auto text-gray-800">
      {/* Top Banner */}
      <div className="bg-white border border-gray-200 rounded-2xl p-6 mb-8 relative shadow-[0_2px_10px_rgba(0,0,0,0.02)]">
        <button className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
          <X className="w-5 h-5" />
        </button>
        <h2 className="text-lg font-bold mb-1">Your first steps on revid.ai</h2>
        <p className="text-sm text-gray-500 mb-6">Complete these missions to get familiar with the platform and earn free credits.</p>
        
        <div className="flex items-center gap-4 relative overflow-x-auto pb-4 pt-2">
          {/* Progress Line */}
          <div className="absolute left-[80px] top-[45%] -translate-y-1/2 w-[200px] h-0.5 bg-gray-100 -z-10 hidden md:block"></div>
          
          {/* Step 1 */}
          <div className="flex flex-col relative shrink-0">
            <div className="bg-green-50 border border-green-200 rounded-xl p-4 pr-12 relative min-w-[240px]">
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

      {/* Main Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div className="flex items-center gap-4">
          <h1 className="text-2xl font-bold">Create a new video</h1>
          <button className="flex items-center gap-1.5 px-3 py-1.5 border border-gray-200 rounded-md text-xs font-semibold text-gray-600 hover:bg-gray-50 bg-white shadow-sm transition-colors">
            <Code className="w-3.5 h-3.5" />
            See API Code
          </button>
        </div>
        <div className="flex items-center bg-gray-100/80 p-1 rounded-lg border border-gray-200/50 self-start md:self-auto">
          <button className="px-4 py-1.5 bg-white shadow-sm rounded-md text-sm font-semibold flex items-center gap-2">
            Guided <span className="bg-indigo-950 text-white text-[9px] px-1.5 py-0.5 rounded-full uppercase tracking-wider font-bold">New</span>
          </button>
          <button className="px-4 py-1.5 text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors">
            Advanced setup
          </button>
        </div>
      </div>

      <p className="text-gray-500 text-sm mb-6 font-medium">Select a tool and pick your options to create your video.</p>

      {/* Tools Nav */}
      <div className="flex items-center gap-2 mb-8 overflow-x-auto pb-2 scrollbar-hide">
        <button className="flex items-center gap-2 px-4 py-2 bg-white border-2 border-emerald-400 text-emerald-600 rounded-lg text-sm font-semibold shrink-0 shadow-sm">
          <Type className="w-4 h-4" />
          Prompt to Video
        </button>
        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-600 rounded-lg text-sm font-medium shrink-0 hover:bg-gray-50 transition-colors">
          <FileText className="w-4 h-4" />
          Script to Video
        </button>
        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-600 rounded-lg text-sm font-medium shrink-0 hover:bg-gray-50 transition-colors">
          <Music className="w-4 h-4" />
          Music to Video
        </button>
        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-600 rounded-lg text-sm font-medium shrink-0 hover:bg-gray-50 transition-colors">
          <Bot className="w-4 h-4" />
          Talking Avatar
        </button>
        <button onClick={() => window.dispatchEvent(new Event("open-all-tools"))} className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-600 rounded-lg text-sm font-medium shrink-0 hover:bg-gray-50 transition-colors">
          Browse all tools <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Form Area */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Tool Description */}
          <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-[0_4px_20px_rgb(0,0,0,0.03)]">
            <div className="flex items-center gap-3 mb-2">
              <Type className="w-5 h-5 text-emerald-500" strokeWidth={2.5} />
              <h2 className="text-lg font-bold text-gray-800">Prompt to Video</h2>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              Generate unique videos directly from text prompts. Describe your vision, and let our AI handle the visuals, sound, and animation.
            </p>
          </div>

          {/* Prompt Input Area */}
          <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-[0_4px_20px_rgb(0,0,0,0.03)]">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-[15px] font-bold text-gray-900 mb-1">Your video prompt</h3>
                <p className="text-xs text-gray-400 flex items-center gap-1 font-medium">
                  💡 Use natural language to describe what you want to see in the video. AI will generate a script based on your prompt.
                </p>
              </div>
              <button className="bg-[#0a0f1c] hover:bg-black text-white text-xs font-semibold px-4 py-2 rounded-lg shadow-[0_0_15px_rgba(168,85,247,0.3)] transition-all hover:shadow-[0_0_20px_rgba(168,85,247,0.5)] whitespace-nowrap">
                Prompt Generator
              </button>
            </div>

            <div className="relative mb-8">
              <textarea 
                className="w-full h-48 bg-white border border-gray-200 rounded-xl p-4 pb-14 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-400 placeholder:text-gray-300 font-medium text-gray-700"
                placeholder={`Create a video about sustainable living tips.\n\nFeature a young female character.\n\nEach scene should have a different background. Use a modern sans-serif font and vibrant nature visuals.\n\nAdd a call to action at the end.`}
              ></textarea>
              <div className="absolute bottom-4 right-4 flex items-center gap-2">
                <button className="flex items-center gap-1.5 px-3 py-1.5 border border-gray-200 bg-white rounded-md text-xs font-medium text-gray-400 hover:text-gray-700 hover:border-gray-300 transition-colors">
                  <Upload className="w-3.5 h-3.5" /> Upload
                </button>
                <button className="flex items-center gap-1.5 px-3 py-1.5 border border-gray-200 bg-white rounded-md text-xs font-medium text-gray-400 hover:text-gray-700 hover:border-gray-300 transition-colors">
                  <Search className="w-3.5 h-3.5" /> Search
                </button>
                <button className="px-3 py-1.5 border border-gray-200 bg-white rounded-md text-xs font-medium text-gray-600 hover:bg-gray-50 hover:border-gray-300 transition-colors">
                  Examples
                </button>
              </div>
            </div>

            {/* Target Duration */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <div className="text-sm font-bold text-gray-900 mb-0.5">Target Duration: {duration}s</div>
                  <div className="text-xs text-gray-400 font-medium">Set the approximate length of the generated video.</div>
                </div>
                <div className="flex bg-gray-100 p-1 rounded-lg border border-gray-200/50">
                  <button onClick={() => setIsAuto(true)} className={`px-4 py-1.5 text-xs font-bold rounded-md transition-all ${isAuto ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500 hover:text-gray-700'}`}>Auto</button>
                  <button onClick={() => setIsAuto(false)} className={`px-4 py-1.5 text-xs font-bold rounded-md transition-all ${!isAuto ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500 hover:text-gray-700'}`}>Manual</button>
                </div>
              </div>
              
              {!isAuto && (
                <div className="flex items-center gap-4 py-2">
                  <div className="flex-1">
                    <input 
                      type="range" 
                      min="5" 
                      max="60" 
                      value={duration} 
                      onChange={(e) => setDuration(Number(e.target.value))}
                      className="w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-gray-800"
                    />
                  </div>
                  <span className="text-sm font-bold text-gray-900 w-8 text-right">{duration}s</span>
                </div>
              )}
              {isAuto && (
                <div className="h-1 bg-gray-200 rounded-full w-full relative">
                  <div className="absolute left-0 top-0 h-full w-[30%] bg-emerald-400 rounded-full"></div>
                  <div className="absolute left-[30%] top-1/2 -translate-y-1/2 w-4 h-4 bg-white border-2 border-emerald-500 rounded-full shadow-sm"></div>
                </div>
              )}
            </div>
          </div>

          {/* Customize Options */}
          <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-[0_4px_20px_rgb(0,0,0,0.03)]">
            <h3 className="text-lg font-bold text-gray-900 mb-6 border-b border-gray-100 pb-4">Customize options</h3>
            
            {/* Media Type */}
            <div className="mb-8">
              <div className="mb-4">
                <div className="text-sm font-bold text-gray-900 mb-0.5">Choose media type</div>
                <div className="text-xs text-gray-400 font-medium">Choose what media will be used to illustrate the video</div>
              </div>
              <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
                {/* AI Video Card */}
                <div className="w-[160px] shrink-0 rounded-xl border border-gray-200 overflow-hidden opacity-40 cursor-not-allowed bg-gray-50">
                  <div className="h-[80px] bg-gray-200 relative">
                    <img src="https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?w=500&q=80" alt="AI Video" className="w-full h-full object-cover mix-blend-luminosity opacity-80" />
                  </div>
                  <div className="p-3">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-gray-700 mb-1">
                      <Bot className="w-3.5 h-3.5" /> AI video
                    </div>
                    <div className="text-[10px] text-gray-400 leading-snug">Generate unique video clips using AI</div>
                  </div>
                </div>

                {/* Moving AI Images Card (Selected) */}
                <div className="w-[160px] shrink-0 rounded-xl border-2 border-emerald-400 overflow-hidden shadow-sm cursor-pointer relative bg-white">
                  <div className="h-[80px] relative">
                    <img src="https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=500&q=80" alt="Moving AI Images" className="w-full h-full object-cover" />
                  </div>
                  <div className="p-3 bg-emerald-50/30">
                    <div className="text-xs font-bold text-gray-900 mb-1">Moving AI images</div>
                    <div className="text-[10px] text-gray-500 leading-snug">AI-generated images with motion effects</div>
                  </div>
                </div>

                {/* Stock Videos */}
                <div className="w-[160px] shrink-0 rounded-xl border border-gray-200 overflow-hidden cursor-pointer hover:border-gray-300 transition-colors bg-white">
                  <div className="h-[80px] bg-gray-100 relative">
                     <img src="https://images.unsplash.com/photo-1518131672697-611eb14bf8fa?w=500&q=80" alt="Stock Videos" className="w-full h-full object-cover" />
                  </div>
                  <div className="p-3">
                    <div className="text-xs font-bold text-gray-900 mb-1">Stock videos</div>
                    <div className="text-[10px] text-gray-500 leading-snug">High-quality stock footage for your videos</div>
                  </div>
                </div>

                {/* Your Own Media */}
                <div className="w-[160px] shrink-0 rounded-xl border border-gray-200 overflow-hidden cursor-pointer hover:border-gray-300 transition-colors bg-white">
                  <div className="h-[80px] bg-gray-100 relative">
                     <img src="https://images.unsplash.com/photo-1542204165-65bf26472b9b?w=500&q=80" alt="Your Own Media" className="w-full h-full object-cover" />
                  </div>
                  <div className="p-3">
                    <div className="text-xs font-bold text-gray-900 mb-1">Your own media</div>
                    <div className="text-[10px] text-gray-500 leading-snug">Will select the best of your uploaded media</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Presets */}
            <div className="mb-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-2">
                <div className="text-sm font-bold text-gray-900">Choose a generation preset</div>
                <div className="relative">
                  <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input type="text" placeholder="Search presets..." className="pl-9 pr-4 py-1.5 bg-gray-50 border border-gray-200 rounded-lg text-xs w-full sm:w-[220px] focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-400 transition-all placeholder:font-medium" />
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {/* Default */}
                <div className="cursor-pointer group">
                  <div className="text-xs font-medium text-gray-500 mb-2 pl-1">Default</div>
                  <div className="rounded-xl overflow-hidden border-2 border-transparent group-hover:border-gray-200 transition-all aspect-square shadow-sm">
                    <img src="https://images.unsplash.com/photo-1488161628813-04466f872be2?w=500&q=80" className="w-full h-full object-cover" alt="Default" />
                  </div>
                </div>
                {/* Ghibli Studio */}
                <div className="cursor-pointer group">
                  <div className="text-xs font-medium text-gray-900 mb-2 pl-1">Ghibli Studio</div>
                  <div className="rounded-xl overflow-hidden border-2 border-emerald-400 shadow-[0_0_15px_rgba(52,211,153,0.3)] transition-all aspect-square">
                    <img src="https://images.unsplash.com/photo-1506452815077-0a37de5d3641?w=500&q=80" className="w-full h-full object-cover" alt="Ghibli" />
                  </div>
                </div>
                {/* Educational */}
                <div className="cursor-pointer group">
                  <div className="flex items-center gap-1.5 text-xs font-medium text-gray-500 mb-2 pl-1">
                    Educational 
                    <span className="text-[9px] bg-blue-100/50 border border-blue-200 text-blue-600 px-1.5 py-0.5 rounded uppercase font-bold tracking-wider">New</span>
                  </div>
                  <div className="rounded-xl overflow-hidden border-2 border-transparent group-hover:border-gray-200 transition-all aspect-square bg-[#e8dcc8] p-3 shadow-sm">
                    <img src="https://images.unsplash.com/photo-1632516643738-1a525d8869fc?w=500&q=80" className="w-full h-full object-cover rounded-lg mix-blend-multiply opacity-80" alt="Educational" />
                  </div>
                </div>
                {/* Pixar */}
                <div className="cursor-pointer group">
                  <div className="text-xs font-medium text-gray-500 mb-2 pl-1">Pixar</div>
                  <div className="rounded-xl overflow-hidden border-2 border-transparent group-hover:border-gray-200 transition-all aspect-square shadow-sm">
                    <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&q=80" className="w-full h-full object-cover" alt="Pixar" />
                  </div>
                </div>
              </div>
            </div>

            {/* Extra Visual Guidelines */}
            <div className="mb-8">
              <div className="text-sm font-bold text-gray-900 mb-2">Give extra visual guidelines to AI <span className="text-gray-400 font-medium text-xs">(optional)</span></div>
              <textarea 
                className="w-full h-24 bg-gray-50 border border-gray-200 rounded-xl p-3 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-400 placeholder:text-gray-300 font-medium"
                placeholder={`Dark mood...\nThe main character should be a blonde woman...\nColor palette should be red...`}
              ></textarea>
            </div>

            {/* Model Selection & Characters (Side by side on desktop) */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-4">
              
              {/* Model Selection */}
              <div className="flex-1">
                <div className="flex items-center gap-4 mb-2">
                  <div className="flex bg-gray-100 p-1 rounded-lg w-[240px] border border-gray-200/50">
                    <button className="flex-1 py-1.5 text-xs font-bold rounded-md text-gray-500 hover:text-gray-700 transition-colors">Base</button>
                    <button className="flex-1 py-1.5 text-xs font-bold rounded-md text-gray-500 hover:text-gray-700 transition-colors">Pro</button>
                    <button className="flex-1 py-1.5 text-xs font-bold rounded-md bg-white shadow-sm text-gray-900 transition-colors">Ultra</button>
                  </div>
                </div>
              </div>

              {/* Info next to model */}
              <div className="flex-1 flex flex-col md:items-end">
                  <div className="text-xs font-bold text-gray-900 flex items-center gap-1.5 mb-0.5">
                    Pick your image generation model 
                    <div className="w-3.5 h-3.5 rounded-full border border-gray-300 text-[10px] flex items-center justify-center text-gray-400 cursor-help hover:border-gray-500 hover:text-gray-500 transition-colors">?</div>
                  </div>
                  <div className="text-[11px] text-gray-400 font-medium md:text-right">Great prompt adherence and overall quality (16 credits per image)</div>
              </div>
            </div>

            <div className="h-px w-full bg-gray-100 my-8"></div>

            {/* Select Characters */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="text-sm font-bold text-gray-900">Select Characters <span className="text-gray-400 font-medium text-xs ml-1">(optional)</span></div>
                <div className="text-xs font-semibold text-gray-400 bg-gray-50 px-2 py-1 rounded-md">0 selected</div>
              </div>
              <button className="w-16 h-16 rounded-2xl border-2 border-dashed border-gray-200 flex items-center justify-center text-gray-400 hover:border-gray-400 hover:bg-gray-50 hover:text-gray-600 transition-all bg-white shadow-sm">
                <span className="text-2xl font-light leading-none mb-1">+</span>
              </button>
            </div>
          </div>

          {/* Expandables */}
          <div className="space-y-3">
            {/* Voice */}
            <div className="bg-white border border-gray-100 rounded-2xl p-4 md:px-6 flex items-center justify-between cursor-pointer hover:border-gray-300 transition-all shadow-sm">
              <div className="text-[15px] font-bold text-gray-900">Select or record voice</div>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2.5 bg-gray-50 px-3 py-1.5 rounded-xl border border-gray-200 shadow-sm">
                  <Play className="w-3 h-3 text-emerald-500 fill-current" />
                  <div className="w-4 h-4 rounded-md bg-gradient-to-br from-pink-500 to-orange-400 shadow-sm"></div>
                  <span className="text-xs font-bold text-gray-700">Brian - Deep, Resonan</span>
                </div>
                <ChevronDown className="w-4 h-4 text-gray-400" />
              </div>
            </div>

            {/* Music */}
            <div className="bg-white border border-gray-100 rounded-2xl p-4 md:px-6 flex items-center justify-between cursor-pointer hover:border-gray-300 transition-all shadow-sm">
              <div className="text-[15px] font-bold text-gray-900">Select or generate music</div>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2.5 bg-gray-50 px-3 py-1.5 rounded-xl border border-gray-200 shadow-sm">
                  <Play className="w-3 h-3 text-emerald-500 fill-current" />
                  <div className="w-4 h-4 rounded-md bg-gradient-to-br from-purple-600 to-blue-500 flex items-center justify-center shadow-sm">
                    <Music className="w-2.5 h-2.5 text-white" />
                  </div>
                  <span className="text-xs font-bold text-gray-700">Observer</span>
                </div>
                <ChevronDown className="w-4 h-4 text-gray-400" />
              </div>
            </div>

            {/* Advanced */}
            <div className="bg-white border border-gray-100 rounded-2xl p-4 md:px-6 flex items-center justify-between cursor-pointer hover:border-gray-300 transition-all shadow-sm">
              <div className="text-[15px] font-bold text-gray-900">Advanced options</div>
              <ChevronDown className="w-4 h-4 text-gray-400" />
            </div>
          </div>

          {/* Submit */}
          <div className="pt-2 pb-10 lg:pb-0">
            <button className="w-full bg-[#0d1321] hover:bg-black text-white rounded-xl py-4 font-bold flex items-center justify-center gap-2.5 shadow-[0_10px_20px_rgba(0,0,0,0.15)] transition-all text-sm group relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <Sparkles className="w-4 h-4" /> Generate video
            </button>
            <div className="text-right mt-3 text-xs font-medium text-gray-400 flex items-center justify-end gap-1.5">
              Estimated cost: <span className="text-gray-900 font-bold">152 credits</span> 
              <div className="w-3.5 h-3.5 rounded-full border border-gray-300 flex items-center justify-center text-[9px] font-bold text-gray-400 cursor-help hover:border-gray-500 hover:text-gray-500">?</div>
            </div>
          </div>

        </div>

        {/* Right Sidebar Area */}
        <div className="space-y-6 lg:sticky lg:top-8 self-start">
          
          {/* Format Selection */}
          <div className="flex items-stretch gap-3">
            <div className="flex-1 bg-white border border-gray-200 rounded-2xl p-4 flex flex-col items-center justify-center gap-3 cursor-pointer hover:border-gray-300 transition-colors shadow-sm opacity-60">
              <div className="w-5 h-9 border-2 border-gray-400 rounded-md"></div>
              <div className="text-xs font-bold text-center leading-tight text-gray-500">Portrait<br/><span className="text-[10px] font-medium mt-0.5 block">9:16</span></div>
            </div>
            
            <div className="flex-1 bg-emerald-50/30 border-2 border-emerald-400 rounded-2xl p-4 flex flex-col items-center justify-center gap-3 cursor-pointer relative shadow-sm">
              <div className="w-9 h-5 border-[2.5px] border-emerald-500 rounded-md"></div>
              <div className="text-xs font-bold text-center leading-tight text-emerald-700">Landscape<br/><span className="text-[10px] font-semibold mt-0.5 block">16:9</span></div>
            </div>

            <div className="flex-1 bg-white border border-gray-200 rounded-2xl p-4 flex flex-col items-center justify-center gap-3 cursor-pointer hover:border-gray-300 transition-colors shadow-sm opacity-60">
              <div className="w-7 h-7 border-2 border-gray-400 rounded-md"></div>
              <div className="text-xs font-bold text-center leading-tight text-gray-500">Square<br/><span className="text-[10px] font-medium mt-0.5 block">1:1</span></div>
            </div>
          </div>

          {/* Small Cost Estimate Box */}
          <div className="bg-white border border-gray-100 rounded-xl p-4 flex items-center justify-start gap-2 text-xs text-gray-500 shadow-[0_2px_10px_rgba(0,0,0,0.02)]">
            <span className="font-medium">Estimated cost:</span> <span className="font-bold text-gray-900">152 credits</span> 
            <div className="w-3.5 h-3.5 rounded-full border border-gray-300 flex items-center justify-center text-[9px] font-bold text-gray-400 cursor-help hover:border-gray-500 hover:text-gray-500 transition-colors">?</div>
          </div>

          {/* Output Example */}
          <div>
            <div className="flex items-center justify-between mb-3 px-1">
              <div className="text-sm font-bold text-gray-800">Output Example</div>
              <VolumeX className="w-4 h-4 text-gray-400 cursor-pointer hover:text-gray-600 transition-colors" />
            </div>
            <div className="bg-black rounded-3xl overflow-hidden aspect-[9/16] relative group shadow-lg">
              {/* Fake Video Cover */}
              <img src="https://images.unsplash.com/photo-1616874535244-73aea5daadb9?w=800&q=80" alt="Video Cover" className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Fake Subtitles */}
              <div className="absolute bottom-[20%] left-0 w-full text-center px-6">
                 <span className="bg-black/80 text-yellow-400 font-black italic text-3xl md:text-4xl uppercase tracking-tighter px-3 py-1.5 transform -skew-x-6 inline-block leading-none border-b-[3px] border-black">THE UPPER DECKS.</span>
              </div>

              {/* Volume Icon */}
              <div className="absolute bottom-5 right-5 w-9 h-9 bg-black/60 rounded-full flex items-center justify-center backdrop-blur-md cursor-pointer hover:bg-black/80 transition-colors border border-white/10">
                <VolumeX className="w-4 h-4 text-white" />
              </div>
            </div>
          </div>

          {/* API Info */}
          <div className="bg-[#f0fdf6] border border-emerald-100 rounded-2xl p-6 shadow-sm relative overflow-hidden">
            <div className="absolute -right-8 -top-8 w-32 h-32 bg-emerald-300/30 rounded-full blur-3xl pointer-events-none"></div>
            <div className="absolute -left-8 -bottom-8 w-24 h-24 bg-blue-300/20 rounded-full blur-2xl pointer-events-none"></div>
            
            <div className="flex items-center gap-4 mb-5 relative z-10">
              <div className="w-10 h-10 bg-white shadow-sm rounded-xl flex items-center justify-center text-emerald-600">
                <Code className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[15px] font-bold text-gray-900 mb-0.5">API Available</div>
                <div className="text-[11px] text-gray-500 font-medium">Automate video creation</div>
              </div>
            </div>
            <button className="w-full bg-white border border-emerald-200 text-gray-700 hover:bg-gray-50 hover:border-emerald-300 rounded-xl py-2.5 text-xs font-bold flex items-center justify-center gap-2 transition-all relative z-10 shadow-sm">
              <Code className="w-4 h-4 text-emerald-600" /> Get API Code
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
