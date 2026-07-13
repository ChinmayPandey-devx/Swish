import React, { useState, useEffect } from 'react';
import { 
  Star, 
  Clock, 
  Search, 
  ShoppingCart, 
  MessageCircle, 
  ChevronRight, 
  ChevronDown, 
  ChevronUp, 
  CheckCircle2, 
  XCircle, 
  AlertTriangle,
  Info,
  MapPin,
  Utensils,
  Coffee,
  Moon
} from 'lucide-react';
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { motion, AnimatePresence } from 'framer-motion';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

// --- MOCK DATA ---

const MOCK_FOOD_ITEMS = [
  { id: 1, name: "Masala Chai + Poha", category: "morning", price: 149, gradient: "from-amber-200 to-orange-300" },
  { id: 2, name: "Idli Sambar", category: "morning", price: 120, gradient: "from-yellow-100 to-amber-200" },
  { id: 3, name: "Dal Khichdi Bowl", category: "afternoon", price: 210, gradient: "from-orange-200 to-red-300" },
  { id: 4, name: "Paneer Tikka Wrap", category: "afternoon", price: 249, gradient: "from-red-200 to-orange-400" },
  { id: 5, name: "Maggi + Cheese", category: "night", price: 110, gradient: "from-yellow-200 to-yellow-400" },
  { id: 6, name: "Chicken Biryani", category: "night", price: 320, gradient: "from-red-300 to-red-500" },
];

const TABS = [
  { id: 'honesty', label: 'Delivery Honesty' },
  { id: 'wallet', label: 'Wallet Clarity' },
  { id: 'shelf', label: 'Right Now Shelf' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState('honesty');
  const [isAfter, setIsAfter] = useState(false);

  return (
    <div className="flex justify-center items-center min-h-screen bg-neutral-200 p-4 font-sans selection:bg-swish-primary/30 text-gray-900">
      
      {/* Device Frame */}
      <div className="relative w-full max-w-[390px] h-[844px] bg-swish-bg rounded-[45px] shadow-2xl overflow-hidden border-[12px] border-neutral-900 flex flex-col">
        
        {/* Dynamic Island / Notch Area */}
        <div className="absolute top-0 inset-x-0 h-7 flex justify-center z-50">
          <div className="w-32 h-6 bg-neutral-900 rounded-b-3xl"></div>
        </div>

        {/* Global Header */}
        <div className="pt-12 pb-4 px-5 bg-white border-b border-gray-100 flex items-center justify-between shrink-0 relative z-40 shadow-sm">
          <div className="flex items-center gap-1.5">
            <div className="w-8 h-8 rounded-full bg-swish-primary flex items-center justify-center">
              <Star className="w-5 h-5 text-white fill-current" />
            </div>
            <span className="font-extrabold text-2xl tracking-tight text-gray-900">swish</span>
          </div>
          
          {/* Global Toggle */}
          <div className="flex items-center gap-2 bg-gray-100 p-1 rounded-full border border-gray-200 shadow-inner">
            <button
              onClick={() => setIsAfter(false)}
              className={cn(
                "px-3 py-1.5 rounded-full text-xs font-bold transition-all duration-300",
                !isAfter ? "bg-white text-gray-900 shadow-sm" : "text-gray-500 hover:text-gray-700"
              )}
            >
              Current
            </button>
            <button
              onClick={() => setIsAfter(true)}
              className={cn(
                "px-3 py-1.5 rounded-full text-xs font-bold transition-all duration-300",
                isAfter ? "bg-swish-primary text-white shadow-md" : "text-gray-500 hover:text-gray-700"
              )}
            >
              Proposed
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="px-3 pt-3 pb-2 bg-white shrink-0 z-30">
          <div className="flex bg-gray-100/80 p-1 rounded-2xl relative">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "flex-1 py-2 text-[11px] font-bold uppercase tracking-wider rounded-xl transition-all duration-300 relative z-10",
                  activeTab === tab.id ? "text-white" : "text-gray-500 hover:text-gray-700"
                )}
              >
                {tab.label}
              </button>
            ))}
            {/* Animated Tab Background */}
            <div 
              className="absolute top-1 bottom-1 w-[32.5%] bg-swish-secondary rounded-xl transition-all duration-300 ease-out shadow-sm"
              style={{ 
                left: `calc(${TABS.findIndex(t => t.id === activeTab) * 33.33}% + 4px)` 
              }}
            />
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden relative bg-swish-bg custom-scrollbar">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab + (isAfter ? 'after' : 'before')}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="min-h-full pb-20"
            >
              {activeTab === 'honesty' && <KitchenLoadTab isAfter={isAfter} />}
              {activeTab === 'wallet' && <WalletClarityTab isAfter={isAfter} />}
              {activeTab === 'shelf' && <RightNowShelfTab isAfter={isAfter} />}
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}

// ============================================================================
// TAB 1: KITCHEN LOAD INDICATOR
// ============================================================================

function KitchenLoadTab({ isAfter }) {
  const [loadState, setLoadState] = useState('moderate'); // light, moderate, heavy

  const getLoadDetails = () => {
    switch (loadState) {
      case 'light': return { label: 'Light Load', color: 'text-swish-success', bg: 'bg-swish-success/10', bar: 'bg-swish-success', eta: '10-12 mins' };
      case 'heavy': return { label: 'Heavy Load', color: 'text-swish-danger', bg: 'bg-swish-danger/10', bar: 'bg-swish-danger', eta: '18-20 mins' };
      case 'moderate':
      default: return { label: 'Moderate Load', color: 'text-swish-warning', bg: 'bg-swish-warning/10', bar: 'bg-swish-warning', eta: '14-16 mins' };
    }
  };

  const loadDetails = getLoadDetails();

  return (
    <div className="p-4 space-y-6">
      {!isAfter ? (
        // BEFORE STATE
        <div className="space-y-4">
          <div className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="font-bold text-lg mb-1">Your Cart</h3>
                <p className="text-gray-500 text-sm">2 items from Swish Kitchen</p>
              </div>
              <div className="bg-swish-primary text-white px-3 py-1.5 rounded-full text-sm font-bold flex items-center gap-1.5">
                <Clock className="w-4 h-4" />
                10 mins
              </div>
            </div>
            
            <div className="space-y-3">
              {[1, 2].map(i => (
                <div key={i} className="flex gap-3 items-center">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-200 to-amber-300"></div>
                  <div className="flex-1">
                    <p className="font-semibold text-sm">Signature Item {i}</p>
                    <p className="text-xs text-gray-500">₹149</p>
                  </div>
                </div>
              ))}
            </div>
            
            <button className="w-full mt-6 bg-swish-primary text-white py-3.5 rounded-2xl font-bold text-lg shadow-lg shadow-swish-primary/30">
              Place Order • ₹298
            </button>
          </div>

          {/* Post-order simulation (Before) */}
          <div className="mt-8 relative">
            <div className="absolute inset-0 bg-gray-900/5 backdrop-blur-[1px] rounded-3xl" />
            <div className="relative bg-white rounded-3xl p-5 border border-gray-200 shadow-md">
              <div className="flex items-center gap-3 mb-4 text-swish-danger">
                <AlertTriangle className="w-5 h-5" />
                <span className="font-bold">Order Delayed</span>
              </div>
              
              <div className="bg-gray-100 p-4 rounded-2xl mb-4 relative">
                <div className="absolute -left-2 top-4 w-4 h-4 bg-gray-100 rotate-45" />
                <p className="text-gray-700 text-sm font-medium">
                  We're experiencing a sudden spike in orders in your area. Please bear with us.
                </p>
              </div>

              <div className="border-t border-gray-100 pt-4 flex items-start gap-2">
                <Info className="w-4 h-4 text-swish-danger shrink-0 mt-0.5" />
                <p className="text-xs font-bold text-swish-danger uppercase tracking-wide">
                  This user placed 15 orders. 0 arrived within 10 minutes.
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : (
        // AFTER STATE
        <div className="space-y-6">
          
          {/* Interactive Controller (Simulation) */}
          <div className="bg-gray-100 rounded-2xl p-2 border border-gray-200 shadow-inner">
            <div className="flex text-xs font-bold text-center mb-1 text-gray-500 px-2 uppercase tracking-wide">
              Simulate Kitchen Load
            </div>
            <div className="flex gap-1">
              {['light', 'moderate', 'heavy'].map(state => (
                <button
                  key={state}
                  onClick={() => setLoadState(state)}
                  className={cn(
                    "flex-1 py-2 rounded-xl text-xs font-bold capitalize transition-all",
                    loadState === state 
                      ? "bg-white shadow-sm text-gray-900" 
                      : "text-gray-500 hover:text-gray-700"
                  )}
                >
                  {state}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-3xl p-5 shadow-lg border border-gray-100 relative overflow-hidden">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="font-bold text-lg mb-1">Your Cart</h3>
                <p className="text-gray-500 text-sm">2 items from Swish Kitchen</p>
              </div>
            </div>
            
            {/* Live Kitchen Load Indicator */}
            <motion.div 
              layout
              className={cn("mb-6 p-4 rounded-2xl transition-colors duration-500 border", loadDetails.bg, loadDetails.color.replace('text', 'border').replace('/10', '/30'))}
            >
              <div className="flex justify-between items-end mb-2">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wide mb-1 opacity-80 flex items-center gap-1.5">
                    <span className="relative flex h-2 w-2">
                      <span className={cn("animate-ping absolute inline-flex h-full w-full rounded-full opacity-75", loadDetails.bar)}></span>
                      <span className={cn("relative inline-flex rounded-full h-2 w-2", loadDetails.bar)}></span>
                    </span>
                    Live Kitchen Load
                  </p>
                  <p className={cn("font-extrabold text-lg", loadDetails.color)}>{loadDetails.label}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-1">Est. Delivery</p>
                  <p className="font-extrabold text-2xl text-gray-900 tracking-tight">
                    {loadDetails.eta}
                  </p>
                </div>
              </div>
              
              <div className="h-1.5 w-full bg-gray-200 rounded-full overflow-hidden">
                <motion.div 
                  className={cn("h-full rounded-full", loadDetails.bar)}
                  initial={false}
                  animate={{ 
                    width: loadState === 'light' ? '30%' : loadState === 'moderate' ? '65%' : '95%' 
                  }}
                  transition={{ type: 'spring', stiffness: 100 }}
                />
              </div>
            </motion.div>
            
            <div className="space-y-3">
              {[1, 2].map(i => (
                <div key={i} className="flex gap-3 items-center opacity-80">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-200 to-amber-300"></div>
                  <div className="flex-1">
                    <p className="font-semibold text-sm">Signature Item {i}</p>
                    <p className="text-xs text-gray-500">₹149</p>
                  </div>
                </div>
              ))}
            </div>
            
            <button className="w-full mt-6 bg-swish-primary text-white py-3.5 rounded-2xl font-bold text-lg shadow-lg shadow-swish-primary/30 active:scale-95 transition-transform">
              Place Order • ₹298
            </button>
          </div>

          <div className="px-4 text-center">
            <p className="text-sm font-medium text-gray-500 italic">
              "We'd rather tell you 18 minutes and deliver in 15, than promise 10 and deliver in 25."
            </p>
          </div>

        </div>
      )}
    </div>
  );
}

// ============================================================================
// TAB 2: WALLET CLARITY
// ============================================================================

function WalletClarityTab({ isAfter }) {
  const [walletExpanded, setWalletExpanded] = useState(false);
  const [attemptedApply, setAttemptedApply] = useState(false);
  const cartTotal = 220;
  const threshold = 300;
  const deficit = threshold - cartTotal;
  const progressPercent = Math.min((cartTotal / threshold) * 100, 100);

  return (
    <div className="p-4 space-y-6">
      {!isAfter ? (
        // BEFORE STATE
        <div className="space-y-4">
          <div className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100">
            {/* Confusing Wallet Badge */}
            <div className="flex justify-between items-center bg-gray-50 p-3 rounded-2xl mb-6 border border-gray-100">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-swish-primary/10 flex items-center justify-center">
                  <Star className="w-4 h-4 text-swish-primary" />
                </div>
                <span className="font-bold text-sm">Swish Wallet</span>
              </div>
              <div className="bg-swish-success text-white px-2 py-1 rounded-lg text-xs font-bold">
                ₹500 referral credit
              </div>
            </div>

            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Item Total</span>
                <span className="font-medium">₹{cartTotal}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Delivery Fee</span>
                <span className="font-medium">₹30</span>
              </div>
            </div>

            {/* Vague Apply Credit Action */}
            <div className="border-t border-gray-100 pt-4">
              <div className="flex justify-between items-center mb-3">
                <span className="font-bold text-sm">Apply Credit</span>
                <button 
                  onClick={() => setAttemptedApply(true)}
                  className="text-swish-primary font-bold text-sm"
                >
                  Apply
                </button>
              </div>
              
              {attemptedApply && (
                <motion.div 
                  initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }}
                  className="text-xs text-swish-danger font-medium bg-swish-danger/10 p-2 rounded-lg"
                >
                  Cannot apply this credit to your current order.
                </motion.div>
              )}
            </div>
            
            <button className="w-full mt-6 bg-swish-primary text-white py-3.5 rounded-2xl font-bold text-lg shadow-lg shadow-swish-primary/30">
              Pay ₹{cartTotal + 30}
            </button>
          </div>

          {/* Contradictory Banner */}
          <div className="bg-gradient-to-r from-swish-secondary to-swish-primary rounded-2xl p-4 text-white shadow-md flex items-center justify-between">
            <div>
              <p className="font-extrabold text-lg leading-tight">₹20 OFF</p>
              <p className="text-xs font-medium opacity-90">On every product in menu!</p>
            </div>
            <div className="bg-white/20 p-2 rounded-xl backdrop-blur-sm">
              <Star className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>
      ) : (
        // AFTER STATE
        <div className="space-y-4">
          <div className="bg-white rounded-3xl p-5 shadow-lg border border-gray-100">
            
            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Item Total</span>
                <span className="font-medium">₹{cartTotal}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Delivery Fee</span>
                <span className="font-medium">₹30</span>
              </div>
            </div>

            {/* Smart Wallet Section */}
            <div className="bg-gray-50 rounded-2xl border border-gray-200 overflow-hidden transition-all duration-300">
              <button 
                onClick={() => setWalletExpanded(!walletExpanded)}
                className="w-full flex items-center justify-between p-4 bg-white"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-swish-primary/10 flex items-center justify-center">
                    <Star className="w-5 h-5 text-swish-primary" />
                  </div>
                  <div className="text-left">
                    <p className="font-bold text-gray-900">Your Credits</p>
                    <p className="text-xs text-swish-primary font-semibold">₹500 Available</p>
                  </div>
                </div>
                {walletExpanded ? <ChevronUp className="w-5 h-5 text-gray-400" /> : <ChevronDown className="w-5 h-5 text-gray-400" />}
              </button>

              <AnimatePresence>
                {walletExpanded && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="border-t border-gray-100 bg-gray-50"
                  >
                    <div className="p-4 space-y-4">
                      {/* Credit Item 1 */}
                      <div className="bg-white p-3 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-1 h-full bg-swish-danger" />
                        <div className="flex justify-between items-start mb-2 pl-2">
                          <div>
                            <p className="font-bold text-sm">₹500 Referral Credit</p>
                            <p className="text-xs text-gray-500 mt-0.5">Valid on orders above ₹300</p>
                          </div>
                          <span className="bg-gray-100 text-gray-500 px-2 py-0.5 rounded text-[10px] font-bold uppercase">Locked</span>
                        </div>
                        
                        <div className="pl-2 mt-3">
                          <div className="flex justify-between text-[11px] font-semibold text-gray-600 mb-1.5">
                            <span>Cart: ₹{cartTotal}</span>
                            <span className="text-swish-danger">Add ₹{deficit} more</span>
                          </div>
                          <div className="h-1.5 w-full bg-gray-200 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-swish-primary rounded-full" 
                              style={{ width: `${progressPercent}%` }}
                            />
                          </div>
                        </div>
                      </div>

                      {/* Credit Item 2 - Active */}
                      <div className="bg-white p-3 rounded-xl border border-swish-primary/30 shadow-sm relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-1 h-full bg-swish-primary" />
                        <div className="flex justify-between items-start pl-2">
                          <div>
                            <p className="font-bold text-sm text-gray-900">₹20 Welcome Bonus</p>
                            <p className="text-xs text-gray-500 mt-0.5">No minimum order</p>
                          </div>
                          <button className="bg-swish-primary text-white px-3 py-1.5 rounded-lg text-xs font-bold shadow-sm active:scale-95 transition-transform">
                            Apply
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            
            <button className="w-full mt-6 bg-swish-primary text-white py-3.5 rounded-2xl font-bold text-lg shadow-lg shadow-swish-primary/30">
              Pay ₹{cartTotal + 30}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// TAB 3: RIGHT NOW SHELF
// ============================================================================

function RightNowShelfTab({ isAfter }) {
  const [timeOfDay, setTimeOfDay] = useState('morning'); // morning, afternoon, night

  const getTimeConfig = () => {
    switch (timeOfDay) {
      case 'morning': return { label: '8:00 AM', icon: Coffee, title: 'Your usual', desc: 'Based on 4 recent morning orders' };
      case 'afternoon': return { label: '1:00 PM', icon: Utensils, title: 'Lunch rush pick', desc: 'Popular in your area right now' };
      case 'night': return { label: '10:00 PM', icon: Moon, title: 'Late night favorite', desc: 'Your go-to midnight snack' };
    }
  };

  const config = getTimeConfig();
  const Icon = config.icon;
  const suggestedItems = MOCK_FOOD_ITEMS.filter(i => i.category === timeOfDay);

  return (
    <div className="pb-10 relative">
      {!isAfter ? (
        // BEFORE STATE
        <div className="space-y-6">
          <div className="px-4 pt-4">
            <div className="bg-white p-3 rounded-2xl flex items-center gap-3 shadow-sm border border-gray-100">
              <Search className="w-5 h-5 text-gray-400" />
              <input 
                type="text" 
                placeholder="Search for food..." 
                className="bg-transparent outline-none text-sm font-medium w-full"
                disabled
              />
            </div>
          </div>

          <div className="px-4">
            <h2 className="font-extrabold text-xl mb-4">Popular Now</h2>
            <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
              {[1, 2, 3].map(i => (
                <div key={i} className="min-w-[140px] bg-white p-2 rounded-2xl shadow-sm border border-gray-100">
                  <div className="h-28 rounded-xl bg-gradient-to-br from-gray-200 to-gray-300 mb-2"></div>
                  <p className="font-bold text-sm">Generic Item {i}</p>
                  <p className="text-xs text-gray-500">₹199</p>
                </div>
              ))}
            </div>
          </div>
          
          <div className="px-4">
            <h2 className="font-extrabold text-xl mb-4">New Arrivals</h2>
            <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
              {[4, 5, 6].map(i => (
                <div key={i} className="min-w-[140px] bg-white p-2 rounded-2xl shadow-sm border border-gray-100">
                  <div className="h-28 rounded-xl bg-gradient-to-br from-gray-200 to-gray-300 mb-2"></div>
                  <p className="font-bold text-sm">Generic Item {i}</p>
                  <p className="text-xs text-gray-500">₹249</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        // AFTER STATE
        <div className="space-y-6">
          
          {/* Time Simulator */}
          <div className="px-4 pt-4 sticky top-0 z-20">
            <div className="bg-white/80 backdrop-blur-md rounded-2xl p-2 border border-gray-200 shadow-sm">
              <div className="flex text-xs font-bold text-center mb-1 text-gray-500 px-2 uppercase tracking-wide justify-between items-center">
                <span>Simulate Time</span>
                <span className="text-swish-primary bg-swish-primary/10 px-2 py-0.5 rounded-full">{config.label}</span>
              </div>
              <div className="flex gap-1 mt-2">
                {['morning', 'afternoon', 'night'].map(time => (
                  <button
                    key={time}
                    onClick={() => setTimeOfDay(time)}
                    className={cn(
                      "flex-1 py-1.5 rounded-xl text-xs font-bold capitalize transition-all",
                      timeOfDay === time 
                        ? "bg-gray-900 text-white shadow-sm" 
                        : "text-gray-500 hover:text-gray-700 bg-gray-100"
                    )}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="px-4 pt-2">
            <div className="bg-white p-3 rounded-2xl flex items-center gap-3 shadow-sm border border-gray-100">
              <Search className="w-5 h-5 text-gray-400" />
              <input 
                type="text" 
                placeholder="Search for food..." 
                className="bg-transparent outline-none text-sm font-medium w-full"
                disabled
              />
            </div>
          </div>

          {/* Right Now Shelf */}
          <div className="px-4">
            <motion.div 
              layout
              className="bg-gradient-to-br from-swish-secondary to-swish-primary rounded-3xl p-1 shadow-lg"
            >
              <div className="bg-white rounded-[22px] p-4 h-full relative overflow-hidden">
                {/* Decorative BG element */}
                <div className="absolute -right-6 -top-6 w-24 h-24 bg-swish-primary/5 rounded-full blur-xl" />
                
                <div className="flex items-center gap-2 mb-4 relative z-10">
                  <div className="bg-swish-primary text-white p-1.5 rounded-lg shadow-sm">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <h2 className="font-extrabold text-lg text-gray-900 leading-tight">Right Now</h2>
                    <p className="text-[11px] font-bold text-swish-primary uppercase tracking-wide">
                      {config.title}
                    </p>
                  </div>
                </div>

                <div className="space-y-3 relative z-10">
                  <AnimatePresence mode="popLayout">
                    {suggestedItems.map(item => (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ type: "spring", stiffness: 300, damping: 25 }}
                        className="flex gap-3 items-center bg-gray-50 p-2.5 rounded-2xl border border-gray-100"
                      >
                        <div className={cn("w-16 h-16 rounded-xl bg-gradient-to-br shadow-inner", item.gradient)}></div>
                        <div className="flex-1">
                          <p className="font-bold text-sm text-gray-900">{item.name}</p>
                          <p className="text-xs text-gray-500 font-medium mb-1">₹{item.price}</p>
                          <p className="text-[10px] text-gray-400 font-semibold leading-tight flex items-center gap-1">
                            <Star className="w-3 h-3 fill-swish-primary text-swish-primary" />
                            {config.desc}
                          </p>
                        </div>
                        <button className="bg-white border border-gray-200 shadow-sm text-swish-primary w-8 h-8 rounded-full flex items-center justify-center shrink-0 active:scale-95 transition-transform">
                          <span className="font-bold text-lg leading-none mb-0.5">+</span>
                        </button>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="px-4 mt-2">
            <div className="border border-swish-primary/20 bg-swish-primary/5 rounded-2xl p-4 flex gap-3 items-start">
              <Star className="w-5 h-5 text-swish-primary shrink-0 fill-swish-primary/20" />
              <p className="text-sm font-medium text-gray-700 italic">
                <span className="font-bold text-gray-900">No other app knows what you eat at {config.label.split(' ')[0]} within 1km.</span> That's the edge.
              </p>
            </div>
          </div>

        </div>
      )}
    </div>
  );
}
