import React from 'react';
import { Search, Check } from 'lucide-react';

const HowWork = () => {
  return (
    <section className="bg-white pt-20">
      <div className="max-w-7xl mx-auto px-6 pb-20">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-[#1e293b] mb-3">How It Works</h2>
          <p className="text-slate-500 max-w-2xl mx-auto">
            Booking a professional service is easier than ever. Just follow these three simple steps to get started.
          </p>
        </div>

        {/* Steps Container */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          
          {/* Step 1 */}
          <div className="flex flex-col items-center group cursor-pointer transition-all duration-300 hover:-translate-y-2">
            <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-6 shadow-sm 
                            transition-all duration-300 group-hover:bg-blue-600 group-hover:shadow-blue-200 group-hover:shadow-xl">
              <Search className="w-7 h-7 text-slate-700 transition-colors duration-300 group-hover:text-white" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2 transition-colors group-hover:text-blue-600">1. Search Service</h3>
            <p className="text-slate-500 text-sm leading-relaxed max-w-[280px]">
              Find the service you need and enter your location to see available providers nearby
            </p>
          </div>

          {/* Step 2 */}
          <div className="flex flex-col items-center group cursor-pointer transition-all duration-300 hover:-translate-y-2">
            <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-6 shadow-sm 
                            transition-all duration-300 group-hover:bg-blue-600 group-hover:shadow-blue-200 group-hover:shadow-xl">
              <Check className="w-7 h-7 text-slate-700 transition-colors duration-300 group-hover:text-white" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2 transition-colors group-hover:text-blue-600">2. Book & Schedule</h3>
            <p className="text-slate-500 text-sm leading-relaxed max-w-[280px]">
              Choose your preferred provider, select a time slot that works for you, and confirm your booking
            </p>
          </div>

          {/* Step 3 */}
          <div className="flex flex-col items-center group cursor-pointer transition-all duration-300 hover:-translate-y-2">
            <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-6 shadow-sm 
                            transition-all duration-300 group-hover:bg-blue-600 group-hover:shadow-blue-200 group-hover:shadow-xl">
              <Check className="w-7 h-7 text-slate-700 transition-colors duration-300 group-hover:text-white" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2 transition-colors group-hover:text-blue-600">3. Get Service Done</h3>
            <p className="text-slate-500 text-sm leading-relaxed max-w-[280px]">
              Track your provider in real-time, get the service completed, and pay securely through the app
            </p>
          </div>
        </div>
      </div>

      {/* Stats Banner (Matches Screenshot) */}
      <div className="bg-[#1e293b] py-16 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
          <div className="hover:scale-105 transition-transform cursor-default">
            <div className="text-3xl md:text-4xl font-bold mb-2">10,000+</div>
            <div className="text-slate-400 text-sm font-medium">Verified Providers</div>
          </div>
          <div className="hover:scale-105 transition-transform cursor-default">
            <div className="text-3xl md:text-4xl font-bold mb-2">50,000+</div>
            <div className="text-slate-400 text-sm font-medium">Services Completed</div>
          </div>
          <div className="hover:scale-105 transition-transform cursor-default">
            <div className="text-3xl md:text-4xl font-bold mb-2">4.8/5</div>
            <div className="text-slate-400 text-sm font-medium">Average Rating</div>
          </div>
          <div className="hover:scale-105 transition-transform cursor-default">
            <div className="text-3xl md:text-4xl font-bold mb-2">24/7</div>
            <div className="text-slate-400 text-sm font-medium">Support Available</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowWork;