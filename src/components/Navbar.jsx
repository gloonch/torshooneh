import React, { useState, useEffect } from 'react';
import BasketIcon from './BasketIcon';
import OrderTracking from './OrderTracking';
import { useBasket } from '../context/BasketContext';
import logo from '../images/torshoone_logo.png';

const Navbar = () => {
  const [isTrackingOpen, setIsTrackingOpen] = useState(false);
  const { closeBasket } = useBasket();

  // Check for deep link on mount
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const trackParam = params.get('track');
    if (trackParam) {
      setIsTrackingOpen(true);
      closeBasket(); // بستن زنبیل اگر باز بود
    }
  }, [closeBasket]);

  // Toggle tracking panel
  const handleToggleTracking = () => {
    if (isTrackingOpen) {
      // اگر باز بود، ببند
      setIsTrackingOpen(false);
    } else {
      // اگر بسته بود، باز کن و زنبیل رو ببند
      setIsTrackingOpen(true);
      closeBasket();
    }
  };

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-[100] px-6 py-4">
        <div className="container mx-auto max-w-5xl">
          <div className="flex flex-row justify-between items-center backdrop-blur-xl bg-black/20 rounded-full px-8 py-2 border border-white/20 shadow-lg">
            <div className="flex justify-center items-center">
              <img src={logo} alt="ترشونه" className="h-16 pb-2" />
            </div>
            <div className="flex gap-3 items-center">
              <button
                onClick={handleToggleTracking}
                className="backdrop-blur-sm bg-black/5 hover:bg-black/10 transition-all px-4 py-3 rounded-full text-white font-medium border border-white/10 hover:border-white/20 flex items-center gap-2"
                title="پیگیری سفارش"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <span className="hidden sm:inline text-sm">پیگیری سفارش</span>
              </button>
              <BasketIcon onOpen={() => setIsTrackingOpen(false)} />
            <a
              href="https://instagram.com/torshooneh"
              target="_blank"
              rel="noopener noreferrer"
              className="backdrop-blur-sm hover:bg-black/10 transition-all px-4 py-3 rounded-full text-white font-medium border border-white/10 hover:border-white/20 flex items-center gap-2"
            >
              <span className="text-sm hidden sm:inline">torshooneh@</span>
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M7.8,2H16.2C19.4,2 22,4.6 22,7.8V16.2A5.8,5.8 0 0,1 16.2,22H7.8C4.6,22 2,19.4 2,16.2V7.8A5.8,5.8 0 0,1 7.8,2M7.6,4A3.6,3.6 0 0,0 4,7.6V16.4C4,18.39 5.61,20 7.6,20H16.4A3.6,3.6 0 0,0 20,16.4V7.6C20,5.61 18.39,4 16.4,4H7.6M17.25,5.5A1.25,1.25 0 0,1 18.5,6.75A1.25,1.25 0 0,1 17.25,8A1.25,1.25 0 0,1 16,6.75A1.25,1.25 0 0,1 17.25,5.5M12,7A5,5 0 0,1 17,12A5,5 0 0,1 12,17A5,5 0 0,1 7,12A5,5 0 0,1 12,7M12,9A3,3 0 0,0 9,12A3,3 0 0,0 12,15A3,3 0 0,0 15,12A3,3 0 0,0 12,9Z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </nav>

    {/* Order Tracking Panel */}
    <OrderTracking isOpen={isTrackingOpen} onClose={() => setIsTrackingOpen(false)} />
    </>
  );
};

export default Navbar;

