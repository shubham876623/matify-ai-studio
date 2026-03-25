import React from 'react';
import Footer from 'common/Footer';

const Billing = () => {
  const plans = [
    {
      name: 'Basic',
      price: '$9/mo',
      billed: 'Billed annually',
      buttonText: 'Select Plan',
      buttonColor: 'bg-white text-black hover:bg-gray-100',
      borderColor: 'border-gray-700',
      bgColor: 'bg-gray-900/80',
      features: [
        '150 credits/month',
        '2 concurrent generations',
        'Higgsfield Soul & Character Creation',
        'Video Models: Lite, Standard',
      ],
    },
    {
      name: 'Pro',
      price: '$17.4/mo',
      originalPrice: '$29',
      billed: 'Billed annually',
      badge: 'Top Choice',
      badgeColor: 'bg-[radial-gradient(circle_at_50%_45%,#C6E216_0%,#0CAE00_100%)] shadow-[0px_6px_12px_0px_rgba(69,199,7,0.16)]',
      buttonText: 'Select Plan',
      buttonColor: 'bg-[#BDE516] text-black hover:bg-[#A8D014]',
      borderColor: 'border-[#BDE516]',
      bgColor: 'bg-[rgba(25,25,25,0.95)]',
      bgImage: 'linear-gradient(0deg, rgba(86, 194, 9, 0.24) 0%, rgba(86, 194, 9, 0.24) 100%)',
      features: [
        '600 credits/month',
        '3 concurrent generations',
        'Soul, Character Creation',
        'Video Models: Lite, Standard, Turbo, Veo3',
        'Image-editing features',
        'Start & End Frame control',
      ],
      // Add the image URL here
      // imageUrl: 'https://higgsfield.ai/subscriptions/subscription-2.svg',
    },
    {
      name: 'Ultimate',
      price: '$29.4/mo',
      originalPrice: '$49',
      billed: 'Billed annually',
      buttonText: 'Select Plan',
      buttonColor: 'bg-white text-black hover:bg-gray-100',
      borderColor: 'border-blue-400',
      bgColor: 'bg-[rgba(25,25,25,0.95)]',
      bgImage: 'linear-gradient(0deg, rgba(54, 205, 255, 0.05) 0%, rgba(54, 205, 255, 0.05) 100%)',
      features: [
        '1200 credits/month',
        '4 concurrent generations',
        'Soul, Character creation, UGC Builder',
        'Video Models: Lite, Standard, Turbo, Veo3',
        'Image-editing features',
        'Start & End Frame control',
        'Preview upcoming features',
      ],
    },
    {
      name: 'Creator',
      price: '$149.4/mo',
      originalPrice: '$249',
      billed: 'Billed annually',
      badge: 'Special Offer',
      badgeColor: 'bg-[linear-gradient(0deg,rgba(255,237,33,0.16),rgba(255,237,33,0.16)),radial-gradient(32.86%_208.82%_at_50%_45.45%,#F920D1_0%,#ED1572_100%)] shadow-[0px_12px_24px_0px_rgba(255,0,91,0.16)]',
      buttonText: 'Select Plan',
      buttonColor: 'bg-white text-black hover:bg-gray-100',
      borderColor: 'border-[#ED1572]',
      bgColor: 'bg-[rgba(81,22,47,0.64)]',
      bgImage: 'linear-gradient(0deg, rgba(81, 22, 47, 0.64) 0%, rgba(81, 22, 47, 0.64) 100%)',
      features: [
        '6000 credits/month',
        '8 concurrent generations',
        'Soul, Character creation, UGC Builder',
        'Video Models: Lite, Standard, Turbo, Veo3',
        'Image-editing features',
        'Start & End Frame control',
        'Preview upcoming features',
        '5 Creative Boards',
        '15% Off Extra Credits',
      ],
    },
  ];

  return (
    <>
      <div className="flex justify-center items-center px-4 gap-2 py-10 flex-col min-h-screen subscription-page background-dots">
        <div className="floating-particles">
          {[...Array(5)].map((_, i) => <div key={i} className="particle"></div>)}
        </div>

        <div className="w-full flex flex-col gap-2 md:gap-4 items-center justify-center relative z-10 text-center">
          <header className="grid grid-flow-row-dense gap-3 mb-2">
            <h1 className={`font-grotesk text-h5 text-primary font-bold md:text-h1 animated-title fade-in-stagger`}>
              Pick your plan
            </h1>
            <p className="text-base md:text-lg text-white/70 max-w-2xl">
              Get access to more generations and priority access to new features
            </p>
          </header>
        </div>

        <div className="w-full max-w-[90rem] relative z-10 mt-8">
          <div className="grid gap-4 md:gap-3 grid-cols-1 md:grid-cols-2 xl:grid-cols-4 justify-center">
            {plans.map((plan, index) => (
              <div key={index} className={`relative flex flex-col h-full transition-all duration-300 overflow-hidden rounded-sm border ${plan.borderColor} p-px`}>
                {/* Add the image container here for the Pro plan */}
                {plan.imageUrl && (
                  <div className="absolute top-0 right-0 w-24 h-24 overflow-hidden">
                    <img 
                      src={plan.imageUrl} 
                      alt="" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <div
                  className="flex flex-col h-full rounded-[0px] overflow-hidden p-4 md:p-6 "
                  style={{ background: plan.bgColor, backgroundImage: plan.bgImage }}
                >
                  {/* Card Header */}
                  <div className="mb-4">
                    <div className="flex flex-col gap-3">
                      <div className="flex items-center justify-between gap-4">
                        <h3 className="text-white text-xl font-bold font-grotesk">{plan.name}</h3>
                        {plan.badge && (
                          <span className={`whitespace-nowrap max-h-6 inline-flex items-center px-2 py-1.5 rounded-sm text-white text-[10px] font-grotesk font-bold uppercase ${plan.badgeColor}`}>
                            {plan.badge}
                          </span>
                        )}
                      </div>
                      <div className="flex flex-col items-start">
                        <div className="flex items-baseline gap-2.5">
                          {plan.originalPrice && (
                            <span className="text-lg text-pink-400 line-through">
                              {plan.originalPrice}
                            </span>
                          )}
                          <span className="text-white text-2xl font-semibold font-grotesk">{plan.price}</span>
                        </div>
                        <span className="text-white/60 text-xs mt-1">{plan.billed}</span>
                      </div>
                    </div>
                  </div>

                  {/* Features List */}
                  <div className="space-y-2.5 h-full mb-6">
                    {plan.features.map((feature, i) => (
                      <div key={i} className="flex items-start gap-2.5">
                        <div className="w-3.5 h-3.5 rounded-full flex items-center justify-center shrink-0 mt-1" style={{ background: '#BDE516' }}>
                          <svg width="10" height="10" viewBox="0 0 24 24" className="text-black font-bold">
                            <path fillRule="evenodd" clipRule="evenodd" d="M9.99999 15.1715L19.192 5.97852L20.607 7.39252L9.99999 17.9995L3.63599 11.6355L5.04999 10.2215L9.99999 15.1715Z" fill="currentColor"></path>
                          </svg>
                        </div>
                        <span className="text-white/90 text-sm leading-relaxed">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* Action Button - Pushed to bottom */}
                  <div className="mt-auto">
                    <button className={`w-full py-3 px-6 rounded-sm font-semibold text-base transition-all duration-300 transform hover:scale-105 ${plan.buttonColor}`}>
                      {plan.buttonText}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Billing;