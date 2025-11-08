import React, { useState, useEffect } from 'react';
import { useBasket } from '../context/BasketContext';

const Toast = () => {
  const { ui } = useBasket();
  const [customToast, setCustomToast] = useState({ show: false, message: '' });

  // Listen for custom toast events
  useEffect(() => {
    const handleCustomToast = (event) => {
      setCustomToast({ show: true, message: event.detail.message });
      setTimeout(() => {
        setCustomToast({ show: false, message: '' });
      }, 3000);
    };

    window.addEventListener('show-toast', handleCustomToast);
    return () => window.removeEventListener('show-toast', handleCustomToast);
  }, []);

  // Show basket toast
  if (ui.showToast) {
    return (
      <div className="fixed top-24 right-6 z-50 animate-slide-in-right">
        <div className="backdrop-blur-xl bg-torshoone-green/90 text-white px-6 py-3 rounded-full border border-white/30 shadow-lg flex items-center gap-3">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span className="font-medium">{ui.toastMessage}</span>
        </div>
      </div>
    );
  }

  // Show custom toast
  if (customToast.show) {
    return (
      <div className="fixed top-24 right-6 z-50 animate-slide-in-right">
        <div className="backdrop-blur-xl bg-torshoone-green/90 text-white px-6 py-3 rounded-full border border-white/30 shadow-lg flex items-center gap-3">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span className="font-medium">{customToast.message}</span>
        </div>
      </div>
    );
  }

  return null;
};

export default Toast;

