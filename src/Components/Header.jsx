import React from 'react'
import heroImage from '../assets/anuzshar.jpg'

const Home = () => {
  return (
    <div className="min-h-[90vh] flex items-center px-8 md:px-20 bg-gray-200">
      <div className="max-w-8xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        
        {/* Left Content */}
        <div className="space-y-8">
          <h1 className="text-5xl md:text-6xl font-bold text-slate-900 leading-tight">
            Get Local Services On <br />
            <span className="text-slate-800">Demand</span>
          </h1>
          
          <p className="text-lg text-slate-600 max-w-md leading-relaxed">
            Connect with trusted electricians, plumbers, car washers, tailors and 
            more in your area. Book instantly, track in real-time.
          </p>

          {/* Search Bar Container */}
          <div className="flex flex-col md:flex-row items-center bg-white rounded-lg shadow-lg p-2 max-w-2xl border border-gray-300">
            <div className="flex-1 w-full px-4 py-3 border-b md:border-b-0 md:border-r border-gray-300">
              <p className="text-xs text-gray-400 uppercase font-bold mb-1">What service do you need?</p>
              <input 
                type="text" 
                placeholder="eg. Electrician" 
                className="w-full outline-none text-slate-700 bg-transparent"
              />
            </div>
            <div className="flex-1 w-full px-4 py-3">
              <p className="text-xs text-gray-400 uppercase font-bold mb-1">Your location</p>
              <input 
                type="text" 
                placeholder="Search location" 
                className="w-full outline-none text-slate-700 bg-transparent"
              />
            </div>
            <button className="w-full md:w-auto bg-slate-800 text-white px-8 py-4 rounded-md font-semibold hover:bg-slate-700 transition-all">
              Search
            </button>
          </div>

          {/* Trust Badges */}
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
              <span className="bg-emerald-100 text-emerald-600 p-1 rounded-full">✓</span>
              Verified Professionals
            </div>
            <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
              <span className="bg-emerald-100 text-emerald-600 p-1 rounded-full">🛡️</span>
              Insured Services
            </div>
          </div>
        </div>

        {/* Right Content (Placeholder for Image) */}
        <div className="hidden md:block">
           <div className="w-full h-[450px] bg-gray-300 rounded-2xl shadow-lg flex items-center justify-center text-gray-400 border-2 border-dashed border-gray-300">
              <img src={heroImage} alt="Hero" className="w-full h-full object-cover" />
           </div>
        </div>

      </div>
    </div>
    
  )
}

export default Home