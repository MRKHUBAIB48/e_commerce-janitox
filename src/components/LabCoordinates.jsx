import React from 'react';
import { MapPin, Navigation, Clock, Building2 } from 'lucide-react';

export default function LabCoordinates() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-16 font-sans text-[#2D221E]">
      <div className="text-center mb-12">
        <span className="text-[9px] text-[#C46A55] tracking-widest font-bold uppercase">Location Data</span>
        <h1 className="font-display text-4xl font-extrabold mt-3 mb-4">Lab Coordinates</h1>
        <p className="text-[#7A6F6A] text-sm max-w-2xl mx-auto">
          Visit our flagship testing boutique to experience our botanical formulations in person.
        </p>
      </div>
      
      <div className="bg-[#FAF6F4] p-2 rounded-[32px] border border-[#E5DDD9] overflow-hidden shadow-sm">
        {/* Placeholder Map Area */}
        <div className="w-full h-80 bg-[#E5DDD9] rounded-[24px] relative overflow-hidden flex items-center justify-center">
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#2D221E 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
          <div className="relative z-10 flex flex-col items-center">
            <div className="w-16 h-16 bg-[#C46A55] rounded-full flex items-center justify-center shadow-xl mb-4 animate-bounce">
              <MapPin className="w-8 h-8 text-white" />
            </div>
            <h3 className="font-display font-bold text-xl">31.4697° N, 74.4087° E</h3>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-8">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-[#C46A55] mb-3">
              <Building2 className="w-5 h-5" />
              <h3 className="font-bold text-[11px] uppercase tracking-widest">Headquarters</h3>
            </div>
            <p className="text-sm text-[#5A514D] font-medium leading-relaxed">
              JANITOX Flagship Boutique<br />
              CCA Block 2, Phase 5 DHA<br />
              Lahore, Pakistan
            </p>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2 text-[#C46A55] mb-3">
              <Clock className="w-5 h-5" />
              <h3 className="font-bold text-[11px] uppercase tracking-widest">Lab Hours</h3>
            </div>
            <p className="text-sm text-[#5A514D] font-medium leading-relaxed">
              Monday - Saturday<br />
              11:00 AM – 8:00 PM<br />
              Closed on Sundays
            </p>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2 text-[#C46A55] mb-3">
              <Navigation className="w-5 h-5" />
              <h3 className="font-bold text-[11px] uppercase tracking-widest">Directions</h3>
            </div>
            <button className="w-full bg-[#2D221E] hover:bg-[#C46A55] text-white py-3 rounded-xl text-xs font-bold uppercase tracking-widest transition-colors mt-2 cursor-pointer">
              Get Directions
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
