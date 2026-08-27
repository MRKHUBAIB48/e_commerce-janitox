import React from 'react';
import { ShoppingBag, Trash2, X, ShieldCheck, ArrowRight } from 'lucide-react';

export default function Cart({ isOpen, onClose, cart, updateQuantity, removeFromCart, checkout }) {
  if (!isOpen) return null;

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const isFreeShipping = subtotal >= 5000;
  const shippingFee = subtotal > 0 ? (isFreeShipping ? 0 : 300) : 0;
  const total = subtotal + shippingFee;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden font-sans">
      {/* Background shadow overlay */}
      <div className="absolute inset-0 bg-[#2D221E]/40 backdrop-blur-xs transition-opacity" onClick={onClose}></div>

      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md">
          <div className="h-full flex flex-col bg-[#FAF2EE] border-l border-[#E5DDD9] shadow-2xl relative text-[#2D221E]">
            
            {/* Top dusty rose header accent */}
            <div className="h-[3px] w-full bg-[#C46A55]"></div>

            {/* Header */}
            <div className="p-5 border-b border-[#E5DDD9] flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <ShoppingBag className="w-4.5 h-4.5 text-[#C46A55]" />
                <span className="font-display text-sm font-bold tracking-widest text-[#2D221E] uppercase">BEAUTY BAG</span>
                <span className="font-sans text-[9px] text-[#FAF2EE] bg-[#C46A55] px-1.5 py-0.5 rounded-full font-bold">
                  {cart.length} ITEMS
                </span>
              </div>
              <button
                onClick={onClose}
                className="text-[#7A6F6A] hover:text-[#2D221E] p-1 border border-transparent rounded transition-all cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Bag Item Rows */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <div className="w-16 h-16 rounded-full border border-dashed border-[#E5DDD9] flex items-center justify-center bg-white">
                    <ShoppingBag className="w-6 h-6 text-[#D57E6F]" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold tracking-wider text-[#2D221E] uppercase">YOUR BAG IS EMPTY</h3>
                    <p className="text-[#7A6F6A] text-[10px] mt-1 max-w-[200px] leading-relaxed mx-auto">
                      Explore our organic drops to add lip oils and serums to your bag coordinates.
                    </p>
                  </div>
                </div>
              ) : (
                cart.map((item) => (
                  <div 
                    key={item.id}
                    className="flex items-center justify-between border-b border-[#E5DDD9] pb-4 last:border-b-0 group"
                  >
                    <div className="flex items-center space-x-3 flex-1 min-w-0">
                      {/* Product Thumbnail */}
                      <div className="w-14 h-18 rounded overflow-hidden border border-[#E5DDD9] bg-[#EFE8E4]">
                        <img 
                          src={item.image} 
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <div className="min-w-0 text-left font-sans">
                        <span className="block text-[8.5px] font-bold text-[#C46A55] uppercase tracking-wider">
                          {item.designerName}
                        </span>
                        <h4 className="font-display text-[10px] font-bold text-[#2D221E] truncate mt-0.5">
                          {item.name}
                        </h4>
                        <span className="block text-[9px] text-[#7A6F6A] mt-0.5">
                          SHADE: {item.size || 'Default'} | UNIT: Rs. {item.price.toLocaleString()}
                        </span>
                      </div>
                    </div>

                    {/* Quantity selectors */}
                    <div className="flex items-center space-x-3 ml-4">
                      <div className="flex items-center border border-[#E5DDD9] rounded-full overflow-hidden bg-white text-xs font-bold">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="px-2.5 py-0.5 text-[#7A6F6A] hover:text-[#2D221E] hover:bg-[#EFE8E4]/50 cursor-pointer"
                        >
                          -
                        </button>
                        <span className="px-1 text-[#2D221E]">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="px-2.5 py-0.5 text-[#7A6F6A] hover:text-[#2D221E] hover:bg-[#EFE8E4]/50 cursor-pointer"
                        >
                          +
                        </button>
                      </div>

                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-gray-400 hover:text-[#C46A55] p-1.5 rounded transition-all cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Price checkout summaries */}
            {cart.length > 0 && (
              <div className="p-5 border-t border-[#E5DDD9] bg-[#EFE8E4]/50 space-y-4">
                <div className="space-y-2 text-xs text-[#7A6F6A]">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="text-[#2D221E] font-bold">Rs. {subtotal.toLocaleString()}</span>
                  </div>
                  
                  {/* Free shipping progress indicator */}
                  {!isFreeShipping && (
                    <div className="bg-[#C46A55]/5 border border-[#C46A55]/10 p-2.5 rounded text-[9px] text-[#C46A55] text-left">
                      Add <span className="font-bold">Rs. {(5000 - subtotal).toLocaleString()}</span> more to qualify for <strong>FREE DEWY SHIPPING!</strong>
                    </div>
                  )}

                  <div className="flex justify-between items-center">
                    <span>Logistics Fee</span>
                    <span className="text-[#2D221E]">
                      {isFreeShipping ? <strong className="text-[#C46A55]">FREE</strong> : `Rs. ${shippingFee.toLocaleString()}`}
                    </span>
                  </div>

                  <div className="flex justify-between text-xs font-bold border-t border-[#E5DDD9] pt-3 text-[#2D221E]">
                    <span className="font-display uppercase tracking-widest text-[10px]">Estimated Payload</span>
                    <span className="text-[#C46A55] font-bold text-sm">Rs. {total.toLocaleString()}</span>
                  </div>
                </div>

                {/* Secure checkout info */}
                <div className="flex items-start space-x-2 bg-white border border-[#E5DDD9] p-2.5 rounded text-[9px] text-[#7A6F6A] text-left">
                  <ShieldCheck className="w-4.5 h-4.5 text-[#C46A55] flex-shrink-0 mt-0.5" />
                  <span>100% Vegan Formulas. Secure SSL transactions. Cash on delivery accepted.</span>
                </div>

                {/* Checkout trigger */}
                <button
                  onClick={checkout}
                  className="w-full flex items-center justify-center space-x-2 bg-[#C46A55] hover:bg-[#2D221E] text-white font-bold text-xs py-3.5 rounded-full transition-all shadow-[0_4px_15px_rgba(196,106,85,0.15)] cursor-pointer uppercase"
                >
                  <span>PROCEED TO CHECKOUT</span>
                  <ArrowRight className="w-4.5 h-4.5" />
                </button>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}
