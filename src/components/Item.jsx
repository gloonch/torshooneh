import React from 'react';

const Item = ({
  id,
  image,
  title,
  description,
  weight,
  price,
  badge = "محصول ویژه",
  features = [],
  buttonText = "سفارش",
  reverse = false,
  onAddToBasket
}) => {
  const getFeatureIcon = (type) => {
    switch(type) {
      case 'smell':
        return (
          <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        );
      case 'texture':
        return (
          <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
          </svg>
        );
      case 'taste':
        return (
          <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
          </svg>
        );
      case 'serve':
        return (
          <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
        );
      default:
        return null;
    }
  };

  const getFeatureBgColor = (type) => {
    switch(type) {
      case 'smell':
        return 'bg-torshoone-orange/10';
      case 'texture':
        return 'bg-torshoone-green-light/10';
      case 'taste':
        return 'bg-torshoone-accent/10';
      case 'serve':
        return 'bg-torshoone-cream/20';
      default:
        return 'bg-torshoone-green/10';
    }
  };

  return (
    <div className="backdrop-blur-sm bg-black/15 rounded-[3rem] overflow-hidden border border-white/10 hover:border-white/20 transition-all duration-500 min-h-[500px]">
      <div className={`grid md:grid-cols-2 h-full ${reverse ? 'md:grid-flow-dense' : ''}`}>
        {/* Image Side - Full Height with Fade */}
        <div className={`relative h-full min-h-[500px] overflow-hidden ${reverse ? 'md:col-start-2' : ''}`}>
          <img
            src={image}
            alt={title}
            className="absolute w-full h-full object-top product-image-fade"
          />

        </div>

        {/* Content Side */}
        <div className={`p-8 text-right flex flex-col justify-center relative z-10 ${reverse ? 'md:col-start-1' : ''}`}>
          {badge && (
            <div className={`inline-block backdrop-blur-sm bg-torshoone-accent/20 px-3 py-1.5 rounded-full border border-torshoone-accent/20 mb-4 self-end`}>
              <span className={`text-torshoone-accent font-semibold text-xs`}>{badge}</span>
            </div>
          )}

          <h3 className="text-4xl font-black text-white mb-4 tracking-tight">
            {title}
          </h3>

          <p className="text-xl text-white/80 mb-4 leading-relaxed font-medium">
            {description}
          </p>

          <div className="space-y-3 mb-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="backdrop-blur-sm bg-black/5 rounded-2xl p-3 border border-white/10 hover:bg-black/10 transition-all"
              >
                <div className="flex items-start gap-3">
                  <div className={`w-10 h-10 rounded-xl ${getFeatureBgColor(feature.type)} flex items-center justify-center flex-shrink-0`}>
                    {getFeatureIcon(feature.type)}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-white mb-1 text-base">{feature.label}</h4>
                    <p className="text-white/70 text-sm leading-relaxed">{feature.value}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-row justify-center items-center gap-4 mb-6">
            <div className="backdrop-blur-sm bg-torshoone-orange/20 rounded-2xl px-4 py-2 border border-torshoone-orange/30">
              <span className="text-white font-bold text-lg">{weight.toFixed(2)} کیلو</span>
            </div>
            <div className="backdrop-blur-sm bg-torshoone-green/20 rounded-2xl px-4 py-2 border border-torshoone-green/30">
              <span className="text-white font-bold text-lg">{price.toLocaleString('fa-IR')} تومان</span>
            </div>
          </div>

          <button
            onClick={() => onAddToBasket && onAddToBasket(id)}
            className="bg-gradient-to-r from-torshoone-accent to-torshoone-accent/80 hover:from-torshoone-accent/90 hover:to-torshoone-accent/70 text-white px-8 py-3 rounded-full text-lg font-bold shadow-lg hover:shadow-xl transition-all hover:scale-105 w-full md:w-auto"
          >
            {buttonText}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Item;

