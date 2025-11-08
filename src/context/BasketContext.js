import React, { createContext, useContext, useState, useCallback } from 'react';

const BasketContext = createContext();

export const useBasket = () => {
  const context = useContext(BasketContext);
  if (!context) {
    throw new Error('useBasket must be used within BasketProvider');
  }
  return context;
};

export const BasketProvider = ({ children }) => {
  // State: سبد خرید (Map از itemId -> quantity)
  const [basket, setBasket] = useState({});
  
  // State: فرم تماس
  const [form, setForm] = useState({
    phone: '',
    address: ''
  });
  
  // State: UI
  const [ui, setUi] = useState({
    isOpen: false,
    submitStatus: 'idle', // idle | submitting | success | error
    message: '',
    showToast: false,
    toastMessage: ''
  });
  
  // State: Meta
  const [meta, setMeta] = useState({
    createdAt: null,
    orderId: null
  });

  // محاسبه تعداد کل آیتم‌ها
  const getTotalItems = useCallback(() => {
    return Object.values(basket).reduce((sum, qty) => sum + qty, 0);
  }, [basket]);

  // افزودن آیتم به سبد
  const addItem = useCallback((itemId) => {
    setBasket(prev => ({
      ...prev,
      [itemId]: (prev[itemId] || 0) + 1
    }));
    
    // نمایش toast
    setUi(prev => ({
      ...prev,
      showToast: true,
      toastMessage: 'به زنبیل اضافه شد ✅',
      isOpen: true // باز کردن زنبیل
    }));
    
    // مخفی کردن toast بعد از 2 ثانیه
    setTimeout(() => {
      setUi(prev => ({ ...prev, showToast: false }));
    }, 2000);
  }, []);

  // کاهش تعداد آیتم
  const decreaseItem = useCallback((itemId) => {
    setBasket(prev => {
      const newQty = (prev[itemId] || 0) - 1;
      if (newQty <= 0) {
        const { [itemId]: removed, ...rest } = prev;
        return rest;
      }
      return { ...prev, [itemId]: newQty };
    });
  }, []);

  // افزایش تعداد آیتم
  const increaseItem = useCallback((itemId) => {
    setBasket(prev => ({
      ...prev,
      [itemId]: (prev[itemId] || 0) + 1
    }));
  }, []);

  // حذف آیتم
  const removeItem = useCallback((itemId) => {
    setBasket(prev => {
      const { [itemId]: removed, ...rest } = prev;
      return rest;
    });
  }, []);

  // خالی کردن سبد
  const clearBasket = useCallback(() => {
    setBasket({});
  }, []);

  // به‌روزرسانی فرم
  const updateForm = useCallback((field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
  }, []);

  // باز/بستن زنبیل
  const toggleBasket = useCallback(() => {
    setUi(prev => ({ ...prev, isOpen: !prev.isOpen }));
  }, []);

  const openBasket = useCallback(() => {
    setUi(prev => ({ ...prev, isOpen: true }));
  }, []);

  const closeBasket = useCallback(() => {
    setUi(prev => ({ ...prev, isOpen: false }));
  }, []);

  // اعتبارسنجی شماره موبایل
  const validatePhone = useCallback((phone) => {
    // حذف فاصله‌ها و کاراکترهای اضافی
    const cleaned = phone.replace(/\s+/g, '');
    
    // پذیرش 09xxxxxxxxx یا +989xxxxxxxxx
    const iranMobileRegex = /^(\+98|0)?9\d{9}$/;
    
    if (!iranMobileRegex.test(cleaned)) {
      return { valid: false, message: 'شماره موبایل نامعتبر است' };
    }
    
    // نرمال‌سازی به E.164
    let normalized = cleaned;
    if (normalized.startsWith('0')) {
      normalized = '+98' + normalized.substring(1);
    } else if (!normalized.startsWith('+98')) {
      normalized = '+98' + normalized;
    }
    
    return { valid: true, normalized };
  }, []);

  // اعتبارسنجی آدرس
  const validateAddress = useCallback((address) => {
    const trimmed = address.trim();
    
    if (trimmed.length < 10) {
      return { valid: false, message: 'آدرس باید حداقل ۱۰ کاراکتر باشد' };
    }
    
    if (trimmed.length > 350) {
      return { valid: false, message: 'آدرس باید حداکثر ۳۵۰ کاراکتر باشد' };
    }
    
    return { valid: true };
  }, []);

  // محاسبه بازه تماس
  const getCallTimeMessage = useCallback(() => {
    const now = new Date();
    const hour = now.getHours();
    
    // بازه تماس: 8 تا 13
    if (hour >= 8 && hour < 13) {
      return 'بین ۸ تا ۱۳ با شما تماس می‌گیریم تا آدرس و جزئیات را تأیید کنیم.';
    } else {
      return 'اولین ساعت کاری بعدی (از ۸ صبح) با شما تماس می‌گیریم تا آدرس و جزئیات را تأیید کنیم.';
    }
  }, []);

  // ساخت orderId یکتا
  const generateOrderId = useCallback(() => {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const hour = String(now.getHours()).padStart(2, '0');
    const minute = String(now.getMinutes()).padStart(2, '0');
    const random = Math.random().toString(36).substring(2, 6).toUpperCase();
    
    return `TRS-${year}${month}${day}-${hour}${minute}-${random}`;
  }, []);

  // ثبت سفارش
  const submitOrder = useCallback(async (items) => {
    // اعتبارسنجی سبد خالی
    if (Object.keys(basket).length === 0) {
      setUi(prev => ({
        ...prev,
        submitStatus: 'error',
        message: 'سبد خرید خالی است'
      }));
      return;
    }

    // اعتبارسنجی تلفن
    const phoneValidation = validatePhone(form.phone);
    if (!phoneValidation.valid) {
      setUi(prev => ({
        ...prev,
        submitStatus: 'error',
        message: phoneValidation.message
      }));
      return;
    }

    // اعتبارسنجی آدرس
    const addressValidation = validateAddress(form.address);
    if (!addressValidation.valid) {
      setUi(prev => ({
        ...prev,
        submitStatus: 'error',
        message: addressValidation.message
      }));
      return;
    }

    // شروع ارسال
    setUi(prev => ({ ...prev, submitStatus: 'submitting' }));

    try {
      const orderId = generateOrderId();
      const createdAt = new Date().toISOString();

      // ساخت payload
      const payload = {
        orderId,
        createdAt,
        items: items.filter(item => basket[item.id]).map(item => ({
          id: item.id,
          title: item.title,
          quantity: basket[item.id]
        })),
        contact: {
          phoneE164: phoneValidation.normalized,
          address: form.address.trim()
        },
        source: 'landing',
        siteVersion: 'v1',
        note: 'call-window 08:00-13:00'
      };

      console.log('📦 Order Payload:', payload);

      // TODO: ارسال به webhook/telegram/email
      // await fetch('/api/orders', { method: 'POST', body: JSON.stringify(payload) });

      // شبیه‌سازی تأخیر شبکه
      await new Promise(resolve => setTimeout(resolve, 1000));

      // موفقیت
      setMeta({ orderId, createdAt });
      setUi(prev => ({
        ...prev,
        submitStatus: 'success',
        message: getCallTimeMessage()
      }));

      // خالی کردن سبد
      clearBasket();

    } catch (error) {
      console.error('❌ Submit error:', error);
      setUi(prev => ({
        ...prev,
        submitStatus: 'error',
        message: 'ثبت ناموفق بود. لطفاً دوباره تلاش کنید یا با ما تماس بگیرید.'
      }));
    }
  }, [basket, form, validatePhone, validateAddress, generateOrderId, getCallTimeMessage, clearBasket]);

  // ریست وضعیت ارسال
  const resetSubmitStatus = useCallback(() => {
    setUi(prev => ({ ...prev, submitStatus: 'idle', message: '' }));
  }, []);

  const value = {
    basket,
    form,
    ui,
    meta,
    getTotalItems,
    addItem,
    decreaseItem,
    increaseItem,
    removeItem,
    clearBasket,
    updateForm,
    toggleBasket,
    openBasket,
    closeBasket,
    submitOrder,
    resetSubmitStatus,
    validatePhone,
    validateAddress,
    getCallTimeMessage
  };

  return (
    <BasketContext.Provider value={value}>
      {children}
    </BasketContext.Provider>
  );
};

