import React from 'react';
import { Outlet } from 'react-router';

export function Layout() {
  return (
    <div className="min-h-screen w-full relative bg-slate-900 flex items-center justify-center overflow-hidden selection:bg-orange-500 selection:text-white">
      {/* Pixel Art Scenery Background */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat fixed"
        style={{
          /* 
           * To use your custom image:
           * 1. Upload your image to an image hosting service (like Imgur) OR
           * 2. Import it directly from a Figma frame using Figma Make.
           * For now, I've placed a temporary placeholder below.
           */
          backgroundImage: 'url("https://images.unsplash.com/photo-1580033049153-39e1655d16dd?auto=format&fit=crop&q=80&w=2000")',
          imageRendering: 'pixelated'
        }}
      />
      
      {/* CRT Scanline Overlay */}
      <div 
        className="absolute inset-0 z-10 pointer-events-none opacity-20 fixed"
        style={{ 
          background: 'linear-gradient(transparent 50%, rgba(0,0,0,0.5) 50%)', 
          backgroundSize: '100% 4px' 
        }}
      />

      {/* Vignette Overlay */}
      <div className="absolute inset-0 z-10 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.7)_100%)] fixed" />

      {/* Main Container for Pages */}
      <div className="z-20 w-full max-w-md p-6 relative flex flex-col items-center">
        <Outlet />
        
        {/* Footer Credit / Decorative */}
        <div className="mt-8 w-full text-center">
          <p className="font-['Press_Start_2P'] text-[8px] sm:text-[10px] text-white/70 tracking-widest animate-[pulse_2s_ease-in-out_infinite]">
            INSERT COIN TO CONTINUE... 1/1
          </p>
        </div>
      </div>
    </div>
  );
}
