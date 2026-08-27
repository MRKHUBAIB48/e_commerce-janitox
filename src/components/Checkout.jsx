import React from 'react';
import { Lock, CreditCard, Landmark, Send, CheckCircle } from 'lucide-react';

export default function Checkout({ cart, clearCart, setNotification, setActiveTab }) {
  const [step, setStep] = React.useState(1);
  const [loading, setLoading] = React.useState(false);
  const [progress, setProgress] = React.useState(0);
  const [payMethod, setPayMethod] = React.useState('cod');
  const [formData, setFormData] = React.useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: 'Lahore',
    cardName: '',
    cardNumber: '',
    cardExpiry: '',
    cardCvv: '',
  });

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const isFreeShipping = subtotal >= 5000;
  const shippingFee = subtotal > 0 ? (isFreeShipping ? 0 : 300) : 0;
  const total = subtotal + shippingFee;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleNextStep = (e) => {
    e.preventDefault();
    if (step === 1 && (!formData.email || !formData.address || !formData.phone || !formData.name)) {
      setNotification('SHIPPING ERROR: Please fill in all recipient fields.');
      return;
    }
    setStep(step + 1);
  };

  const executeOrder = () => {
    setLoading(true);
    setProgress(0);

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setLoading(false);
            setStep(4);
            clearCart();
            setNotification('ORDER COMMITTED: Beauty drop prepared for dispatch.');
          }, 3000);
          return 100;
        }
        return prev + 10;
      });
    }, 120);
  };

  if (cart.length === 0 && step !== 4) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center space-y-5 font-sans text-[#2D221E] bg-[#FAF2EE]">
        <div className="w-16 h-16 rounded-full border border-[#E5DDD9] bg-[#EFE8E4]/50 flex items-center justify-center mx-auto text-[#D57E6F]">
          <Lock className="w-5 h-5" />
        </div>
        <div>
          <h2 className="font-display text-xs font-bold tracking-widest uppercase">CHECKOUT SECURED | LOCKED</h2>
          <p className="text-[#7A6F6A] text-[10px] mt-2 max-w-xs mx-auto leading-relaxed">
            Please add beauty formulations to your bag to initialize secure checkout coordinates.
          </p>
        </div>
        <button
          onClick={() => setActiveTab('catalog')}
          className="bg-[#C46A55] text-[#FAF2EE] hover:bg-[#2D221E] font-bold text-xs tracking-wider px-6 py-3.5 rounded-full transition-all border border-[#C46A55] uppercase"
        >
          BROWSE BEAUTY CATALOG
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto px-4 py-12 font-sans text-[#2D221E] bg-[#FAF2EE]">
      
      {/* Checkout Window Frame */}
      <div className="border border-[#E5DDD9] bg-[#EFE8E4]/20 rounded-2xl overflow-hidden relative text-xs">
        
        {/* Top dusty rose brand color border */}
        <div className="h-[3px] w-full bg-[#C46A55]"></div>

        {/* Secure Banner */}
        <div className="bg-[#EFE8E4] p-4 border-b border-[#E5DDD9] flex items-center justify-between">
          <span className="font-display font-bold text-[#2D221E] uppercase tracking-widest">SECURE CHECKOUT</span>
          <div className="flex items-center space-x-1 text-[#C46A55] font-bold text-[9px] uppercase tracking-widest">
            <span>SSL SECURED</span>
          </div>
        </div>

        {/* Form Content */}
        <div className="p-6 space-y-6">
          
          {loading ? (
            /* SIMULATED TRANSACTING LOADING STATE */
            <div className="py-12 space-y-6 text-center">
              <div className="w-12 h-12 rounded-full border-2 border-dashed border-[#C46A55] border-t-transparent animate-spin mx-auto"></div>
              <div className="space-y-2">
                <h3 className="text-[#C46A55] font-display text-xs font-bold uppercase tracking-wider">
                  SAVING SECURE ORDER MANIFEST
                </h3>
                <p className="text-[#7A6F6A] text-[10px] max-w-xs mx-auto leading-relaxed">
                  Reserving cosmetic stock drops... Committing total of Rs. {total.toLocaleString()} to secure gateway logs.
                </p>
              </div>

              {/* Progress gauge */}
              <div className="max-w-xs mx-auto space-y-2 pt-2">
                <div className="flex justify-between text-[9px] text-[#7A6F6A] font-mono">
                  <span>PROCESSING</span>
                  <span>{progress}%</span>
                </div>
                <div className="w-full h-1 bg-white rounded-full overflow-hidden border border-[#E5DDD9]">
                  <div 
                    className="h-full bg-[#C46A55] transition-all duration-150"
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
              </div>
            </div>
          ) : step === 1 ? (
            /* STEP 1: SHIPPING DETAILS */
            <form onSubmit={handleNextStep} className="space-y-4 text-left">
              <h3 className="font-display font-bold text-[#2D221E] border-b border-[#E5DDD9] pb-2 text-[10px] uppercase tracking-wider">
                01. Delivery Destination Details
              </h3>

              <div className="space-y-1.5">
                <label className="text-[#7A6F6A] text-[8.5px] font-bold uppercase tracking-wider">Recipient Name</label>
                <input
                  type="text"
                  required
                  name="name"
                  placeholder="Ayesha Ali"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full bg-white border border-[#E5DDD9] focus:border-[#C46A55] rounded p-3 text-xs outline-none focus:bg-white transition-all text-[#2D221E]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[#7A6F6A] text-[8.5px] font-bold uppercase tracking-wider">Email Address</label>
                <input
                  type="email"
                  required
                  name="email"
                  placeholder="ayesha@jtx-beauty.com"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full bg-white border border-[#E5DDD9] focus:border-[#C46A55] rounded p-3 text-xs outline-none focus:bg-white transition-all text-[#2D221E]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[#7A6F6A] text-[8.5px] font-bold uppercase tracking-wider">Phone Contact</label>
                  <input
                    type="tel"
                    required
                    name="phone"
                    placeholder="+92 300 1234567"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full bg-white border border-[#E5DDD9] focus:border-[#C46A55] rounded p-3 text-xs outline-none focus:bg-white transition-all text-[#2D221E]"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[#7A6F6A] text-[8.5px] font-bold uppercase tracking-wider">City</label>
                  <select
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    className="w-full bg-white border border-[#E5DDD9] focus:border-[#C46A55] rounded p-3 text-xs outline-none transition-all text-[#2D221E]"
                  >
                    <option value="Lahore">Lahore</option>
                    <option value="Karachi">Karachi</option>
                    <option value="Islamabad">Islamabad</option>
                    <option value="Faisalabad">Faisalabad</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[#7A6F6A] text-[8.5px] font-bold uppercase tracking-wider">Shipping Address</label>
                <input
                  type="text"
                  required
                  name="address"
                  placeholder="CCA Block 2, Phase 5 DHA"
                  value={formData.address}
                  onChange={handleInputChange}
                  className="w-full bg-white border border-[#E5DDD9] focus:border-[#C46A55] rounded p-3 text-xs outline-none focus:bg-white transition-all text-[#2D221E]"
                />
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  type="submit"
                  className="bg-[#C46A55] text-[#FAF2EE] hover:bg-[#2D221E] font-bold text-xs tracking-widest px-6 py-3 rounded-full cursor-pointer transition-all border border-[#C46A55] uppercase shadow-[0_4px_10px_rgba(196,106,85,0.15)]"
                >
                  Proceed to Payment
                </button>
              </div>
            </form>
          ) : step === 2 ? (
            /* STEP 2: PAYMENT METHOD */
            <div className="space-y-6 text-left">
              <h3 className="font-display font-bold text-[#2D221E] border-b border-[#E5DDD9] pb-2 text-[10px] uppercase tracking-wider">
                02. Payment Protocol Details
              </h3>

              {/* Selector Tabs */}
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setPayMethod('cod')}
                  className={`flex flex-col items-center justify-center p-4 rounded-xl border text-center transition-all cursor-pointer ${
                    payMethod === 'cod'
                      ? 'border-[#C46A55] bg-[#C46A55]/5 text-[#C46A55] font-bold'
                      : 'border-[#E5DDD9] hover:border-gray-500 text-[#7A6F6A] hover:text-[#2D221E] bg-white'
                  }`}
                >
                  <Landmark className="w-5 h-5 mb-1.5" />
                  <span className="text-[9px] uppercase tracking-wider">Cash on Delivery</span>
                </button>

                <button
                  onClick={() => setPayMethod('card')}
                  className={`flex flex-col items-center justify-center p-4 rounded-xl border text-center transition-all cursor-pointer ${
                    payMethod === 'card'
                      ? 'border-[#C46A55] bg-[#C46A55]/5 text-[#C46A55] font-bold'
                      : 'border-[#E5DDD9] hover:border-gray-500 text-[#7A6F6A] hover:text-[#2D221E] bg-white'
                  }`}
                >
                  <CreditCard className="w-5 h-5 mb-1.5" />
                  <span className="text-[9px] uppercase tracking-wider">Credit Card</span>
                </button>
              </div>

              {payMethod === 'card' ? (
                <div className="space-y-4 pt-2 bg-white p-4 rounded-xl border border-[#E5DDD9] animate-fadeIn">
                  <div className="space-y-1">
                    <label className="text-[#7A6F6A] text-[8px] font-bold uppercase tracking-wider">Cardholder Name</label>
                    <input
                      type="text"
                      name="cardName"
                      placeholder="Ayesha Ali"
                      value={formData.cardName}
                      onChange={handleInputChange}
                      className="w-full bg-[#FAF2EE] border border-[#E5DDD9] focus:border-[#C46A55] rounded p-2.5 text-xs outline-none text-[#2D221E]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[#7A6F6A] text-[8px] font-bold uppercase tracking-wider">Card Number</label>
                    <input
                      type="text"
                      name="cardNumber"
                      placeholder="4000 1234 5678 9012"
                      value={formData.cardNumber}
                      onChange={handleInputChange}
                      className="w-full bg-[#FAF2EE] border border-[#E5DDD9] focus:border-[#C46A55] rounded p-2.5 text-xs outline-none text-[#2D221E]"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[#7A6F6A] text-[8px] font-bold uppercase tracking-wider">Expiration Date</label>
                      <input
                        type="text"
                        name="cardExpiry"
                        placeholder="MM/YY"
                        value={formData.cardExpiry}
                        onChange={handleInputChange}
                        className="w-full bg-[#FAF2EE] border border-[#E5DDD9] focus:border-[#C46A55] rounded p-2.5 text-xs outline-none text-[#2D221E]"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[#7A6F6A] text-[8px] font-bold uppercase tracking-wider">Security CVV</label>
                      <input
                        type="password"
                        name="cardCvv"
                        placeholder="***"
                        value={formData.cardCvv}
                        onChange={handleInputChange}
                        className="w-full bg-[#FAF2EE] border border-[#E5DDD9] focus:border-[#C46A55] rounded p-2.5 text-xs outline-none text-[#2D221E]"
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="p-4 bg-white rounded-xl border border-[#E5DDD9] text-[#7A6F6A] leading-relaxed text-left animate-fadeIn">
                  🎉 <strong>Cash on Delivery Active:</strong> You will pay the courier in cash upon package drop.
                </div>
              )}

              {/* Action buttons */}
              <div className="flex justify-between pt-4">
                <button
                  onClick={() => setStep(1)}
                  className="border border-[#E5DDD9] hover:border-gray-500 text-[#7A6F6A] hover:text-[#2D221E] px-5 py-3 rounded-full cursor-pointer transition-all text-xs font-bold uppercase tracking-wider bg-white"
                >
                  Back
                </button>

                <button
                  onClick={() => setStep(3)}
                  className="bg-[#C46A55] text-[#FAF2EE] hover:bg-[#2D221E] font-bold text-xs tracking-widest px-6 py-3 rounded-full cursor-pointer transition-all border border-[#C46A55] uppercase shadow-[0_4px_10px_rgba(196,106,85,0.15)]"
                >
                  Verify Order
                </button>
              </div>
            </div>
          ) : step === 3 ? (
            /* STEP 3: ORDER SUMMARY */
            <div className="space-y-6 text-left">
              <h3 className="font-display font-bold text-[#2D221E] border-b border-[#E5DDD9] pb-2 text-[10px] uppercase tracking-wider">
                03. Summary Verification Logs
              </h3>

              <div className="space-y-3 text-xs text-[#7A6F6A]">
                <div className="flex justify-between border-b border-[#E5DDD9] pb-2 font-bold text-[#7A6F6A] text-[8px] uppercase tracking-widest">
                  <span>ORDER DETAILS</span>
                  <span>STATUS</span>
                </div>
                <div className="flex justify-between">
                  <span>Recipient:</span>
                  <span className="text-[#2D221E] font-bold">{formData.name}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping Destination:</span>
                  <span className="text-[#2D221E] font-bold truncate max-w-[240px]">{formData.address}, {formData.city}</span>
                </div>
                <div className="flex justify-between">
                  <span>Logistics Protocol:</span>
                  <span className="text-[#C46A55] font-bold uppercase">{payMethod === 'cod' ? 'CASH ON DELIVERY' : 'CREDIT CARD'}</span>
                </div>
                
                <div className="flex justify-between border-t border-dashed border-[#E5DDD9] pt-3 text-[11px] font-bold text-[#C46A55]">
                  <span>Total Payload Invoice:</span>
                  <span>Rs. {total.toLocaleString()}</span>
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex justify-between pt-4">
                <button
                  onClick={() => setStep(2)}
                  className="border border-[#E5DDD9] hover:border-gray-500 text-[#7A6F6A] hover:text-[#2D221E] px-5 py-3 rounded-full cursor-pointer transition-all text-xs font-bold uppercase tracking-wider bg-white"
                >
                  Back
                </button>

                <button
                  onClick={executeOrder}
                  className="flex items-center space-x-2 bg-[#C46A55] hover:bg-[#2D221E] text-white text-xs font-bold tracking-widest px-6 py-4 rounded-full cursor-pointer transition-all shadow-[0_4px_15px_rgba(196,106,85,0.15)] uppercase"
                >
                  <span>Commit Order</span>
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : (
            /* STEP 4: ORDER PLACED SUCCESS RECEIPT */
            <div className="py-8 text-center space-y-6 bg-white rounded-xl p-4 border border-[#E5DDD9]">
              <div className="w-14 h-14 rounded-full bg-[#C46A55]/10 border border-[#C46A55]/30 flex items-center justify-center mx-auto text-[#C46A55]">
                <CheckCircle className="w-6 h-6" />
              </div>

              <div className="space-y-2">
                <h3 className="text-[#C46A55] font-display text-xs font-bold uppercase tracking-wider">
                  ORDER PLACED SUCCESSFULLY!
                </h3>
                <p className="text-[#7A6F6A] text-[10px] max-w-sm mx-auto leading-relaxed">
                  Your cosmetics allocations are locked for shipping. A confirmation invoice receipt has been sent to your email.
                </p>
              </div>

              {/* Invoice details */}
              <div className="max-w-md mx-auto p-4 rounded-xl border border-[#E5DDD9] bg-[#FAF2EE] text-left space-y-2 text-[9px] text-[#7A6F6A]">
                <div className="flex justify-between font-bold text-[#2D221E] border-b border-[#E5DDD9] pb-1.5">
                  <span>ORDER INVOICE</span>
                  <span className="text-[#C46A55]">STATUS: PREPARING</span>
                </div>
                <div className="flex justify-between">
                  <span>Invoice ID:</span>
                  <span className="text-[#2D221E] font-bold">#JTX-CO-9281-26</span>
                </div>
                <div className="flex justify-between">
                  <span>Recipient:</span>
                  <span className="text-[#2D221E] font-bold">{formData.name}</span>
                </div>
                <div className="flex justify-between">
                  <span>Destination:</span>
                  <span className="text-[#2D221E] truncate max-w-[200px]">{formData.address}, {formData.city}</span>
                </div>
                <div className="flex justify-between">
                  <span>Logistics Fee:</span>
                  <span className="text-[#2D221E]">{isFreeShipping ? 'FREE' : `Rs. ${shippingFee.toLocaleString()}`}</span>
                </div>
                <div className="flex justify-between pt-1.5 border-t border-[#E5DDD9] text-[#C46A55] font-bold text-xs">
                  <span>Total Payload:</span>
                  <span>Rs. {total.toLocaleString()}</span>
                </div>
              </div>

              <div className="pt-4">
                <button
                  onClick={() => {
                    setStep(1);
                    setActiveTab('catalog');
                  }}
                  className="bg-[#C46A55] text-white hover:bg-[#2D221E] text-xs font-bold tracking-wider px-6 py-3.5 rounded-full transition-all cursor-pointer shadow border border-[#C46A55]"
                >
                  RETURN TO HOME
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
