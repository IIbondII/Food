
import React from 'react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (p: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  return (
    <div className="bg-white dark:bg-surface-dark rounded-3xl p-6 border border-gray-100 dark:border-white/5 hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/5 transition-all group flex flex-col">
      <div className="relative h-56 mb-6 overflow-hidden rounded-2xl bg-gray-100 dark:bg-black/20 flex items-center justify-center">
        <img 
          alt={product.name} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
          src={product.image} 
        />
        <div className="absolute top-4 left-4 flex flex-col gap-2">
           {product.isChefChoice && (
             <span className="bg-primary text-white text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider">Chef's Choice</span>
           )}
           {product.isSpicy && (
             <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded flex items-center gap-1 uppercase">
               <span className="material-symbols-outlined text-[10px]">local_fire_department</span> Spicy
             </span>
           )}
        </div>
        <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0 duration-300">
          <button className="w-10 h-10 rounded-full bg-white dark:bg-background-dark flex items-center justify-center text-gray-400 hover:text-primary shadow-xl border border-gray-100 dark:border-white/10">
            <span className="material-symbols-outlined text-xl">favorite</span>
          </button>
          <button className="w-10 h-10 rounded-full bg-white dark:bg-background-dark flex items-center justify-center text-gray-400 hover:text-primary shadow-xl border border-gray-100 dark:border-white/10">
            <span className="material-symbols-outlined text-xl">visibility</span>
          </button>
        </div>
      </div>
      
      <div className="flex justify-between items-start mb-2">
        <h3 className="font-bold text-lg group-hover:text-primary transition-colors">{product.name}</h3>
        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest bg-gray-100 dark:bg-white/5 px-2 py-1 rounded">{product.calories} kcal</span>
      </div>
      
      <div className="flex items-center gap-1 mb-4">
        {[...Array(5)].map((_, i) => (
          <span key={i} className={`material-symbols-outlined text-sm ${i < Math.floor(product.rating) ? 'text-primary fill-1' : 'text-gray-300'}`}>
            star
          </span>
        ))}
        <span className="text-xs font-bold ml-1 text-gray-400">{product.rating}</span>
      </div>

      <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2 mb-6 flex-1">
        {product.description}
      </p>
      
      <div className="flex items-center justify-between">
        <div className="flex flex-col">
          <span className="text-primary font-extrabold text-2xl">${product.price.toFixed(2)}</span>
          {product.oldPrice && (
            <span className="text-gray-400 text-xs line-through">${product.oldPrice.toFixed(2)}</span>
          )}
        </div>
        <button 
          onClick={() => onAddToCart(product)}
          className="bg-primary hover:bg-primary-dark text-white p-3 rounded-2xl transition-all shadow-lg shadow-primary/20 active:scale-95 flex items-center gap-2 group/btn"
        >
          <span className="material-symbols-outlined group-hover/btn:rotate-12 transition-transform">add_shopping_cart</span>
          <span className="text-xs font-bold uppercase hidden sm:block">Add</span>
        </button>
      </div>
    </div>
  );
};
