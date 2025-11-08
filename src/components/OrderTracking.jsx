import React, { useState, useEffect } from 'react';

// Mock data برای تست
const MOCK_ORDERS = {
  'TRS-20251108-0421': {
    orderId: 'TRS-20251108-0421',
    phone: '09123456789',
    status: 'awaiting_call',
    items: [
      { title: 'ترشی قرمز', quantity: 2 },
      { title: 'شور', quantity: 1 }
    ],
    address: 'تهران، خیابان جمهوری، کوچه شهید...',
    createdAt: '2025-11-08T10:30:00',
    cancelReason: null
  },
  'TRS-20251107-1234': {
    orderId: 'TRS-20251107-1234',
    phone: '09121234567',
    status: 'preparing',
    items: [
      { title: 'ترشی قرمز', quantity: 1 }
    ],
    address: 'تهران، خیابان ولیعصر، پلاک...',
    createdAt: '2025-11-07T14:20:00',
    cancelReason: null
  },
  'TRS-20251106-5678': {
    orderId: 'TRS-20251106-5678',
    phone: '09129876543',
    status: 'delivered',
    items: [
      { title: 'شور', quantity: 3 }
    ],
    address: 'تهران، خیابان انقلاب، نبش...',
    createdAt: '2025-11-06T09:15:00',
    cancelReason: null
  },
  'TRS-20251105-9999': {
    orderId: 'TRS-20251105-9999',
    phone: '09127777777',
    status: 'canceled',
    items: [
      { title: 'ترشی قرمز', quantity: 1 },
      { title: 'شور', quantity: 2 }
    ],
    address: 'تهران، خیابان آزادی...',
    createdAt: '2025-11-05T11:00:00',
    cancelReason: 'درخواست مشتری'
  }
};

const OrderTracking = ({ isOpen, onClose }) => {
  const [trackingCode, setTrackingCode] = useState('');
  const [last4Digits, setLast4Digits] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [orderData, setOrderData] = useState(null);

  // Reset form when panel closes
  useEffect(() => {
    if (!isOpen) {
      setTrackingCode('');
      setLast4Digits('');
      setError('');
      setOrderData(null);
    }
  }, [isOpen]);

  // Check for deep link on mount
  useEffect(() => {
    if (isOpen) {
      const params = new URLSearchParams(window.location.search);
      const trackParam = params.get('track');
      if (trackParam) {
        setTrackingCode(trackParam);
      }
    }
  }, [isOpen]);

  const validateTrackingCode = (code) => {
    // Format: TRS-YYYYMMDD-XXXX
    const regex = /^TRS-\d{8}-\d{4}$/i;
    return regex.test(code.toUpperCase());
  };

  const validateLast4 = (digits) => {
    return /^\d{4}$/.test(digits);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setOrderData(null);

    // Validation
    const cleanCode = trackingCode.trim().toUpperCase();
    const cleanDigits = last4Digits.trim();

    if (!validateTrackingCode(cleanCode)) {
      setError('کد پیگیری نامعتبر است.');
      return;
    }

    if (!validateLast4(cleanDigits)) {
      setError('۴ رقم آخر موبایل صحیح نیست.');
      return;
    }

    // Mock API call
    setLoading(true);
    
    setTimeout(() => {
      const order = MOCK_ORDERS[cleanCode];
      
      if (!order) {
        setError('کد پیگیری یافت نشد. لطفاً از پیام دریافتی پس از ثبت استفاده کنید.');
        setLoading(false);
        return;
      }

      // Check last 4 digits
      const orderLast4 = order.phone.slice(-4);
      if (orderLast4 !== cleanDigits) {
        setError('۴ رقم آخر موبایل صحیح نیست.');
        setLoading(false);
        return;
      }

      // Success
      setOrderData(order);
      setLoading(false);
    }, 800);
  };

  const getStatusInfo = (status) => {
    const statusMap = {
      received: { label: 'ثبت شد', color: 'torshoone-green', step: 1 },
      awaiting_call: { label: 'در انتظار تماس', color: 'torshoone-green', step: 2 },
      preparing: { label: 'در حال آماده‌سازی', color: 'yellow-500', step: 3 },
      packed: { label: 'بسته‌بندی شد', color: 'torshoone-orange', step: 4 },
      delivered: { label: 'تحویل شد', color: 'torshoone-green', step: 5 },
      canceled: { label: 'لغو شده', color: 'torshoone-accent', step: 0 }
    };
    return statusMap[status] || statusMap.received;
  };

  const getNextStepMessage = (status) => {
    const now = new Date();
    const hour = now.getHours();
    const isInCallWindow = hour >= 8 && hour < 13;

    switch (status) {
      case 'awaiting_call':
        return isInCallWindow 
          ? 'به‌زودی با شما تماس می‌گیریم تا آدرس را تأیید کنیم.'
          : 'اولین ساعت کاری بعدی (از ۸ صبح) با شما تماس می‌گیریم.';
      case 'preparing':
        return 'در حال آماده‌سازی؛ زمان تقریبی آماده‌شدن: امروز.';
      case 'packed':
        return 'مرسوله تحویل پیک شد.';
      case 'delivered':
        return 'سفارش تحویل شد—نوش جان! 🎉';
      case 'canceled':
        return 'سفارش لغو شد.';
      default:
        return 'سفارش شما ثبت شد.';
    }
  };

  const maskPhone = (phone) => {
    return `*** *** *${phone.slice(-3)}`;
  };

  const maskAddress = (address) => {
    const parts = address.split('،');
    if (parts.length > 1) {
      return `${parts[0]}، ${parts[1].substring(0, 15)}…`;
    }
    return address.substring(0, 20) + '…';
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div 
        className="fixed inset-0 backdrop-blur-sm z-40"
        onClick={onClose}
      />

      {/* Bottom Drawer Panel */}
      <div className="w-full max-w-xl mx-auto fixed bottom-0 left-0 right-0 max-h-[85vh] bg-black/30 backdrop-blur-2xl border-t border-white/20 shadow-2xl z-50 overflow-y-auto rounded-t-3xl animate-slide-up">
        {/* Drag Handle */}
        <div className="flex justify-center pt-3 pb-2">
          <div className="w-12 h-1 bg-black/30 rounded-full"></div>
        </div>

        {/* Header */}
        <div className="flex justify-between items-center px-6 pb-4">
          <h2 className="text-2xl font-bold text-white">پیگیری سفارش</h2>
          <button
            onClick={onClose}
            className="text-white/70 hover:text-white transition-colors p-2"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="px-6 pb-6">
          {!orderData ? (
            /* Form View */
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="bg-black/20 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                <p className="text-white/80 text-sm mb-4">
                  کد پیگیری را که پس از ثبت سفارش دریافت کرده‌اید وارد کنید.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-white/70 text-sm mb-2">کد پیگیری</label>
                    <input
                      type="text"
                      value={trackingCode}
                      onChange={(e) => setTrackingCode(e.target.value)}
                      placeholder="TRS-20251108-0421"
                      className="w-full px-4 py-3 bg-black/40 backdrop-blur-sm border border-white/30 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-torshoone-orange transition-colors"
                      dir="ltr"
                    />
                  </div>

                  <div>
                    <label className="block text-white/70 text-sm mb-2">۴ رقم آخر موبایل</label>
                    <input
                      type="text"
                      value={last4Digits}
                      onChange={(e) => setLast4Digits(e.target.value.replace(/\D/g, '').slice(0, 4))}
                      placeholder="1234"
                      maxLength={4}
                      className="w-full px-4 py-3 bg-black/40 backdrop-blur-sm border border-white/30 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-torshoone-orange transition-colors"
                      dir="ltr"
                    />
                  </div>
                </div>

                {error && (
                  <div className="mt-4 p-3 bg-torshoone-accent/20 border border-torshoone-accent/30 rounded-xl">
                    <p className="text-white text-sm">{error}</p>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full mt-6 px-6 py-3 bg-torshoone-orange hover:bg-torshoone-orange/80 disabled:bg-black/30 text-white font-bold rounded-xl transition-all disabled:cursor-not-allowed"
                >
                  {loading ? 'در حال دریافت اطلاعات…' : 'نمایش وضعیت'}
                </button>

                <p className="text-white/50 text-xs mt-4 text-center">
                  برای حفظ حریم خصوصی، فقط خلاصه سفارش نمایش داده می‌شود.
                </p>
              </div>
            </form>
          ) : (
            /* Result View */
            <div className="space-y-4">
              {/* Status */}
              <div className="bg-black/20 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-white font-bold text-lg">وضعیت سفارش</h3>
                  <span className={`px-4 py-2 bg-${getStatusInfo(orderData.status).color}/20 border border-${getStatusInfo(orderData.status).color}/30 rounded-full text-white text-sm font-semibold`}>
                    {getStatusInfo(orderData.status).label}
                  </span>
                </div>

                {/* Next Step Message */}
                <div className="bg-black/30 rounded-xl p-4 mb-4">
                  <p className="text-white/90 text-sm">{getNextStepMessage(orderData.status)}</p>
                </div>

                {/* Cancel Reason */}
                {orderData.cancelReason && (
                  <div className="bg-torshoone-accent/20 border border-torshoone-accent/30 rounded-xl p-4">
                    <p className="text-white text-sm">دلیل لغو: {orderData.cancelReason}</p>
                  </div>
                )}
              </div>

              {/* Order Summary */}
              <div className="bg-black/20 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                <h3 className="text-white font-bold text-lg mb-4">خلاصه سفارش</h3>
                
                <div className="space-y-3">
                  {/* Items */}
                  <div>
                    <p className="text-white/70 text-sm mb-2">محصولات:</p>
                    {orderData.items.map((item, idx) => (
                      <p key={idx} className="text-white text-sm">• {item.title} × {item.quantity} شیشه</p>
                    ))}
                  </div>

                  {/* Order ID */}
                  <div className="pt-3 border-t border-white/10">
                    <p className="text-white/70 text-sm">شناسه سفارش:</p>
                    <p className="text-white text-sm font-mono" dir="ltr">{orderData.orderId}</p>
                  </div>

                  {/* Masked Phone */}
                  <div>
                    <p className="text-white/70 text-sm">موبایل:</p>
                    <p className="text-white text-sm" dir="ltr">{maskPhone(orderData.phone)}</p>
                  </div>

                  {/* Masked Address */}
                  <div>
                    <p className="text-white/70 text-sm">آدرس:</p>
                    <p className="text-white text-sm">{maskAddress(orderData.address)}</p>
                  </div>

                  {/* Call Window Note */}
                  <div className="bg-black/30 rounded-xl p-3 mt-3">
                    <p className="text-white/80 text-xs">📞 بازه تماس: ۸ تا ۱۳</p>
                  </div>
                </div>
              </div>

              {/* Search Again Button */}
              <button
                onClick={() => setOrderData(null)}
                className="w-full px-6 py-3 bg-black/30 hover:bg-black/40 text-white font-semibold rounded-xl transition-all border border-white/20"
              >
                جستجوی کد دیگر
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default OrderTracking;

