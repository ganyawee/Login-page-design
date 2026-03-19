import React, { useState } from 'react';
import { Link } from 'react-router';

export function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="w-full bg-slate-50 border-[6px] border-slate-900 shadow-[8px_8px_0_0_#0f172a] p-8 flex flex-col gap-8 transform transition-transform hover:-translate-y-1 hover:shadow-[12px_12px_0_0_#0f172a] duration-300">
      
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="font-['Press_Start_2P'] text-xl sm:text-2xl text-orange-500 drop-shadow-[2px_2px_0_#0f172a] leading-relaxed">
          SCI MAP KMUTT
        </h1>
      </div>

      {/* Form Fields */}
      <div className="space-y-6 w-full">
        <div className="space-y-2">
          <label className="font-['Press_Start_2P'] text-[10px] sm:text-xs text-slate-800 block">
            EMAIL OR PHONE
          </label>
          <input 
            type="text" 
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="example@mail.com / 08xxxxxxxx"
            className="w-full bg-white border-[4px] border-slate-900 px-4 py-3 font-['Chakra_Petch'] text-base focus:outline-none focus:border-orange-500 transition-colors shadow-[4px_4px_0_0_#0f172a] focus:shadow-[6px_6px_0_0_#f97316] placeholder-slate-300"
          />
        </div>
        
        <div className="space-y-2">
          <label className="font-['Press_Start_2P'] text-[10px] sm:text-xs text-slate-800 block">
            PASSWORD
          </label>
          <input 
            type="password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className="w-full bg-white border-[4px] border-slate-900 px-4 py-3 font-['Chakra_Petch'] text-lg tracking-[0.2em] focus:outline-none focus:border-orange-500 transition-colors shadow-[4px_4px_0_0_#0f172a] focus:shadow-[6px_6px_0_0_#f97316] placeholder-slate-300"
          />
        </div>
      </div>

      {/* Action Buttons */}
      <div className="space-y-4 pt-2 w-full">
        <button className="w-full group bg-orange-500 hover:bg-orange-400 border-[4px] border-slate-900 px-4 py-4 text-white transition-all active:translate-y-[4px] active:translate-x-[4px] active:shadow-none shadow-[4px_4px_0_0_#0f172a] flex flex-col items-center justify-center gap-1">
          <span className="font-['Press_Start_2P'] text-sm sm:text-base group-hover:animate-pulse">LOGIN</span>
        </button>
        
        <div className="relative flex items-center py-1">
          <div className="flex-grow border-t-[4px] border-slate-900 border-dashed"></div>
          <span className="flex-shrink-0 mx-4 font-['Press_Start_2P'] text-[10px] text-slate-400">OR</span>
          <div className="flex-grow border-t-[4px] border-slate-900 border-dashed"></div>
        </div>

        <button className="w-full group bg-slate-200 hover:bg-slate-300 border-[4px] border-slate-900 px-4 py-4 text-slate-800 transition-all active:translate-y-[4px] active:translate-x-[4px] active:shadow-none shadow-[4px_4px_0_0_#0f172a] flex flex-col items-center justify-center gap-1">
          <span className="font-['Press_Start_2P'] text-xs sm:text-sm text-slate-700">GUEST MODE</span>
        </button>
      </div>
      
      {/* Sign Up Link */}
      <div className="pt-2 text-center">
        <p className="font-['Press_Start_2P'] text-[9px] text-slate-600 leading-relaxed">
          NEW USER? <br className="sm:hidden" />
          <Link to="/signup" className="text-orange-500 hover:text-orange-600 underline underline-offset-4 decoration-[2px] sm:ml-2">
            CREATE NEW ACCOUNT
          </Link>
        </p>
      </div>
    </div>
  );
}
