
import React from 'react';

interface HeroProps {
  onShopNow: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onShopNow }) => {
  return (
    <section className="relative h-[600px] flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <img 
          alt="Sushi and Asian Cuisine" 
          className="w-full h-full object-cover" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBjUs7bqesyIZ1_xMeixmSyV7YwFzOUw_SJnkCa6RKBL9kdthHkmjvOaMw3BrsxJCfs9jAm0Kjh8hYfFaoyNezq6yX31c8sWADwf-yEhx-43axHZTA8-sFop6jPg0xDwCcELqrIeJnNVDvg9wA7rYSKeXadoQK5CkXksTInucFobr7dHhls_vFQ7BxL_2ssoZX30im4wtgwF_8F0nxEZP0IUibYP20A26msG-NSDw4PtO7b0jZPh-mwhxp37jZdHZxd_leRORxCEeeU" 
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent"></div>
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        <div className="max-w-2xl animate-fade-in-up">
          <span className="inline-block px-4 py-1.5 bg-primary/20 text-primary border border-primary/30 rounded-full text-sm font-bold mb-6">
            GET 25% OFF NOW
          </span>
          <h1 className="text-6xl md:text-7xl font-extrabold text-white leading-tight mb-6 tracking-tight">
            Find Everything <br/>For <span className="text-primary">Foodies</span>
          </h1>
          <p className="text-gray-300 text-lg mb-8 max-w-md leading-relaxed">
            Experience the finest Asian and fast food delivered right to your doorstep. Fresh ingredients, authentic tastes.
          </p>
          <div className="flex flex-wrap gap-4">
            <button 
              onClick={onShopNow}
              className="bg-primary text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-primary-dark hover:scale-105 transition-all shadow-xl shadow-primary/20"
            >
              Shop Now
            </button>
            <button className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-10 py-4 rounded-full font-bold text-lg hover:bg-white/20 transition-all">
              View Details
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
