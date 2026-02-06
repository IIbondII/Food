
import React, { useState, useEffect, useMemo } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProductCard } from './components/ProductCard';
import { Footer } from './components/Footer';
import { AIAssistant } from './components/AIAssistant';
import { View, Product, CartItem, Category } from './types';
import { PRODUCTS, CATEGORIES } from './constants';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('home');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState('Popularity');
  
  const handleAddToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle('dark');
  };

  const filteredProducts = useMemo(() => {
    let result = [...PRODUCTS];
    if (selectedCategory) {
      result = result.filter(p => p.category === selectedCategory);
    }
    
    switch (sortBy) {
      case 'Price: Low to High':
        return result.sort((a, b) => a.price - b.price);
      case 'Price: High to Low':
        return result.sort((a, b) => b.price - a.price);
      case 'Rating':
        return result.sort((a, b) => b.rating - a.rating);
      default:
        return result;
    }
  }, [selectedCategory, sortBy]);

  return (
    <div className="min-h-screen flex flex-col bg-background-light dark:bg-background-dark">
      <Header 
        currentView={currentView} 
        setView={setCurrentView} 
        cart={cart}
        onToggleDarkMode={toggleDarkMode}
        isDarkMode={isDarkMode}
      />
      
      <main className="flex-1">
        {currentView === 'home' ? (
          <>
            <Hero onShopNow={() => setCurrentView('menu')} />
            
            <section className="py-20 bg-white dark:bg-background-dark">
              <div className="max-w-7xl mx-auto px-4">
                <div className="flex items-center justify-center gap-4 mb-12">
                  <div className="h-px w-12 bg-primary"></div>
                  <h2 className="text-2xl font-bold tracking-wider uppercase text-center">Our Top Categories</h2>
                  <div className="h-px w-12 bg-primary"></div>
                </div>
                <div className="grid grid-cols-3 md:grid-cols-6 gap-8">
                  {CATEGORIES.map(cat => (
                    <div 
                      key={cat.id} 
                      onClick={() => { setSelectedCategory(cat.id); setCurrentView('menu'); }}
                      className="group flex flex-col items-center cursor-pointer"
                    >
                      <div className="w-24 h-24 rounded-full border-2 border-gray-200 dark:border-white/10 flex items-center justify-center group-hover:border-primary transition-all duration-300 mb-4 bg-gray-50 dark:bg-surface-dark group-hover:scale-105">
                        <span className="material-symbols-outlined text-3xl group-hover:text-primary transition-colors">{cat.icon}</span>
                      </div>
                      <span className="font-bold text-sm tracking-widest uppercase group-hover:text-primary">{cat.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <section className="pb-20">
              <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-8">
                <div className="relative h-80 rounded-3xl overflow-hidden group cursor-pointer shadow-xl shadow-black/20">
                  <img 
                    alt="Sushi Set" 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                    src="https://images.unsplash.com/photo-1579871494447-9811cf80d66c?q=80&w=2070&auto=format&fit=crop" 
                  />
                  <div className="absolute inset-0 bg-black/40 p-10 flex flex-col justify-center">
                    <h3 className="text-3xl font-bold text-white mb-2">Sushi Party Tray</h3>
                    <p className="text-gray-200 mb-6">48 Pieces of premium sushi</p>
                    <button 
                      onClick={() => { setSelectedCategory('sushi'); setCurrentView('menu'); }}
                      className="w-fit bg-primary text-white px-8 py-2.5 rounded-full font-bold hover:scale-105 transition-all"
                    >
                      Shop Now
                    </button>
                  </div>
                </div>
                <div className="relative h-80 rounded-3xl overflow-hidden group cursor-pointer shadow-xl shadow-black/20">
                  <img 
                    alt="Gourmet Burgers" 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                    src="https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=1965&auto=format&fit=crop" 
                  />
                  <div className="absolute inset-0 bg-black/40 p-10 flex flex-col justify-center">
                    <h3 className="text-3xl font-bold text-white mb-2">Gourmet Burger Box</h3>
                    <p className="text-gray-200 mb-6">Buy 2 get 1 for free</p>
                    <button 
                      onClick={() => { setSelectedCategory('burgers'); setCurrentView('menu'); }}
                      className="w-fit bg-primary text-white px-8 py-2.5 rounded-full font-bold hover:scale-105 transition-all"
                    >
                      Shop Now
                    </button>
                  </div>
                </div>
              </div>
            </section>

            <section className="py-20 bg-gray-50 dark:bg-black/40">
              <div className="max-w-7xl mx-auto px-4">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-2 h-2 rounded-full bg-primary"></div>
                      <h2 className="text-3xl font-bold tracking-tight">Latest Arrival Products</h2>
                    </div>
                  </div>
                  <div className="flex gap-6 text-sm font-bold uppercase tracking-widest text-gray-400">
                    <button className="text-primary border-b-2 border-primary pb-1">Latest Item</button>
                    <button className="hover:text-primary transition-colors">Top Rating</button>
                    <button className="hover:text-primary transition-colors">Featured</button>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                  {PRODUCTS.slice(0, 4).map(product => (
                    <ProductCard key={product.id} product={product} onAddToCart={handleAddToCart} />
                  ))}
                </div>
              </div>
            </section>

            <section className="py-20 bg-primary">
              <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="flex items-center gap-6">
                  <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center">
                    <span className="material-symbols-outlined text-white text-4xl">mail</span>
                  </div>
                  <div>
                    <h2 className="text-3xl font-extrabold text-white">Subscribe To Our Newsletter</h2>
                    <p className="text-white/80">Get all the latest information on Events, Sales and Offers.</p>
                  </div>
                </div>
                <div className="flex-1 max-w-md w-full">
                  <div className="flex bg-white rounded-full p-1.5 shadow-2xl">
                    <input className="flex-1 bg-transparent border-none focus:ring-0 px-6 text-slate-900 font-medium placeholder:text-gray-400" placeholder="Email Address..." type="email"/>
                    <button className="bg-background-dark text-white px-8 py-3 rounded-full font-bold hover:bg-black transition-colors">Subscribe</button>
                  </div>
                </div>
              </div>
            </section>
          </>
        ) : (
          <div className="max-w-7xl mx-auto flex gap-8 px-4 py-12">
            <aside className="hidden lg:flex w-72 shrink-0 flex-col gap-8 sticky top-32 h-fit">
              <section>
                <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-6 px-2">Cuisines</h3>
                <div className="flex flex-col gap-2">
                  <button 
                    onClick={() => setSelectedCategory(null)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-2xl font-semibold transition-all ${selectedCategory === null ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-gray-500 hover:bg-gray-100 dark:hover:bg-white/5'}`}
                  >
                    <span className="material-symbols-outlined text-xl">all_inclusive</span>
                    <span className="flex-1 text-left">All Categories</span>
                  </button>
                  {CATEGORIES.map(cat => (
                    <button 
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`flex items-center gap-3 px-4 py-3 rounded-2xl font-semibold transition-all ${selectedCategory === cat.id ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-gray-500 hover:bg-gray-100 dark:hover:bg-white/5'}`}
                    >
                      <span className="material-symbols-outlined text-xl">{cat.icon}</span>
                      <span className="flex-1 text-left">{cat.name}</span>
                      <span className="text-[10px] opacity-70 bg-gray-100 dark:bg-white/10 px-2 py-1 rounded-full">{cat.count}</span>
                    </button>
                  ))}
                </div>
              </section>

              <section>
                <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-6 px-2">Dietary Preferences</h3>
                <div className="flex flex-wrap gap-2 px-2">
                  {['Vegetarian', 'Spicy', 'Gluten-Free', 'Halal'].map(pref => (
                    <button key={pref} className="px-4 py-2 rounded-full border border-gray-200 dark:border-white/10 text-xs font-bold uppercase tracking-widest text-gray-500 hover:border-primary hover:text-primary transition-all">
                      {pref}
                    </button>
                  ))}
                </div>
              </section>

              <div className="bg-gradient-to-br from-primary to-primary-dark p-8 rounded-3xl text-white relative overflow-hidden group">
                <span className="material-symbols-outlined absolute -right-6 -bottom-6 text-9xl opacity-10 rotate-12 group-hover:scale-110 transition-transform">local_activity</span>
                <p className="text-xs font-bold uppercase tracking-widest opacity-80 mb-2">Weekly Special</p>
                <h4 className="text-2xl font-bold mb-6">Get 20% OFF on all Sushi Boxes!</h4>
                <button className="bg-white text-primary text-xs font-black px-6 py-3 rounded-full uppercase tracking-widest shadow-xl hover:scale-105 transition-all">Order Now</button>
              </div>
            </aside>

            <div className="flex-1">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-10 gap-4">
                <div>
                  <h2 className="text-4xl font-extrabold mb-1 tracking-tight">
                    {selectedCategory ? `${CATEGORIES.find(c => c.id === selectedCategory)?.name} Menu` : 'All Products'}
                  </h2>
                  <p className="text-gray-500 font-medium">Showing {filteredProducts.length} delicious options available now</p>
                </div>
                
                <div className="flex items-center gap-2 bg-white dark:bg-surface-dark border border-gray-100 dark:border-white/10 rounded-2xl px-4 py-2 shadow-sm">
                  <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Sort by:</span>
                  <select 
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="bg-transparent border-none focus:ring-0 text-sm font-bold p-0 pr-8 cursor-pointer text-gray-600 dark:text-gray-300"
                  >
                    <option>Popularity</option>
                    <option>Price: Low to High</option>
                    <option>Price: High to Low</option>
                    <option>Rating</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 animate-fade-in-up">
                {filteredProducts.map(product => (
                  <ProductCard key={product.id} product={product} onAddToCart={handleAddToCart} />
                ))}
              </div>

              <div className="mt-20 flex justify-center items-center gap-3">
                <button className="w-12 h-12 rounded-2xl flex items-center justify-center hover:bg-gray-100 dark:hover:bg-white/5 transition-all border border-gray-100 dark:border-white/10">
                  <span className="material-symbols-outlined">chevron_left</span>
                </button>
                {[1, 2, 3].map(page => (
                  <button key={page} className={`w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-sm transition-all ${page === 1 ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'hover:bg-gray-100 dark:hover:bg-white/5 border border-gray-100 dark:border-white/10'}`}>
                    {page}
                  </button>
                ))}
                <span className="mx-2 text-gray-400">...</span>
                <button className="w-12 h-12 rounded-2xl flex items-center justify-center hover:bg-gray-100 dark:hover:bg-white/5 transition-all border border-gray-100 dark:border-white/10 font-bold text-sm">8</button>
                <button className="w-12 h-12 rounded-2xl flex items-center justify-center hover:bg-gray-100 dark:hover:bg-white/5 transition-all border border-gray-100 dark:border-white/10">
                  <span className="material-symbols-outlined">chevron_right</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
      <AIAssistant />
    </div>
  );
};

export default App;
