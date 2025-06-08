import React from "react";

export function SpotlightBackground() {
  return (
    <div className="fixed inset-0 z-0">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-blue-950 to-black"></div>
      
      {/* Spotlight effects */}
      <div className="absolute top-[-20%] left-[10%] w-[40%] h-[60%] bg-blue-500/20 rounded-full blur-[100px]"></div>
      <div className="absolute top-[30%] right-[-10%] w-[50%] h-[40%] bg-purple-500/20 rounded-full blur-[100px]"></div>
      <div className="absolute bottom-[-20%] left-[20%] w-[60%] h-[40%] bg-cyan-500/10 rounded-full blur-[100px]"></div>
      
      {/* Light beams */}
      <div className="absolute top-0 left-1/4 w-1 h-[30vh] bg-gradient-to-b from-blue-400/80 to-transparent blur-sm transform -rotate-12"></div>
      <div className="absolute top-0 right-1/3 w-1 h-[40vh] bg-gradient-to-b from-purple-400/80 to-transparent blur-sm transform rotate-12"></div>
      <div className="absolute top-0 left-2/3 w-1 h-[25vh] bg-gradient-to-b from-cyan-400/80 to-transparent blur-sm transform -rotate-6"></div>
      
      {/* Light dots */}
      <div className="absolute top-[10%] left-[15%] w-1 h-1 bg-white rounded-full shadow-[0_0_10px_5px_rgba(255,255,255,0.5)]"></div>
      <div className="absolute top-[5%] right-[25%] w-1 h-1 bg-white rounded-full shadow-[0_0_8px_4px_rgba(255,255,255,0.5)]"></div>
      <div className="absolute top-[15%] right-[10%] w-1 h-1 bg-white rounded-full shadow-[0_0_12px_6px_rgba(255,255,255,0.5)]"></div>
    </div>
  );
}