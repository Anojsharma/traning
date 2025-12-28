import React from 'react';
// 1. You imported it as 'services'
import { services } from '../assets/servicesData.jsx';

const Service = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 text-center">
        
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-16">
          Popular Services
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="group flex flex-col items-center gap-4 cursor-pointer"
            >
              <div className="w-24 h-24 bg-slate-50 rounded-2xl flex items-center justify-center border border-transparent group-hover:border-slate-200 group-hover:shadow-md transition-all duration-300">
                {service.icon}
              </div>
              
              <span className="text-sm font-semibold text-slate-600 group-hover:text-slate-900 transition-colors">
                {service.name}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Service;