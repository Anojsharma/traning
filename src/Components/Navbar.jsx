import React, { useState } from 'react';

const Navbar = () => {
  // Replace this with your actual auth logic later
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <nav className="flex items-center mx-2 sm:mx-[10%] rounded-[10%] justify-between px-8 py-4 bg-slate-600 shadow-sm ">
      {/* Logo Section */}
      <div className="flex items-center gap-2 cursor-pointer">
        <div className="w-8 h-8 bg-slate-800 rounded-sm"></div>
        <span className="text-xl font-bold text-white">Kaam Sorted</span>
      </div>
      {/* text-slate-900 */}

      {/* Navigation Links */}
      <div className="hidden md:flex items-center gap-8 text-white font-medium">
        <a href="/" className="hover:text-slate-300">Home</a>
        <a href="/services" className="hover:text-slate-300">Services</a>
        <a href="/provider" className="hover:text-slate-300">Become a Provider</a>
      </div>

      {/* Auth Section */}
      <div className="flex items-center gap-6">
        {!isLoggedIn ? (
          // SHOW THESE IF NOT LOGGED IN
          <>
            <button 
              onClick={() => setIsLoggedIn(true)} // Testing toggle
              className="text-slate-600 font-medium hover:text-slate-900"
            >
              Sign In
            </button>
            <button className="bg-slate-800 text-white px-6 py-2 rounded-md font-medium hover:bg-slate-700">
              Sign Up
            </button>
          </>
        ) : (
          // SHOW THIS ONLY AFTER SIGN IN / SIGN UP
          <div className="flex items-center gap-3 border-l pl-6 border-slate-200">
            <span className="text-sm text-slate-500 hidden lg:block">John Doe</span>
            <div className="w-8 h-8 rounded-full border border-slate-300 flex items-center justify-center bg-slate-50">
              <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            {/* Added a Logout button for testing */}
            <button 
              onClick={() => setIsLoggedIn(false)} 
              className="text-xs text-red-500 hover:underline ml-2"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;