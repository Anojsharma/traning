import React, { useState } from 'react';
import { assets } from "../assets/assets";

const Navbar = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div className="absolute top-0 left-0 w-full pt-6 px-4 z-50">
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-6 py-3 bg-white rounded-full shadow-lg border border-gray-100">

        {/* Left Section: Logo */}
        <div className="flex  items-center gap-2 cursor-pointer pl-2">
          <div className="w-32  text-4xl  ">
            <img src={assets.logooo} alt="Kaam Sorted Logo" />
            
          </div>
          {/* <span className="text-lg font-black tracking-tighter text-slate-900 uppercase">
          </span> */}
        </div>

        {/* Middle Section: Links */}
        <div className="hidden md:flex items-center gap-10 text-[11px] font-bold uppercase tracking-widest text-slate-600">
          <a href="/" className="hover:text-slate-900 transition-colors border-b-2 border-transparent hover:border-slate-900 ">Home</a>
          <a href="/services" className="hover:text-slate-900 transition-colors">Service</a>
          <a href="/provider" className="hover:text-slate-900 transition-colors">Become a provider</a>
          <a href="/about" className="hover:text-slate-900 transition-colors">About</a>
        </div>

        {/* Right Section: Auth */}
        <div className="flex items-center gap-4">
          {!isLoggedIn ? (
            <>
              <button
                onClick={() => setIsLoggedIn(true)}
                className="text-[11px] font-bold uppercase tracking-widest text-slate-600 hover:text-slate-900"
              >
                Sign In
              </button>
              <button className="bg-slate-900 text-white px-5 py-2.5 rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-slate-800 transition-all shadow-md active:scale-95">
                Get in Touch
              </button>
            </>
          ) : (
            <div className="flex items-center gap-3 border-l pl-4 border-slate-200">
              <span className="text-[11px] font-bold text-slate-600 hidden lg:block uppercase tracking-widest">John Doe</span>
              <div className="w-9 h-9 rounded-full border-2 border-slate-100 flex items-center justify-center bg-slate-50 overflow-hidden">
                <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <button onClick={() => setIsLoggedIn(false)} className="text-[10px] font-bold text-red-500 uppercase">Logout</button>
            </div>
          )}
        </div>
      </nav>
    </div>
  );
};

export default Navbar;