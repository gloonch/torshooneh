import React, { useState } from 'react';
import { useBasket } from '../context/BasketContext';
import { PRODUCTS } from '../App';

const BasketPanel = () => {
  const {
    basket,
    form,
    ui,
    meta,
    getTotalItems,
    increaseItem,
    decreaseItem,
    removeItem,
    clearBasket,
    updateForm,
    closeBasket,
    submitOrder,
    resetSubmitStatus
  } = useBasket();

  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [errors, setErrors] = useState({ phone: '', address: '' });

  // کپی کردن شماره سفارش
  const handleCopyOrderId = () => {
    if (meta.orderId) {
      navigator.clipboard.writeText(meta.orderId);
      // نمایش toast
      const event = new CustomEvent('show-toast', {
        detail: { message: 'شماره سفارش کپی شد' }
      });
      window.dispatchEvent(event);
    }
  };

  // فیلتر آیتم‌های موجود در سبد
  const basketItems = PRODUCTS.filter(item => basket[item.id]);
  const totalItems = getTotalItems();

  // محاسبه جمع کل مبلغ
  const calculateTotal = () => {
    return basketItems.reduce((sum, item) => {
      return sum + (item.price * basket[item.id]);
    }, 0);
  };

  // فرمت قیمت با جداکننده هزارگان
  const formatPrice = (price) => {
    return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };

  // Handle form validation
  const handlePhoneChange = (e) => {
    const value = e.target.value;
    updateForm('phone', value);
    
    // Clear error on change
    if (errors.phone) {
      setErrors(prev => ({ ...prev, phone: '' }));
    }
  };

  const handleAddressChange = (e) => {
    const value = e.target.value;
    updateForm('address', value);
    
    // Clear error on change
    if (errors.address) {
      setErrors(prev => ({ ...prev, address: '' }));
    }
  };

  const handleSubmit = async () => {
    // Reset errors
    setErrors({ phone: '', address: '' });
    resetSubmitStatus();

    // Submit
    await submitOrder(basketItems);
  };

  const handleClearBasket = () => {
    clearBasket();
    setShowClearConfirm(false);
  };

  if (!ui.isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 backdrop-blur-sm z-40 transition-opacity "
        onClick={closeBasket}
      />

      {/* Bottom Drawer Panel */}
      <div className="w-full max-w-xl mx-auto fixed bottom-0 left-0 right-0 max-h-[85vh] bg-black/30 backdrop-blur-2xl border-t border-white/20 shadow-2xl z-50 overflow-y-auto rounded-t-3xl animate-slide-up">
        <div className="p-6">
          {/* Drag Handle */}
          <div className="flex justify-center mb-4">
            <div className="w-12 h-1.5 bg-black/30 rounded-full"></div>
          </div>

          {/* Header */}
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              زنبیل خرید
            </h2>
            <button
              onClick={closeBasket}
              className="text-white/60 hover:text-white transition-colors"
              aria-label="بستن"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>

          {/* Success Message */}
          {ui.submitStatus === 'success' && (
            <div className="mb-6 bg-black/20 backdrop-blur-sm border border-white/30 rounded-2xl p-4">
              <div className="flex items-start gap-3">
                <svg className="w-6 h-6 text-torshoone-green flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div className="flex-1">
                  <h3 className="font-bold text-white mb-1">ثبت شد! 🌿</h3>
                  <p className="text-sm text-white/90 mb-3">{ui.message}</p>
                  {meta.orderId && (
                    <div className="space-y-2">
                      <label className="block text-white/70 text-xs">شماره سفارش:</label>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={meta.orderId}
                          disabled
                          className="flex-1 px-3 py-2 bg-black/40 border border-white/30 rounded-lg text-white text-sm font-mono"
                          dir="ltr"
                        />
                        <button
                          onClick={handleCopyOrderId}
                          className="px-4 py-2 bg-torshoone-green/20 hover:bg-torshoone-green/30 border border-torshoone-green/30 rounded-lg text-white transition-all flex items-center gap-2"
                          title="کپی شماره سفارش"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                          </svg>
                          <span className="text-xs">کپی</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Error Message */}
          {ui.submitStatus === 'error' && (
            <div className="mb-6 bg-black/20 backdrop-blur-sm border border-white/30 rounded-2xl p-4">
              <div className="flex items-start gap-3">
                <svg className="w-6 h-6 text-torshoone-accent flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div>
                  <h3 className="font-bold text-white mb-1">خطا</h3>
                  <p className="text-sm text-white/90">{ui.message}</p>
                </div>
              </div>
            </div>
          )}

          {/* Empty Basket */}
          {basketItems.length === 0 && ui.submitStatus !== 'success' && (
            <div className="text-center py-12">
              <svg className="w-20 h-20 mx-auto text-white/30 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              <p className="text-white/80 mb-4">زنبیل خالی است</p>
              <p className="text-sm text-white/60 mb-6">از بخش محصولات انتخاب کنید</p>
              <button
                onClick={closeBasket}
                className="bg-black/20 hover:bg-black/30 text-white px-6 py-2 rounded-full border border-white/30 transition-all backdrop-blur-sm"
              >
                مشاهده محصولات
              </button>
            </div>
          )}

          {/* Basket Items */}
          {basketItems.length > 0 && (
            <>
              <div className="space-y-3 mb-6">
                {basketItems.map(item => (
                  <div
                    key={item.id}
                    className="bg-black/20 backdrop-blur-sm rounded-2xl p-4 border border-white/30"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-bold text-white">{item.title}</h3>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-torshoone-accent hover:text-torshoone-accent/80 transition-colors"
                        aria-label="حذف"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </div>

                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => decreaseItem(item.id)}
                          className="w-8 h-8 rounded-full bg-black/30 hover:bg-black/40 flex items-center justify-center transition-all text-white"
                          aria-label="کاهش"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                          </svg>
                        </button>

                        <span className="font-bold text-lg text-white min-w-[2rem] text-center">
                          {basket[item.id]}
                        </span>

                        <button
                          onClick={() => increaseItem(item.id)}
                          className="w-8 h-8 rounded-full bg-black/30 hover:bg-black/40 flex items-center justify-center transition-all text-white"
                          aria-label="افزایش"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                          </svg>
                        </button>
                      </div>

                      <span className="text-sm text-white/70">عدد</span>
                    </div>

                    {/* قیمت هر آیتم */}
                    <div className="flex justify-between items-center text-sm pt-2 border-t border-white/20">
                      <span className="text-white/70">قیمت واحد:</span>
                      <span className="text-white font-semibold">{formatPrice(item.price)} تومان</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Total */}
              <div className="bg-black/30 backdrop-blur-sm rounded-2xl p-4 border border-white/40 mb-6">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-semibold text-white/80">تعداد کل:</span>
                  <span className="font-bold text-white">{totalItems} عدد</span>
                </div>
                <div className="flex justify-between items-center pt-2 border-t border-white/30">
                  <span className="font-bold text-white text-lg">جمع مبلغ:</span>
                  <span className="font-bold text-xl text-torshoone-orange">{formatPrice(calculateTotal())} تومان</span>
                </div>
              </div>

              {/* Form */}
              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-sm font-semibold text-white mb-2">
                    شماره موبایل *
                  </label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={handlePhoneChange}
                    placeholder="09xxxxxxxxx"
                    className="w-full px-4 py-3 rounded-xl bg-black/40 backdrop-blur-sm border border-white/50 focus:border-white focus:outline-none text-white placeholder-white/40"
                    dir="ltr"
                  />
                  {errors.phone && (
                    <p className="text-xs text-torshoone-accent mt-1">{errors.phone}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-white mb-2">
                    آدرس *
                  </label>
                  <textarea
                    value={form.address}
                    onChange={handleAddressChange}
                    placeholder="آدرس کامل خود را وارد کنید..."
                    rows={4}
                    className="w-full px-4 py-3 rounded-xl bg-black/40 backdrop-blur-sm border border-white/50 focus:border-white focus:outline-none text-white placeholder-white/40 resize-none"
                  />
                  {errors.address && (
                    <p className="text-xs text-torshoone-accent mt-1">{errors.address}</p>
                  )}
                </div>

                <p className="text-xs text-white/80 bg-black/20 backdrop-blur-sm rounded-lg p-3 border border-white/30">
                  💡 بین <strong>۸ تا ۱۳</strong> با شما تماس می‌گیریم تا آدرس و جزئیات را تأیید کنیم.
                </p>
              </div>

              {/* Actions */}
              <div className="space-y-3">
                <button
                  onClick={handleSubmit}
                  disabled={ui.submitStatus === 'submitting'}
                  className="w-full bg-torshoone-green hover:bg-torshoone-green/90 text-white font-bold py-4 rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg"
                >
                  {ui.submitStatus === 'submitting' ? (
                    <>
                      <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      در حال ثبت...
                    </>
                  ) : (
                    'ثبت سفارش'
                  )}
                </button>

                <button
                  onClick={() => setShowClearConfirm(true)}
                  className="w-full bg-black/20 hover:bg-black/30 backdrop-blur-sm text-white font-medium py-3 rounded-xl border border-white/30 transition-all"
                >
                  خالی کردن زنبیل
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Clear Confirmation Dialog */}
      {showClearConfirm && (
        <>
          <div 
            className="fixed inset-0 bg-black/50 z-[60]"
            onClick={() => setShowClearConfirm(false)}
          />
          <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-[70] w-[90%] max-w-md">
            <div className="backdrop-blur-xl bg-black/90 rounded-3xl p-6 border border-white/50 shadow-2xl">
              <h3 className="text-xl font-bold text-white mb-3">خالی کردن زنبیل؟</h3>
              <p className="text-white/70 mb-6">همه آیتم‌ها حذف شوند؟</p>
              <div className="flex gap-3">
                <button
                  onClick={handleClearBasket}
                  className="flex-1 bg-torshoone-accent hover:bg-torshoone-accent/90 text-white font-bold py-3 rounded-xl transition-all"
                >
                  بله، خالی کن
                </button>
                <button
                  onClick={() => setShowClearConfirm(false)}
                  className="flex-1 backdrop-blur-sm bg-black/50 hover:bg-black/60 text-white font-medium py-3 rounded-xl border border-white/50 transition-all"
                >
                  انصراف
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default BasketPanel;

