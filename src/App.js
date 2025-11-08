import React from 'react';
import './App.css';
import { BasketProvider, useBasket } from './context/BasketContext';
import Item from './components/Item';
import Navbar from './components/Navbar';
import BasketPanel from './components/BasketPanel';
import Toast from './components/Toast';
import torshiGhermez from './images/torshi_ghermez.png';
import torshiShoor from './images/torshi_shoor.png';
import torshiAnbe from './images/torshi_anbe.png';

export const PRODUCTS = [
  {
    id: 'torshi-ghermez',
    image: torshiGhermez,
    title: 'ترشی قرمز',
    description: 'یه قاشق ازش مزه‌ای میده که فقط سر سفره‌ی مادربزرگ چشیدی',
    weight: 2.00,
    price: 400000,
    badge: 'محصول ویژه',
    features: [
      {
        type: 'smell',
        label: 'بو',
        value: 'سرکه‌ی خوشبو با ردّ سیر تازه'
      },
      {
        type: 'texture',
        label: 'بافت',
        value: 'تردِ هویج و گل‌کلم، آبدارِ گوجه'
      },
      {
        type: 'taste',
        label: 'طعم',
        value: 'شروعِ ترش، اوجِ تند، پایانِ متعادل با نمک دریا'
      },
      {
        type: 'serve',
        label: 'پیشنهاد سرو',
        value: 'کنار کتلت، با لوبیاپلو'
      }
    ],
  },
  {
    id: 'torshi-shoor',
    image: torshiShoor,
    title: 'شور',
    description: 'لقمه‌ی خنکِ سفره، ترد و شفاف',
    weight: 3.00,
    price: 370000,
    badge: 'محصول جدید',
    features: [
      {
        type: 'smell',
        label: 'بو',
        value: 'سبزیِ معطر و سیرِ تازه با ردّ لطیفِ کرفس'
      },
      {
        type: 'texture',
        label: 'بافت',
        value: 'رشته‌های تردِ کلم سفید و هویج، خیارشورِ سفت و آبدار، ساقه‌های خوش‌جویده‌ی کرفس'
      },
      {
        type: 'taste',
        label: 'طعم',
        value: 'شورِ اندازه با خنکیِ خیارشور و گزگزِ ملایمِ فلفل'
      },
      {
        type: 'serve',
        label: 'پیشنهاد سرو',
        value: 'کنار نان و پنیر و سبزی؛ یا همراه کتلت/کوکو‌سبزی'
      }
    ],
    reverse: true
  },
  {
    id: 'torshi-anbe',
    image: torshiAnbe,
    title: 'ترشی انبه',
    description: 'آفتابی، ترش، تند و معطر',
    weight: 2.00,
    price: 500000,
    badge: 'محصول ویژه',
    features: [
      {
        type: 'smell',
        label: 'بو',
        value: 'سیر تازه با ادویه‌ی گرم و ردّ ملایم سیاهدانه'
      },
      {
        type: 'texture',
        label: 'بافت',
        value: 'برش‌های انبه‌ی نیمه‌سبز (کمی لِه‌شده)—لبه‌ها ترد، مغز آبدار'
      },
      {
        type: 'taste',
        label: 'طعم',
        value: 'شروعِ ترشِ سرکه، اوجِ تندِ فلفل (با دانه‌ها)، پایانِ متعادل با نمک دریا و عطر سیاهدانه'
      },
      {
        type: 'serve',
        label: 'پیشنهاد سرو',
        value: 'کنار ماهی و میگو، مرغ گریل یا رول‌های نان لواش'
      }
    ],
    ingredients: 'انبه سبز، فلفل سیاه، سیاهدانه، سیر، سرکه، نمک دریا، زردچوبه.'
  }
];

const AppContent = () => {
  const { addItem } = useBasket();

  return (
    <>
      {PRODUCTS.map((product, index) => (
        <div key={product.id} className={index > 0 ? 'mt-8' : ''}>
          <Item {...product} onAddToBasket={addItem} />
        </div>
      ))}
    </>
  );
};

function App() {
  return (
    <BasketProvider>
      <Toast />
      <BasketPanel />
      <div className="min-h-screen bg-gradient-to-br from-torshoone-green via-torshoone-orange to-purple-600 overflow-hidden">
      {/* Background decorative elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-96 h-96 bg-torshoone-green/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-torshoone-yellow/30 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-white/20 rounded-full blur-3xl"></div>
      </div>

      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <div className="relative z-10 pt-24">
        {/* Hero Section */}
        <section className="container mx-auto px-6 py-8">
          <div className="text-center max-w-4xl mx-auto">
            {/* Main Content */}
            <div className="p-6 mb-8">
              <div className="mb-6">
                <div className="inline-block backdrop-blur-sm bg-torshoone-accent/5 px-4 py-1.5 rounded-full border border-torshoone-orange/10 mb-4">
                  <span className="text-torshoone-accent font-semibold text-sm">عطر و طعمِ خانگی</span>
                </div>
                <h2 className="text-6xl font-bold mb-4 leading-relaxed">
                  <span className="glass-text">شیشه‌ی شفاف</span>
                  <br/>
                  <span className="pickle-text">دلِ راحت</span>
                </h2>
              </div>

              {/* Features Grid */}
              <div className="grid md:grid-cols-3 gap-4 mb-6 mt-32">
                <div className="backdrop-blur-sm bg-black/10 rounded-2xl p-4 border border-white/10 hover:bg-black/5 transition-all">
                  <div className="w-12 h-12 bg-torshoone-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-3 border border-torshoone-accent/10">
                    <svg className="w-6 h-6 text-torshoone-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-1">شفافیت کامل</h3>
                  <p className="text-white/70 text-sm">مواد اولیه رو می‌بینید</p>
                </div>

                <div className="backdrop-blur-sm bg-black/10 rounded-2xl p-4 border border-white/10 hover:bg-black/5 transition-all">
                  <div className="w-12 h-12 bg-torshoone-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-3 border border-torshoone-accent/10">
                    <svg className="w-6 h-6 text-torshoone-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-1">بهداشت حرفه‌ای</h3>
                  <p className="text-white/70 text-sm">با استانداردهای امروز</p>
                </div>

                <div className="backdrop-blur-sm bg-black/10 rounded-2xl p-4 border border-white/10 hover:bg-black/5 transition-all">
                  <div className="w-12 h-12 bg-torshoone-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-3 border border-torshoone-accent/10">
                    <svg className="w-6 h-6 text-torshoone-accent" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12,21.35L10.55,20.03C5.4,15.36 2,12.27 2,8.5C2,5.41 4.42,3 7.5,3C9.24,3 10.91,3.81 12,5.08C13.09,3.81 14.76,3 16.5,3C19.58,3 22,5.41 22,8.5C22,12.27 18.6,15.36 13.45,20.03L12,21.35Z"/>
                    </svg>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-1">مزه‌ی نوستالژیک</h3>
                  <p className="text-white/70 text-sm">یادِ مادربزرگ</p>
                </div>
              </div>

            </div>

            <div className="text-center mb-8 mt-20">
              <h2 className="text-4xl font-bold text-white mb-2" style={{ fontFamily: "'Vazirmatn', sans-serif", fontWeight: 800 }}>داستان ما</h2>
            </div>

            {/* Story Section */}
            <div className="my-12 max-w-5xl mx-auto">
              <div className="backdrop-blur-sm bg-black/5 rounded-3xl p-8 border border-white/10 text-right">
                <div className="mb-6">
                  <h3 className="text-3xl font-bold text-white mb-6">
                    چرا هنوز منتظریم تا ترشی «برسد»؟
                  </h3>
                </div>

                <div className="space-y-4 text-white/80 leading-relaxed text-lg">
                  <p>
                    <span className="font-bold ">بوی سرکه که در حیاط می‌پیچید</span>، می‌فهمیدیم پاییز رسیده.
                  </p>

                  <p>
                    همه‌ی خانواده دور هم؛ <span className="font-semibold text-white">کلم و هویج خرد کردن، سبزی‌های معطر</span>، دبه‌هایی که ردیف کنار دیوار می‌نشستند.
                    از همان روزِ اول، انتظار شروع می‌شد؛
                    هر روز از پشتِ شیشه نگاه می‌کردیم تا <span className="font-bold text-white" style={{ textShadow: '0 0 10px rgba(247, 235, 138, 0.3)' }}>«برسد»</span>.
                    برای مادربزرگ شاید چند هفته بود، <span className="font-semibold text-white">برای ما بچه‌ها یک عمر می‌گذشت</span> تا درِ دبه‌ها باز شود و سفره جان بگیرد.
                  </p>

                  <p className="pt-4 text-xl font-bold text-white text-center border-t border-white/20 pt-6">
                    امروز «ترشونه» همان داستان را زنده کرده و فراموش نمی کند
                     شما هم نگذارید خاطره‌ی سفره فراموش شود. 🌿
                  </p>
                </div>
              </div>
            </div>


            <div className="text-center mb-8 mt-40">
              <h2 className="text-4xl font-bold text-white mb-2" style={{ fontFamily: "'Vazirmatn', sans-serif", fontWeight: 800 }}>محصولات ما</h2>
            </div>
            {/* Products Section */}
            <div className="my-12">
              <AppContent />
            </div>

            {/* Contact Section */}
            <div className="my-12 max-w-2xl mx-auto">
              <div className="backdrop-blur-sm bg-black/5 rounded-3xl p-8 border border-white/10 text-center">
                <h3 className="text-2xl font-bold text-white mb-6">تماس با ما</h3>
                <div className="space-y-4 text-white/80">
                  {/*TODO: implement contact us form*/}
                  <a href="https://instagram.com/torshooneh" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-3 hover:text-torshoone-orange transition-colors">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M7.8,2H16.2C19.4,2 22,4.6 22,7.8V16.2A5.8,5.8 0 0,1 16.2,22H7.8C4.6,22 2,19.4 2,16.2V7.8A5.8,5.8 0 0,1 7.8,2M7.6,4A3.6,3.6 0 0,0 4,7.6V16.4C4,18.39 5.61,20 7.6,20H16.4A3.6,3.6 0 0,0 20,16.4V7.6C20,5.61 18.39,4 16.4,4H7.6M17.25,5.5A1.25,1.25 0 0,1 18.5,6.75A1.25,1.25 0 0,1 17.25,8A1.25,1.25 0 0,1 16,6.75A1.25,1.25 0 0,1 17.25,5.5M12,7A5,5 0 0,1 17,12A5,5 0 0,1 12,17A5,5 0 0,1 7,12A5,5 0 0,1 12,7M12,9A3,3 0 0,0 9,12A3,3 0 0,0 12,15A3,3 0 0,0 15,12A3,3 0 0,0 12,9Z"/>
                    </svg>
                    <span className="text-lg">torshooneh@</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="container mx-auto px-6 py-8 text-center">
          <div className="backdrop-blur-sm bg-black/5 rounded-2xl px-6 py-4 inline-block border border-white/10">
            <p className="text-white/70">
              © ۱۴۰۴ ترشونه - تمامی حقوق محفوظ است
            </p>
          </div>
        </footer>
      </div>
    </div>
    </BasketProvider>
  );
}

export default App;
