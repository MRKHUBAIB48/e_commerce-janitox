import React from 'react';

export default function Designers({ activeDesigner, setActiveDesigner }) {
  const designerBrands = [
    { id: 'all', name: 'ALL BRANDS', initial: 'A' },
    { id: 'zaha', name: 'ZAHA LAWN', initial: 'Z' },
    { id: 'ss', name: 'SANA SAFINAZ', initial: 'S' },
    { id: 'aj', name: 'ASIM JOFA', initial: 'AJ' },
    { id: 'zb', name: 'ZELLBURY', initial: 'ZB' },
    { id: 'mb', name: 'MARIA.B', initial: 'MB' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-4 font-sans select-none border-b border-gray-50">
      <div className="text-center md:text-left mb-6">
        <h3 className="font-display text-base font-bold text-gray-900 tracking-wider uppercase">
          Shop by Designer Brand
        </h3>
      </div>

      <div className="flex items-center space-x-6 md:space-x-8 overflow-x-auto pb-4 scrollbar-none justify-start md:justify-center">
        {designerBrands.map((brand) => {
          const isActive = activeDesigner === brand.id;
          return (
            <div
              key={brand.id}
              onClick={() => setActiveDesigner(brand.id)}
              className="flex flex-col items-center cursor-pointer flex-shrink-0 group"
            >
              {/* Designer Avatar Bubble */}
              <div className={`w-14 h-14 md:w-16 md:h-16 rounded-full border-2 bg-gray-50 flex items-center justify-center font-display italic text-base md:text-lg font-bold designer-avatar-ring shadow-sm ${
                isActive ? 'border-[#D12E27] bg-[#D12E27]/5 text-[#D12E27]' : 'border-gray-200 text-gray-600'
              }`}>
                {brand.initial}
              </div>

              {/* Designer Label */}
              <span className={`text-[10px] font-bold uppercase tracking-wider mt-2.5 transition-colors ${
                isActive ? 'text-[#D12E27]' : 'text-gray-500 group-hover:text-gray-900'
              }`}>
                {brand.name}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
