import React from 'react';
import { Twitter, Instagram, Linkedin, Facebook, Apple, PlayCircle } from 'lucide-react';
import { assets } from "../assets/assets";

const Footer = () => {
  return (
    <footer className="bg-[#1e293b] text-white pt-20 pb-10 px-6 md:px-12 font-sans">
      <div className="max-w-7xl mx-auto">
        
        {/* --- Ready to Get Started Section --- */}
        <div className="text-center mb-24">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-slate-400 mb-8 max-w-lg mx-auto">
            Join thousands of satisfied customers and service providers today.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="bg-white text-[#1e293b] px-8 py-3 rounded-lg font-bold hover:bg-slate-100 transition-colors">
              Book a Service
            </button>
            <button className="border border-white text-white px-8 py-3 rounded-lg font-bold hover:bg-white/10 transition-colors">
              Become a Provider
            </button>
          </div>
        </div>

        {/* --- Main Footer Content --- */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 border-t border-slate-700 pt-16">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-32 h-10 bg-slate-500 rounded-md">
                <img src={assets.logooo} alt="Kaam Sorted Logo"  />
              </div>
              {/* <span className="text-xl font-bold">Kaam Sorted</span> */}
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Your trusted platform for on-demand local services. Reliable professionals at your doorstep.
            </p>
          </div>

          {/* For Customers Links */}
          <div>
            <h4 className="font-bold mb-6 text-lg">For Customers</h4>
            <ul className="space-y-3 text-slate-400 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">How it Works</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Safety</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Support</a></li>
            </ul>
          </div>

          {/* For Providers Links */}
          <div>
            <h4 className="font-bold mb-6 text-lg">For Providers</h4>
            <ul className="space-y-3 text-slate-400 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Sign Up</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Provider Portal</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Resources</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Community</a></li>
            </ul>
          </div>

          {/* Connect & App Links */}
          <div>
            <h4 className="font-bold mb-6 text-lg">Connect</h4>
            <div className="flex gap-4 mb-8">
              <Facebook size={20} className="text-slate-400 hover:text-white cursor-pointer" />
              <Twitter size={20} className="text-slate-400 hover:text-white cursor-pointer" />
              <Instagram size={20} className="text-slate-400 hover:text-white cursor-pointer" />
              <Linkedin size={20} className="text-slate-400 hover:text-white cursor-pointer" />
            </div>
            
            <p className="text-xs font-semibold text-slate-500 mb-4 tracking-wider uppercase">Download our app</p>
            <div className="flex flex-col gap-3">
              <button className="bg-slate-800 flex items-center gap-3 px-4 py-2 rounded-md border border-slate-700 hover:bg-slate-700 transition-colors">
                <Apple size={20} />
                <span className="text-[10px] text-left leading-tight">Download on the <br /><span className="text-sm font-bold text-white">App Store</span></span>
              </button>
              <button className="bg-slate-800 flex items-center gap-3 px-4 py-2 rounded-md border border-slate-700 hover:bg-slate-700 transition-colors">
                <PlayCircle size={20} />
                <span className="text-[10px] text-left leading-tight">Get it on <br /><span className="text-sm font-bold text-white">Google Play</span></span>
              </button>
            </div>
          </div>
        </div>

        {/* --- Bottom Copyright Bar --- */}
        <div className="mt-20 pt-8 border-t border-slate-800 flex flex-col md:row justify-between items-center text-slate-500 text-xs gap-4">
          <p>© 2024 ServiceHub. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;