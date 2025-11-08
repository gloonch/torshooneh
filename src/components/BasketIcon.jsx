import React from 'react';
import { useBasket } from '../context/BasketContext';

const BasketIcon = ({ onOpen }) => {
  const { getTotalItems, toggleBasket } = useBasket();
  const totalItems = getTotalItems();

  const handleClick = () => {
    toggleBasket();
    if (onOpen) {
      onOpen(); // بستن پیگیری سفارش
    }
  };

  return (
    <button
      onClick={handleClick}
      className="relative backdrop-blur-sm bg-black/5 hover:bg-black/10 transition-all px-4 py-3 rounded-full text-white font-medium border border-white/10 hover:border-white/20 flex items-center gap-2"
      aria-label="زنبیل خرید"
    >
      {/* آیکون سبد */}
      <svg 
        className="w-6 h-6" 
        fill="none" 
        stroke="currentColor" 
        viewBox="0 0 24 24"
      >
        <path 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          strokeWidth={2} 
          d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" 
        />
      </svg>

      {/* Badge تعداد */}
      {totalItems > 0 && (
        <span className="absolute -top-1 -right-1 bg-torshoone-accent text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center animate-pulse">
          {totalItems}
        </span>
      )}

      {/* متن */}
      <span className="text-sm hidden sm:inline">زنبیل</span>
    </button>
  );
};

export default BasketIcon;

