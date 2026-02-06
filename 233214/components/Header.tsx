
import React from 'react';
import { View, CartItem } from '../types';

interface HeaderProps {
  currentView: View;
  setView: (view: View) => void;
  cart: CartItem[];
  onToggleDarkMode: () => void;
  isDarkMode: boolean;
}

export const Header: React.FC<HeaderProps> = ({ currentView, setView, cart, onToggleDarkMode, isDarkMode }) => {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <header className="sticky top-0 z-50 bg-white/80 dark:bg-black/80 backdrop-blur-lg border-b border-gray-200 dark:border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div 
            className="flex items-center gap-2 cursor-pointer" 
            onClick={() => setView('home')}
          >
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
              <span className="material-symbols-outlined text-white">restaurant</span>
            </div>
            <span className="text-2xl font-extrabold tracking-tight">FOODIE DASH</span>
          </div>
          
          <div className="hidden md:flex flex-1 max-w-lg mx-10">
            <div className="relative w-full">
              <input 
                className="w-full bg-gray-100 dark:bg-surface-dark border-none rounded-full py-3 pl-12 pr-4 focus:ring-2 focus:ring-primary text-sm transition-all" 
                placeholder="Search for sushi, burgers, ramen..." 
                type="text"
                onFocus={() => setView('menu')}
              />
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">search</span>
            </div>
          </div>
          
          <div className="flex items-center gap-4 lg:gap-6">
            <nav className="hidden lg:flex items-center gap-8 mr-4">
              <button 
                onClick={() => setView('home')}
                className={`text-sm font-semibold hover:text-primary transition-colors ${currentView === 'home' ? 'text-primary' : 'text-gray-500'}`}
              >
                Home
              </button>
              <button 
                onClick={() => setView('menu')}
                className={`text-sm font-semibold hover:text-primary transition-colors ${currentView === 'menu' ? 'text-primary' : 'text-gray-500'}`}
              >
                Menu
              </button>
            </nav>

            <button 
              onClick={onToggleDarkMode}
              className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-surface-dark transition-colors"
            >
              <span className="material-symbols-outlined">{isDarkMode ? 'light_mode' : 'dark_mode'}</span>
            </button>

            <div className="relative group">
              <button className="flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-full font-bold hover:bg-primary-dark transition-all shadow-lg shadow-primary/20">
                <span className="material-symbols-outlined">shopping_bag</span>
                <span className="hidden sm:inline">${totalPrice.toFixed(2)}</span>
                {totalItems > 0 && (
                  <span className="bg-white text-primary rounded-full w-5 h-5 flex items-center justify-center text-[10px] absolute -top-1 -right-1 border-2 border-primary font-bold">
                    {totalItems}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
