import React, { useState } from 'react';
import { Link } from 'react-router';

export function SignUp() {
  const [formData, setFormData] = useState({
    name: '',
    phoneNumber: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="w-full bg-slate-50 border-[6px] border-slate-900 shadow-[8px_8px_0_0_#0f172a] p-6 sm:p-8 flex flex-col gap-6 transform transition-transform hover:-translate-y-1 hover:shadow-[12px_12px_0_0_#0f172a] duration-300">
      
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="font-['Press_Start_2P'] text-xl sm:text-2xl text-orange-500 drop-shadow-[2px_2px_0_#0f172a] leading-relaxed">
          CREATE ACCOUNT
        </h1>
      </div>

      {/* Form Fields */}
      <style dangerouslySetInnerHTML={{__html: `
        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #f8fafc;
          border: 2px solid #0f172a;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #f97316;
          border: 2px solid #0f172a;
        }
      `}} />
      <div className="space-y-4 w-full max-h-[360px] overflow-y-auto pr-3 custom-scrollbar">
        
        <div className="space-y-2">
          <label className="font-['Press_Start_2P'] text-[10px] sm:text-[11px] text-slate-800 block">
            FULL NAME
          </label>
          <input 
            type="text" 
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="John Doe"
            className="w-full bg-white border-[3px] border-slate-900 px-3 py-2.5 font-['Chakra_Petch'] text-sm focus:outline-none focus:border-orange-500 transition-colors shadow-[3px_3px_0_0_#0f172a] focus:shadow-[4px_4px_0_0_#f97316] placeholder-slate-300"
          />
        </div>

        <div className="space-y-2">
          <label className="font-['Press_Start_2P'] text-[10px] sm:text-[11px] text-slate-800 block">
            PHONE NUMBER
          </label>
          <input 
            type="tel" 
            name="phoneNumber"
            value={formData.phoneNumber}
            onChange={handleChange}
            placeholder="08xxxxxxxx"
            className="w-full bg-white border-[3px] border-slate-900 px-3 py-2.5 font-['Chakra_Petch'] text-sm focus:outline-none focus:border-orange-500 transition-colors shadow-[3px_3px_0_0_#0f172a] focus:shadow-[4px_4px_0_0_#f97316] placeholder-slate-300"
          />
        </div>

        <div className="space-y-2">
          <label className="font-['Press_Start_2P'] text-[10px] sm:text-[11px] text-slate-800 block">
            EMAIL
          </label>
          <input 
            type="email" 
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="kmutt@example.com"
            className="w-full bg-white border-[3px] border-slate-900 px-3 py-2.5 font-['Chakra_Petch'] text-sm focus:outline-none focus:border-orange-500 transition-colors shadow-[3px_3px_0_0_#0f172a] focus:shadow-[4px_4px_0_0_#f97316] placeholder-slate-300"
          />
        </div>
        
        <div className="space-y-2">
          <label className="font-['Press_Start_2P'] text-[10px] sm:text-[11px] text-slate-800 block">
            PASSWORD
          </label>
          <input 
            type="password" 
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="••••••••"
            className="w-full bg-white border-[3px] border-slate-900 px-3 py-2.5 font-['Chakra_Petch'] text-base tracking-[0.2em] focus:outline-none focus:border-orange-500 transition-colors shadow-[3px_3px_0_0_#0f172a] focus:shadow-[4px_4px_0_0_#f97316] placeholder-slate-300"
          />
        </div>

        <div className="space-y-2">
          <label className="font-['Press_Start_2P'] text-[10px] sm:text-[11px] text-slate-800 block">
            CONFIRM PASSWORD
          </label>
          <input 
            type="password" 
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            placeholder="••••••••"
            className="w-full bg-white border-[3px] border-slate-900 px-3 py-2.5 font-['Chakra_Petch'] text-base tracking-[0.2em] focus:outline-none focus:border-orange-500 transition-colors shadow-[3px_3px_0_0_#0f172a] focus:shadow-[4px_4px_0_0_#f97316] placeholder-slate-300"
          />
        </div>
      </div>

      {/* Action Buttons */}
      <div className="space-y-4 pt-4 w-full">
        <button className="w-full group bg-orange-500 hover:bg-orange-400 border-[4px] border-slate-900 px-4 py-4 text-white transition-all active:translate-y-[4px] active:translate-x-[4px] active:shadow-none shadow-[4px_4px_0_0_#0f172a] flex flex-col items-center justify-center gap-1">
          <span className="font-['Press_Start_2P'] text-xs sm:text-sm group-hover:animate-pulse">REGISTER</span>
        </button>
      </div>
      
      {/* Return to Login Link */}
      <div className="pt-2 text-center">
        <p className="font-['Press_Start_2P'] text-[9px] text-slate-600 leading-relaxed">
          ALREADY HAVE AN ACCOUNT? <br className="sm:hidden" />
          <Link to="/" className="text-slate-900 hover:text-orange-500 transition-colors underline underline-offset-4 decoration-[2px] sm:ml-2">
            BACK TO LOGIN
          </Link>
        </p>
      </div>
    </div>
  );
}
