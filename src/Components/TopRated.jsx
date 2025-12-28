import React from 'react';
import { ArrowRight, Star } from 'lucide-react';
import { TopRatedProviders } from '../assets/servicesData'; 

const TopRated = () => {
  return (
    <section className="bg-gray-50 py-12 px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Area */}
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-slate-900 ">Top Rated Providers</h2>
          <button className="flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors group">
            View All 
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Providers Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TopRatedProviders.map((provider, index) => (
            <div 
              key={index} 
              className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm 
                         cursor-pointer transition-all duration-300 ease-in-out
                         hover:shadow-xl hover:-translate-y-1.5 hover:border-slate-200"
            >
              {/* Profile & Info Row */}
              <div className="flex gap-4">
                {/* Profile Avatar Placeholder */}
                <div className="w-12 h-12 bg-slate-100 rounded-full flex-shrink-0" />
                
                <div className="flex-1">
                  <h3 className="font-bold text-slate-800 text-base leading-tight">
                    {provider.name}
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">{provider.profession}</p>
                  
                  {/* Rating Stars */}
                  <div className="flex items-center mt-1.5 gap-1">
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={10} fill="currentColor" strokeWidth={0} />
                      ))}
                    </div>
                    <span className="text-[10px] font-bold text-slate-400">
                      {provider.rating} ({provider.reviews})
                    </span>
                  </div>
                </div>
              </div>

              {/* Price and Action Row */}
              <div className="flex justify-between items-center mt-6">
                <p className="text-xs font-semibold text-slate-600">
                  {provider.price}
                </p>
                <button className="bg-[#121c2c] text-white text-xs px-5 py-2 rounded-lg font-semibold 
                                 hover:bg-blue-600 active:scale-95 transition-all duration-200">
                  Book
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default TopRated;