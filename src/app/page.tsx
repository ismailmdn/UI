"use client";

import Image from "next/image";
import { Star, Check, Mail } from "lucide-react";
import { useState } from "react";
import { createClient } from "@/utils/supabase/client";


export default function Home() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isPasswordMode, setIsPasswordMode] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState("");
  const supabase = createClient();

  const handleGoogleLogin = async () => {
    setIsLoading(true);
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    });
    if (error) {
      setMessage(error.message);
      setIsLoading(false);
    }
  };

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsLoading(true);
    setMessage("");

    if (isPasswordMode) {
      if (!password) {
        setMessage("Please enter your password.");
        setIsLoading(false);
        return;
      }
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        setMessage(error.message);
      } else {
        // Successful login will be handled by the middleware redirect or a router.push
        // We could explicitly redirect here:
        window.location.href = '/dashboard';
      }
    } else {
      const { error } = await supabase.auth.signInWithOtp({
        email,
        options: {
          emailRedirectTo: `${window.location.origin}/auth/callback`,
        },
      });

      if (error) {
        setMessage(error.message);
      } else {
        setMessage("Check your email for the login link!");
      }
    }
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row items-center justify-center p-6 md:p-12 gap-12 lg:gap-32">
      {/* Left Column */}
      <div className="flex flex-col max-w-md">
        {/* Logo */}
        <div className="flex items-center gap-2 mb-10">
          <div className="w-8 h-8 rounded-lg border-2 border-green-400 flex items-center justify-center">
            <div className="w-4 h-4 rounded-full border-2 border-black flex items-center justify-center">
              <div className="w-1.5 h-1.5 bg-black rounded-full"></div>
            </div>
          </div>
          <span className="text-2xl font-bold tracking-tight">revid.ai</span>
        </div>

        {/* Heading */}
        <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight text-gray-900">
          Viral Videos in <span className="text-emerald-400">Minutes</span>
        </h1>

        {/* Subtext */}
        <p className="text-gray-600 text-lg mb-10 leading-relaxed">
          Turn your creative ideas into attention-grabbing TikTok, Instagram, and YouTube stories with just a few clicks.
        </p>

        {/* Social Proof Card */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          {/* Stars */}
          <div className="flex gap-1 mb-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
            ))}
          </div>

          {/* Avatars & Text */}
          <div className="flex items-center gap-3 mb-6">
            <div className="flex -space-x-2">
              <img src="https://i.pravatar.cc/100?img=33" alt="Avatar" className="w-8 h-8 rounded-full border-2 border-white object-cover" />
              <img src="https://i.pravatar.cc/100?img=47" alt="Avatar" className="w-8 h-8 rounded-full border-2 border-white object-cover" />
              <img src="https://i.pravatar.cc/100?img=12" alt="Avatar" className="w-8 h-8 rounded-full border-2 border-white object-cover" />
              <img src="https://i.pravatar.cc/100?img=65" alt="Avatar" className="w-8 h-8 rounded-full border-2 border-white object-cover" />
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-semibold text-gray-900">Join 14,758+ creators</span>
              <span className="text-sm text-gray-400">4.7 rated</span>
            </div>
          </div>

          {/* Features List */}
          <ul className="space-y-3">
            <li className="flex items-center gap-3">
              <div className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center shrink-0">
                <Check className="w-3.5 h-3.5 text-emerald-500" strokeWidth={3} />
              </div>
              <span className="text-sm text-gray-600">240,909+ short videos generated</span>
            </li>
            <li className="flex items-center gap-3">
              <div className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center shrink-0">
                <Check className="w-3.5 h-3.5 text-emerald-500" strokeWidth={3} />
              </div>
              <span className="text-sm text-gray-600">No video editing skills required</span>
            </li>
            <li className="flex items-center gap-3">
              <div className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center shrink-0">
                <Check className="w-3.5 h-3.5 text-emerald-500" strokeWidth={3} />
              </div>
              <span className="text-sm text-gray-600">AI finds trending content for you</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Right Column (Auth Form) */}
      <div className="flex flex-col items-center w-full max-w-[400px]">
        <h2 className="text-2xl font-bold mb-1 text-gray-900">Get Started</h2>
        <p className="text-gray-500 mb-6 text-sm">Join 14,758+ creators today</p>

        {/* Form Card */}
        <div className="w-full bg-white rounded-3xl p-6 md:p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100/50">
          {/* Google Button */}
          <button 
            onClick={handleGoogleLogin}
            disabled={isLoading}
            className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors mb-6 disabled:opacity-50"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
            </svg>
            <span className="text-sm font-medium text-gray-700">Continue with Google</span>
          </button>

          {/* Divider */}
          <div className="relative flex items-center mb-6">
            <div className="flex-grow border-t border-gray-200"></div>
            <span className="flex-shrink-0 px-4 text-xs font-medium text-gray-400 tracking-wider">
              OR, USE YOUR EMAIL
            </span>
            <div className="flex-grow border-t border-gray-200"></div>
          </div>

          <form onSubmit={handleEmailLogin}>
            {/* Email Input */}
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full px-4 py-2.5 rounded-lg border border-gray-200 mb-4 focus:outline-none focus:ring-2 focus:ring-gray-200 focus:border-transparent text-sm text-gray-900"
            />

            {isPasswordMode && (
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                className="w-full px-4 py-2.5 rounded-lg border border-gray-200 mb-4 focus:outline-none focus:ring-2 focus:ring-gray-200 focus:border-transparent text-sm text-gray-900"
              />
            )}

            {/* Submit Button */}
            <button 
              type="submit"
              disabled={isLoading || !email || (isPasswordMode && !password)}
              className="w-full bg-[#656f7b] hover:bg-[#57606b] text-white flex items-center justify-center gap-2 py-2.5 rounded-lg transition-colors font-medium text-sm mb-4 shadow-sm disabled:opacity-50"
            >
              {!isPasswordMode && <Mail className="w-4 h-4" />}
              {isLoading 
                ? "Loading..." 
                : isPasswordMode 
                  ? "Log in with password" 
                  : "Get Started"
              }
            </button>
            
            {message && (
              <p className="text-sm text-center font-medium mb-4 text-emerald-600">
                {message}
              </p>
            )}
          </form>

          {/* Toggle Login Mode Link */}
          <div className="text-center mb-6">
            <button 
              type="button"
              onClick={() => setIsPasswordMode(!isPasswordMode)}
              className="text-sm text-gray-500 hover:text-gray-800 transition-colors bg-transparent border-none p-0 cursor-pointer"
            >
              {isPasswordMode ? "Sign with magic link" : "Log in with password"}
            </button>
          </div>

          {/* Footer Terms */}
          <p className="text-center text-xs text-gray-400">
            By continuing, you agree with our <a href="#" className="text-gray-600 hover:underline">terms</a>.<br />
            Already have an account? We'll log you in automatically.
          </p>
        </div>
      </div>
    </div>
  );
}

