"use client";

import { useState } from "react";
import { WelcomeWidget } from "@/components/WelcomeWidget";
import { CheckCircle2, Upload, RefreshCw, Search, Camera, Video } from "lucide-react";
import Link from "next/link";

export default function AICharactersPage() {
  const [activeTab, setActiveTab] = useState<'scratch' | 'library' | 'webcam'>('scratch');

  return (
    <div className="flex-1 bg-[#f9fafc] min-h-screen p-10 modern-scrollbar overflow-y-auto w-full">
      <WelcomeWidget />
      
      <div className="max-w-5xl">
        <h1 className="text-2xl font-bold text-gray-900 mb-1">Consistent AI Characters</h1>
        <p className="text-[#a0aec0] mb-8">Create talking avatar and consistent characters to re-use in multiple content</p>
        
        <div className="mb-8">
          <p className="text-gray-900 font-medium mb-3">This page lets you do a few different things:</p>
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              <span className="text-gray-700 text-sm">Create an AI avatar, which can then talk in the <Link href="#" className="underline font-medium hover:text-gray-900 transition-colors">talking avatar creation tool</Link></span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              <span className="text-gray-700 text-sm">Create a consistent character to use in stories and videos</span>
            </div>
          </div>
        </div>

        {/* Main Box */}
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-8">
          
          {/* Tabs */}
          <div className="flex justify-center mb-8">
            <div className="bg-gray-50/50 p-1 rounded-lg border border-gray-100 flex shadow-sm">
              <button 
                onClick={() => setActiveTab('scratch')}
                className={`px-6 py-2 rounded-md text-sm font-medium transition-all ${activeTab === 'scratch' ? 'bg-white text-gray-900 shadow-sm border border-gray-200/50' : 'text-gray-500 hover:text-gray-700'}`}
              >
                From scratch
              </button>
              <button 
                onClick={() => setActiveTab('library')}
                className={`px-6 py-2 rounded-md text-sm font-medium transition-all ${activeTab === 'library' ? 'bg-white text-gray-900 shadow-sm border border-gray-200/50' : 'text-gray-500 hover:text-gray-700'}`}
              >
                From library
              </button>
              <button 
                onClick={() => setActiveTab('webcam')}
                className={`px-6 py-2 rounded-md text-sm font-medium transition-all ${activeTab === 'webcam' ? 'bg-white text-gray-900 shadow-sm border border-gray-200/50' : 'text-gray-500 hover:text-gray-700'}`}
              >
                From webcam
              </button>
            </div>
          </div>

          {/* Tab Contents */}
          {activeTab === 'scratch' && <ScratchTab />}
          {activeTab === 'library' && <LibraryTab />}
          {activeTab === 'webcam' && <WebcamTab />}

        </div>
      </div>
    </div>
  );
}

function ScratchTab() {
  const styles = [
    { name: 'Default', img: 'https://images.unsplash.com/photo-1556157382-97eda2d62296?w=200&q=80' },
    { name: 'Ghibli Studio', img: 'https://images.unsplash.com/photo-1618365908648-e71bd5716cba?w=200&q=80' },
    { name: 'Educational (ne...', img: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=200&q=80' },
    { name: 'Pixar', img: 'https://images.unsplash.com/photo-1608848461950-0fe51dfc41cb?w=200&q=80' },
    { name: 'Anime', img: 'https://images.unsplash.com/photo-1541562232579-512a21360020?w=200&q=80' },
    { name: 'Realist', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80' },
    { name: 'Ultra Realism', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80' },
    { name: 'Flat Animation', img: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=200&q=80' }
  ];

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h3 className="text-lg font-bold text-gray-900 mb-1">Describe your AI Character</h3>
        <p className="text-sm text-gray-500 mb-4">Be descriptive about their appearance, clothing, and the setting.</p>
        <textarea 
          className="w-full border-2 border-gray-800 rounded-xl p-4 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-black min-h-[120px] resize-none"
          placeholder="A close-up of a gorgeous red-haired woman smiling, talking into a microphone at a tech conference, cinematic lighting..."
        ></textarea>
      </div>

      <div>
        <h3 className="text-lg font-bold text-gray-900 mb-4">Choose a Style</h3>
        <div className="flex gap-4 overflow-x-auto pb-4 modern-scrollbar">
          {styles.map((style) => (
            <div key={style.name} className="flex flex-col items-center gap-2 cursor-pointer group shrink-0">
              <div className={`w-20 h-20 rounded-xl overflow-hidden ${style.name === 'Realist' ? 'ring-2 ring-black ring-offset-2' : ''}`}>
                 <img src={style.img} alt={style.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
              </div>
              <span className={`text-xs ${style.name === 'Realist' ? 'font-bold text-black' : 'font-medium text-gray-600'}`}>{style.name}</span>
            </div>
          ))}
        </div>
      </div>

      <div>
        <div className="flex justify-between items-center mb-4">
           <h3 className="text-lg font-bold text-gray-900">Number of images</h3>
           <span className="font-bold text-gray-900">2</span>
        </div>
        <div className="w-full bg-gray-200 h-1.5 rounded-full relative mb-8">
           <div className="absolute top-0 left-0 h-full bg-indigo-500/20 w-1/2 rounded-full"></div>
           <div className="absolute top-1/2 left-1/2 -mt-2 -ml-2 w-4 h-4 bg-white border border-gray-300 rounded-full shadow-sm"></div>
        </div>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
        <div className="flex items-center gap-3">
          <div className="bg-gray-100/80 px-3 py-1.5 rounded-md text-sm font-semibold text-gray-700">Cost: 32 credits</div>
          <span className="text-sm text-gray-600">Generates 2 options</span>
        </div>
        <button className="bg-[#6b7280] text-white px-6 py-2.5 rounded-lg font-medium hover:bg-gray-600 transition-colors">
          Generate Character
        </button>
      </div>
    </div>
  );
}

function LibraryTab() {
  return (
    <div className="flex flex-col gap-6">
      <h3 className="text-lg text-gray-600 mb-2">Select images to use as AI influencers</h3>
      
      {/* Upload Zone */}
      <div className="border-2 border-dashed border-gray-200 rounded-xl p-12 flex flex-col items-center justify-center bg-gray-50/50 hover:bg-gray-50 transition-colors cursor-pointer">
        <Upload className="w-8 h-8 text-emerald-400 mb-4" />
        <p className="text-sm text-gray-400 text-center">
          Drop custom images or videos or<br/>
          <span className="font-semibold text-gray-600">click here</span> to browse files.
        </p>
      </div>

      {/* Toggles */}
      <div className="border border-gray-200 rounded-xl p-4 flex flex-col gap-4">
        <div className="flex items-start gap-4">
          {/* Toggle Switch UI */}
          <div className="w-10 h-6 bg-gray-200 rounded-full relative shrink-0 cursor-pointer mt-0.5">
            <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform"></div>
          </div>
          <div>
            <h4 className="font-semibold text-gray-700 text-sm">Smart crop images</h4>
            <p className="text-xs text-gray-400 mt-0.5">Activate this option to smart crop images so they better fit your project</p>
          </div>
        </div>
        
        <div className="flex items-start gap-4">
          {/* Toggle Switch UI */}
          <div className="w-10 h-6 bg-gray-200 rounded-full relative shrink-0 cursor-pointer mt-0.5">
            <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform"></div>
          </div>
          <div>
            <h4 className="font-semibold text-gray-700 text-sm">Turn images into videos</h4>
            <p className="text-xs text-gray-400 mt-0.5">Activate this option to turn images into videos</p>
          </div>
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-4 mt-2">
           <h3 className="text-sm font-bold text-gray-900 flex items-center gap-1">See media library <span className="text-xs">^</span></h3>
        </div>
        
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-gray-900">Media Library</h3>
          <div className="flex items-center gap-4">
            <button className="flex items-center gap-1.5 text-sm font-semibold text-gray-700 hover:text-gray-900 transition-colors">
              <RefreshCw className="w-4 h-4" /> refresh
            </button>
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input type="text" placeholder="Search..." className="pl-9 pr-4 py-1.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500" />
            </div>
          </div>
        </div>

        {/* Empty State */}
        <div className="border border-dashed border-gray-200 rounded-xl p-12 flex flex-col items-center justify-center bg-gray-50/30">
           <p className="font-bold text-gray-600 mb-1">No images to show yet</p>
           <p className="text-sm text-gray-400">Uploaded and generated media will appear here.</p>
        </div>
      </div>

    </div>
  );
}

function WebcamTab() {
  return (
    <div className="flex flex-col gap-6">
      
      {/* Webcam Zone */}
      <div className="border border-dashed border-gray-200 rounded-xl py-24 flex flex-col items-center justify-center bg-white">
        <div className="w-12 h-12 bg-blue-50/50 rounded-full flex items-center justify-center mb-6">
          <Camera className="w-6 h-6 text-[#6b7280] fill-current opacity-80" />
        </div>
        <p className="text-sm font-bold text-gray-800 mb-6">
          Take a photo with your webcam to create a character
        </p>
        <button className="flex items-center gap-2 border border-gray-200 shadow-sm text-gray-700 font-medium px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors text-sm">
          <Camera className="w-4 h-4" /> Open Camera
        </button>
      </div>

    </div>
  );
}
