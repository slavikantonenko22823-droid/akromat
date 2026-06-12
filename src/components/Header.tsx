import React from 'react';
import { ShoppingBag, Clock, ShieldCheck, Search, HelpCircle, AlignLeft } from 'lucide-react';
import { CartItem } from '../types';

interface HeaderProps {
  cart: CartItem[];
  onOpenCart: () => void;
  searchTerm: string;
  onSearchChange: (val: string) => void;
  activeBrand: string;
  onBrandChange: (brand: string) => void;
  activeCategory: string;
  onCategoryChange: (category: string) => void;
  onOpenSupport: () => void;
}

export default function Header({
  cart,
  onOpenCart,
  searchTerm,
  onSearchChange,
  activeBrand,
  onBrandChange,
  activeCategory,
  onCategoryChange,
  onOpenSupport
}: HeaderProps) {
  const cartItemsCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const cartTotal = cart.reduce((acc, item) => acc + item.product.priceUah * item.quantity, 0);

  return (
    <header id="app-header" className="sticky top-0 z-40 bg-[#050505]/95 backdrop-blur-md border-b border-white/10 transition-all duration-300">
      {/* Top Banner - 24/7 Status Indicator & Free Worldwide Shipping */}
      <div id="top-announcement-bar" className="bg-[#050505] text-[10px] tracking-[0.2em] uppercase py-2 px-4 border-b border-white/10 flex flex-wrap justify-between items-center text-zinc-400 font-mono">
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)] animate-pulse"></div>
          <span className="text-zinc-200">ОБСЛУГОВУВАННЯ 24/7 / АВТОМАТИЗОВАНА ОПЛАТА ТА ДОСТАВКА</span>
        </div>
        <div className="hidden sm:block">БЕЗКОШТОВНА ЕКСПРЕС-ДОСТАВКА ВІД 40,000 ₴</div>
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-zinc-400" /> ГРАФІК РОБОТИ: ЦІЛОДОБОВО
          </span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Left Side: Mobile Menu or Brand concept */}
        <div className="flex items-center gap-6">
          <div className="hidden lg:flex items-center gap-4 text-xs font-mono tracking-widest text-zinc-400">
            <button 
              id="brand-filter-all"
              onClick={() => onBrandChange('All')}
              className={`hover:text-white transition-colors duration-200 ${activeBrand === 'All' ? 'text-white border-b border-white/30 pb-0.5' : ''}`}
            >
              АРХІВ
            </button>
            <button 
              id="brand-filter-margiela"
              onClick={() => onBrandChange('Maison Margiela')}
              className={`hover:text-white transition-colors duration-200 ${activeBrand === 'Maison Margiela' ? 'text-white border-b border-white/30 pb-0.5' : ''}`}
            >
              MARGIELA
            </button>
            <button 
              id="brand-filter-balenciaga"
              onClick={() => onBrandChange('Balenciaga')}
              className={`hover:text-white transition-colors duration-200 ${activeBrand === 'Balenciaga' ? 'text-white border-b border-white/30 pb-0.5' : ''}`}
            >
              BALENCIAGA
            </button>
            <button 
              id="brand-filter-owens"
              onClick={() => onBrandChange('Rick Owens')}
              className={`hover:text-white transition-colors duration-200 ${activeBrand === 'Rick Owens' ? 'text-white border-b border-white/30 pb-0.5' : ''}`}
            >
              OWENS
            </button>
          </div>
          <button 
            id="mobile-info-button"
            className="lg:hidden text-zinc-300 hover:text-white"
            onClick={() => onBrandChange('All')}
          >
            <AlignLeft className="w-5 h-5" />
          </button>
        </div>

        {/* Center: Premium Logo */}
        <div className="flex flex-col items-center">
          <a href="#" className="flex flex-col items-center group">
            <span className="font-serif text-2xl sm:text-3xl font-medium tracking-[0.25em] text-white group-hover:text-zinc-300 transition-colors duration-300">
              A K R O M A T
            </span>
            <span className="text-[8px] font-mono tracking-[0.4em] text-zinc-500 uppercase mt-0.5">
              PREMIUM ARCHIVE BOUTIQUE
            </span>
          </a>
        </div>

        {/* Right Side: Quick Search, Assistant, Cart */}
        <div className="flex items-center gap-3 sm:gap-6">
          {/* Quick Search Input */}
          <div className="relative hidden md:block">
            <input
              id="header-search-input"
              type="text"
              placeholder="Шукати преміальні речі..."
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              className="bg-[#121212] border border-white/10 rounded-none py-1.5 pl-9 pr-4 text-xs font-mono placeholder-zinc-600 focus:outline-none focus:border-white/30 text-white w-48 focus:w-64 transition-all duration-300"
            />
            <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-zinc-500" />
          </div>

          {/* Assistant Trigger */}
          <button
            id="header-support-trigger"
            onClick={onOpenSupport}
            className="flex items-center gap-2 px-3 py-1.5 text-xs font-mono text-zinc-400 hover:text-white bg-[#121212] border border-white/10 hover:border-white/25 transition-all duration-200"
            title="Цілодобовий асистент стилю"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)] animate-pulse"></div>
            <span className="hidden sm:inline">Стиліст 24/7</span>
          </button>

          {/* Cart Bag Pill */}
          <button
            id="header-cart-trigger"
            onClick={onOpenCart}
            className="relative flex items-center gap-2 border border-white/20 px-3.5 py-1.5 rounded-full hover:border-white/40 hover:bg-white/5 transition-all text-zinc-300 hover:text-white group"
          >
            <span className="text-[10px] sm:text-[11px] uppercase tracking-wider font-mono">
              КОШИК ({cartItemsCount.toString().padStart(2, '0')})
            </span>
            <span className="h-3 w-[1px] bg-white/20"></span>
            <span className="text-[10px] sm:text-[11px] font-mono font-medium">
              {cartTotal.toLocaleString('uk-UA')} ₴
            </span>
          </button>
        </div>
      </div>

      {/* Sub-navigation for categories - ultra refined */}
      <div id="sub-navigation-bar" className="bg-[#050505] border-t border-b border-white/10 py-2 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between overflow-x-auto gap-4 no-scrollbar">
          <div className="flex items-center gap-6 sm:gap-8 mx-auto py-1 text-xs tracking-widest text-zinc-400 uppercase font-serif">
            {['Всі колекції', 'Верхній одяг', 'Одяг', 'Взуття', 'Аксесуари'].map((cat) => {
              const queryValue = cat === 'Всі колекції' ? 'All' : cat;
              return (
                <button
                  key={cat}
                  onClick={() => onCategoryChange(queryValue)}
                  className={`hover:text-white transition-colors duration-200 whitespace-nowrap scroll-mx-4 ${
                    activeCategory === queryValue 
                      ? 'text-white underline underline-offset-8 decoration-white font-medium' 
                      : ''
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </header>
  );
}
