import React, { useState, useEffect, useRef } from 'react';
import { Star } from 'lucide-react';
import { testimonials } from '../assets/servicesData';

const UserFeedBack = () => {
  // We double the data to create a seamless loop effect
  const extendedTestimonials = [...testimonials, ...testimonials];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [transitionEnabled, setTransitionEnabled] = useState(true);
  
  const timeoutRef = useRef(null);

  const nextSlide = () => {
    setCurrentIndex((prev) => prev + 1);
  };

  useEffect(() => {
    // Logic to handle the "jump" back to the start silently
    if (currentIndex === testimonials.length) {
      // Wait for the transition animation to finish
      timeoutRef.current = setTimeout(() => {
        setTransitionEnabled(false); // Disable animation
        setCurrentIndex(0); // Jump to start
      }, 700); // This should match the transition duration (700ms)
    } else if (currentIndex !== testimonials.length) {
      setTransitionEnabled(true);
    }

    return () => clearTimeout(timeoutRef.current);
  }, [currentIndex]);

  useEffect(() => {
    let interval;
    if (!isPaused) {
      interval = setInterval(() => {
        nextSlide();
      }, 3000);
    }
    return () => clearInterval(interval);
  }, [isPaused]);

  return (
    <section className="bg-gray-50 py-20 px-4 md:px-12 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-[#1e293b] text-center mb-16">
          What Our Users Say
        </h2>

        <div 
          className="relative w-full overflow-hidden"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div 
            className={`flex ${transitionEnabled ? 'transition-transform duration-700 ease-in-out' : ''}`}
            style={{ transform: `translateX(-${currentIndex * (100 / 3)}%)` }}
          >
            {extendedTestimonials.map((item, index) => (
              <div key={`${item.id}-${index}`} className="w-full md:w-1/3 flex-shrink-0 px-4">
                <div className="bg-white p-8 rounded-xl border border-gray-100 h-full flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow">
                  <div>
                    <div className="flex text-yellow-400 mb-4 gap-0.5">
                      {[...Array(item.rating)].map((_, i) => (
                        <Star key={i} size={16} fill="currentColor" strokeWidth={0} />
                      ))}
                    </div>

                    <p className="text-slate-600 text-[15px] leading-relaxed mb-8">
                      "{item.content}"
                    </p>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-slate-100 rounded-full flex-shrink-0" />
                    <div>
                      <h4 className="font-bold text-slate-900 text-[15px]">{item.name}</h4>
                      <p className="text-xs text-slate-400">{item.role}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default UserFeedBack;