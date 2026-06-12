import React, { useState, useEffect, useMemo } from 'react';
import { Sparkles, MessageSquare, ShieldCheck, Mail, Phone, MapPin, ExternalLink, RefreshCw, Star, Info, ArrowUp, ShoppingBag, Clock, Check } from 'lucide-react';
import { CartItem, Product } from './types';
import { PRODUCTS } from './data/products';
import Header from './components/Header';
import Hero from './components/Hero';
import Filters from './components/Filters';
import ProductCard from './components/ProductCard';
import ProductDetailsModal from './components/ProductDetailsModal';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import SupportChat from './components/SupportChat';

export default function App() {
  // Cart state with localStorage backup
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('akromat_cart');
    return saved ? JSON.parse(saved) : [];
  });

  // UI state managers
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isSupportOpen, setIsSupportOpen] = useState(false);
  const [activeBrand, setActiveBrand] = useState('All');
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [showOnlyInStock, setShowOnlyInStock] = useState(false);
  const [priceLimit, setPriceLimit] = useState(95000);

  // Toast notification state
  const [toastMessage, setToastMessage] = useState('');

  // Save cart to local storage whenever it changes
  useEffect(() => {
    localStorage.setItem('akromat_cart', JSON.stringify(cart));
  }, [cart]);

  // Toast notifier helper
  const showNotification = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage('');
    }, 4000);
  };

  // Scroll to catalog section helper
  const scrollToCatalog = () => {
    const section = document.getElementById('catalog-anchor-section');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Add Item to Integrated Cart
  const handleAddToCart = (product: Product, size: string, color: string, qty: number) => {
    setCart((prevCart) => {
      const existingIdx = prevCart.findIndex(
        (item) => 
          item.product.id === product.id && 
          item.selectedSize === size && 
          item.selectedColor === color
      );

      if (existingIdx > -1) {
        const updated = [...prevCart];
        updated[existingIdx].quantity += qty;
        showNotification(`Оновлено кількість в кошику: ${product.name} (Розмір: ${size})`);
        return updated;
      } else {
        showNotification(`Додано до кошика: ${product.name} (Розмір: ${size})`);
        return [...prevCart, { product, selectedSize: size, selectedColor: color, quantity: qty }];
      }
    });
  };

  // Simple direct card click wrapper (uses first default size/color)
  const handleAddToCartDirectly = (product: Product) => {
    const defaultSize = product.sizes[0] || 'ONESIZE';
    const defaultColor = product.colors[0] || 'Default';
    handleAddToCart(product, defaultSize, defaultColor, 1);
  };

  // Instant Buy Now action (takes directly to checkout)
  const handleBuyNowInstant = (product: Product, size: string, color: string) => {
    setCart((prevCart) => {
      const existingIdx = prevCart.findIndex(
        (item) => 
          item.product.id === product.id && 
          item.selectedSize === size && 
          item.selectedColor === color
      );

      if (existingIdx > -1) {
        return prevCart;
      } else {
        return [...prevCart, { product, selectedSize: size, selectedColor: color, quantity: 1 }];
      }
    });
    setIsCheckoutOpen(true);
  };

  // Update Item Quantity inside Basket
  const handleUpdateQty = (product_id: string, size: string, color: string, newQty: number) => {
    if (newQty <= 0) {
      handleRemoveItem(product_id, size, color);
      return;
    }
    setCart((prevCart) => 
      prevCart.map((item) => 
        item.product.id === product_id && 
        item.selectedSize === size && 
        item.selectedColor === color 
          ? { ...item, quantity: newQty } 
          : item
      )
    );
  };

  // Remove Item from Basket
  const handleRemoveItem = (product_id: string, size: string, color: string) => {
    setCart((prevCart) => 
      prevCart.filter(
        (item) => 
          !(item.product.id === product_id && item.selectedSize === size && item.selectedColor === color)
      )
    );
    showNotification('Товар видалено з кошика');
  };

  // Clear basket after successful checkout
  const clearCart = () => {
    setCart([]);
  };

  // Filter & Sort computation
  const filteredProducts = useMemo(() => {
    let result = [...PRODUCTS];

    // Brand filter
    if (activeBrand !== 'All') {
      result = result.filter((p) => p.brand === activeBrand);
    }

    // Category filter
    if (activeCategory !== 'All') {
      result = result.filter((p) => p.category === activeCategory);
    }

    // Input Search matching
    if (searchTerm.trim() !== '') {
      const term = searchTerm.toLowerCase();
      result = result.filter(
        (p) => 
          p.name.toLowerCase().includes(term) ||
          p.brand.toLowerCase().includes(term) ||
          p.category.toLowerCase().includes(term) ||
          p.description.toLowerCase().includes(term) ||
          p.details.some((detail) => detail.toLowerCase().includes(term))
      );
    }

    // Price UAH limit filter
    result = result.filter((p) => p.priceUah <= priceLimit);

    // Stock state filter
    if (showOnlyInStock) {
      result = result.filter((p) => p.inStock);
    }

    // Sorting algorithm
    if (sortBy === 'price-asc') {
      result.sort((a, b) => a.priceUah - b.priceUah);
    } else if (sortBy === 'price-desc') {
      result.sort((a, b) => b.priceUah - a.priceUah);
    } else if (sortBy === 'name-asc') {
      result.sort((a, b) => a.name.localeCompare(b.name));
    } else {
      // featured default layout (show true/false featured state first)
      result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    }

    return result;
  }, [activeBrand, activeCategory, searchTerm, priceLimit, showOnlyInStock, sortBy]);

  // Header quick link callback
  const handleBrandHeaderChange = (brand: string) => {
    setActiveBrand(brand);
    scrollToCatalog();
  };

  return (
    <div id="root-app-layout" className="min-h-screen flex flex-col justify-between bg-[#050505] selection:bg-white selection:text-black font-sans text-[#E5E5E5]">
      
      {/* Header system */}
      <Header
        cart={cart}
        onOpenCart={() => setIsCartOpen(true)}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        activeBrand={activeBrand}
        onBrandChange={handleBrandHeaderChange}
        activeCategory={activeCategory}
        onCategoryChange={(val) => {
          setActiveCategory(val);
          scrollToCatalog();
        }}
        onOpenSupport={() => setIsSupportOpen(true)}
      />

      {/* Hero stage screen */}
      <Hero 
        onExploreClick={scrollToCatalog} 
        onBrandSelect={handleBrandHeaderChange} 
      />

      {/* Main catalog layout stage */}
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        {/* Anchor mark */}
        <div id="catalog-anchor-section" className="scroll-mt-28" />

        {/* Section title & 24/7 Support Label */}
        <div className="flex flex-col md:flex-row md:items-baseline justify-between items-start gap-4 mb-8 border-b border-white/10 pb-6">
          <div>
            <span className="text-xs font-mono tracking-[0.25em] text-zinc-400 uppercase flex items-center gap-1.5 mb-1">
              <Sparkles className="w-3.5 h-3.5 text-zinc-400" />
              КОЛЕКЦІЙНИЙ ОДЯГ ТА ПРЕМІУМ АКСЕСУАРИ
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-white font-light tracking-wide uppercase">
              {activeBrand === 'All' ? 'Повний Каталог Товарів' : `Кураторство: ${activeBrand}`}
            </h2>
          </div>

          <div className="flex items-center gap-2.5 px-3.5 py-2 bg-white/5 border border-white/10 rounded-full text-zinc-300 text-xs font-mono">
            <div className="w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)] animate-pulse"></div>
            <span className="uppercase tracking-widest text-[10px] opacity-90">ПРИЙМАННЯ ЗАМОВЛЕНЬ 24/7</span>
          </div>
        </div>

        {/* Advanced Interactive Filters */}
        <Filters
          activeBrand={activeBrand}
          onBrandChange={setActiveBrand}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          sortBy={sortBy}
          onSortByChange={setSortBy}
          showOnlyInStock={showOnlyInStock}
          onStockToggle={setShowOnlyInStock}
          priceLimit={priceLimit}
          onPriceLimitChange={setPriceLimit}
        />

        {/* Catalog results count banner */}
        <div className="my-5 flex items-center justify-between text-xs font-mono text-zinc-500 uppercase tracking-widest px-1">
          <span>Знайдено результатів: {filteredProducts.length}</span>
          {activeBrand !== 'All' || activeCategory !== 'All' || searchTerm !== '' || showOnlyInStock || priceLimit < 95000 ? (
            <button
              id="reset-filters-button"
              onClick={() => {
                setActiveBrand('All');
                setActiveCategory('All');
                setSearchTerm('');
                setShowOnlyInStock(false);
                setPriceLimit(95000);
                setSortBy('featured');
              }}
              className="text-zinc-400 hover:text-white transition-colors flex items-center gap-1"
            >
              <RefreshCw className="w-3 h-3" />
              <span>СКИНУТИ ФІЛЬТРИ</span>
            </button>
          ) : null}
        </div>

        {/* Catalog products grid */}
        {filteredProducts.length === 0 ? (
          <div className="py-24 text-center border border-dashed border-white/5 bg-zinc-900/10 p-12">
            <h3 className="font-serif text-2xl text-white font-light mb-2">Нічого не знайдено</h3>
            <p className="text-xs font-mono text-zinc-500 max-w-md mx-auto uppercase tracking-wider mb-8">
              ВАШ ПОШУК "{searchTerm}" АБО КОМБІНАЦІЯ ФІЛЬТРІВ ЦІНИ ТА БРЕНДІВ НЕ ДАЛИ РЕЗУЛЬТАТІВ. СПРОБУЙТЕ СКИНУТИ НАЛАШТУВАННЯ.
            </p>
            <button
              onClick={() => {
                setActiveBrand('All');
                setActiveCategory('All');
                setSearchTerm('');
                setShowOnlyInStock(false);
                setPriceLimit(95000);
                scrollToCatalog();
              }}
              className="bg-white text-black font-mono text-xs tracking-widest px-8 py-3.5 uppercase hover:bg-zinc-200 transition-all duration-200"
            >
              Скинути фільтрацію
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelect={(p) => setSelectedProduct(p)}
                onAddToCartDirectly={handleAddToCartDirectly}
              />
            ))}
          </div>
        )}
      </main>

      {/* Extra informational trust card panel */}
      <section className="bg-[#050505] border-t border-b border-white/10 py-16 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-3 p-6 bg-[#121212] border border-white/10 text-left">
            <span className="text-[10px] font-mono tracking-widest text-white/40 uppercase">01 / ЦІЛОДОБОВО</span>
            <h4 className="font-serif text-lg text-[#E5E5E5] font-medium">ШОПІНГ БЕЗ ОБМЕЖЕНЬ</h4>
            <p className="text-zinc-400 text-xs font-light leading-relaxed">
              Наші інтегровані системи обробки банківських карток та миттєве бронювання у європейських партнерів працюють 24/7. Бажаєте Maison Margiela о третій ночі? Жодних бар’єрів.
            </p>
          </div>
          <div className="space-y-3 p-6 bg-[#121212] border border-white/10 text-left">
            <span className="text-[10px] font-mono tracking-widest text-white/40 uppercase">02 / ОФІЦІЙНІ КАНАЛИ</span>
            <h4 className="font-serif text-lg text-[#E5E5E5] font-medium">ГАРАНТОВАНА ОРИГІНАЛЬНІСТЬ</h4>
            <p className="text-zinc-400 text-xs font-light leading-relaxed">
              Кожна річ надходить до вас виключно в офіційній упаковці бренду з комплектом документів. Ми несемо повну юридичну відповідальність за оригінальність товару.
            </p>
          </div>
          <div className="space-y-3 p-6 bg-[#121212] border border-white/10 text-left">
            <span className="text-[10px] font-mono tracking-widest text-white/40 uppercase">03 / БЕЗПЕКА ПЛАТЕЖІВ</span>
            <h4 className="font-serif text-lg text-[#E5E5E5] font-medium">МИТТЄВА ОНЛАЙН-ОПЛАТА</h4>
            <p className="text-zinc-400 text-xs font-light leading-relaxed">
              Платіжний процесинг з підтримкою технологій 3D Secure 2.0 та протоколами шифрування гарантує конфіденційність транзакцій з будь-яких українських та іноземних банків.
            </p>
          </div>
        </div>
      </section>

      {/* Footer system */}
      <footer className="bg-black text-zinc-500 py-12 px-4 sm:px-6 lg:px-8 border-t border-white/5 text-xs font-mono uppercase tracking-wider">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Col 1: About */}
          <div className="space-y-4">
            <span className="font-serif text-white text-lg tracking-widest">AKROMAT ARCHIVE</span>
            <p className="text-[10px] text-zinc-500 font-light normal-case tracking-normal">
              Кураторська добірка ексклюзивного авангардного дизайну. Спеціалізуємось на поставках унікального та високоякісного одягу від лідерів світової деконструкції.
            </p>
            <div className="flex items-center gap-1.5 text-xs">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-zinc-300">ПРИЙМАННЯ ТА ВІДПРАВКА 24/7</span>
            </div>
          </div>

          {/* Col 2: Brand Hotlinks */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white tracking-widest">ПРЕМІУМ БРЕНДИ</h4>
            <div className="flex flex-col gap-2">
              {['Maison Margiela', 'Balenciaga', 'Rick Owens', 'Jil Sander'].map((br) => (
                <button
                  key={br}
                  onClick={() => handleBrandHeaderChange(br)}
                  className="text-left text-zinc-500 hover:text-white transition-colors duration-150 text-[10px]"
                >
                  {br}
                </button>
              ))}
            </div>
          </div>

          {/* Col 3: Customer Care & 24/7 support info */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white tracking-widest">КОНСЬЄРЖ СЕРВІС</h4>
            <div className="space-y-2 text-[10px] normal-case text-zinc-500 tracking-normal leading-normal">
              <p className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-zinc-300 uppercase font-mono tracking-wider">ЧАТ АСИСТЕНТА: ПРАЦЮЄ 24/7</span>
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-zinc-400" />
                <span>Шоурум: Київ, вул. Хрещатик 12 / Львів, пл. Ринок 4</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-zinc-400" />
                <span>+380 (44) 777-5050 (Без вихідних)</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-zinc-400" />
                <span>concierge@akromat.com</span>
              </p>
            </div>
          </div>

          {/* Col 4: Newsletter placeholder */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white tracking-widest text-[#f3f4f6]">ПІДПИСАТИСЬ НА РЕЛІЗИ</h4>
            <p className="text-[10px] text-zinc-500 normal-case tracking-normal">
              Обіцяємо надсилати тільки анонси закритих дропів Maison Margiela, Balenciaga та Rick Owens. Без жодного спаму.
            </p>
            <div className="flex">
              <input
                id="newsletter-email"
                type="email"
                placeholder="EMAIL..."
                className="bg-zinc-900 border border-white/5 px-3 py-2 text-[10px] font-mono text-white placeholder-zinc-700 outline-none flex-1 rounded-none focus:border-white/20"
              />
              <button
                onClick={() => alert("Дякуємо! Вас успішно підписано на закриті релізи.")}
                className="bg-white text-black text-[10px] font-mono font-bold px-3 py-2 uppercase hover:bg-zinc-200"
              >
                ОК
              </button>
            </div>
          </div>
        </div>

        {/* Footer legal */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] text-zinc-600">
          <div className="flex items-center gap-2">
            <span>© {new Date().getFullYear()} AKROMAT ARCHIVE BOUTIQUE INT.</span>
            <span>•</span>
            <span className="text-zinc-500 font-mono">ГРАФІК РОБОТИ: ОПЛАТА ТА ШВИДКА ДОСТАВКА 24/7/365</span>
          </div>
          <div className="flex gap-4">
            <a href="#" className="hover:text-zinc-400">ПОЛІТИКА КОНФІДЕНЦІЙНОСТІ</a>
            <span>•</span>
            <a href="#" className="hover:text-zinc-400">ПУБЛІЧНА ОФЕРТА</a>
          </div>
        </div>
      </footer>

      {/* Dynamic Popups & Sliding Modules */}

      {/* 1. Modal detailed view */}
      <ProductDetailsModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
        onBuyNowInstant={handleBuyNowInstant}
      />

      {/* 2. Slide shopping basket */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onCheckoutTrigger={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      {/* 3. Secure online order checkout modal */}
      {isCheckoutOpen && (
        <CheckoutModal
          cart={cart}
          onClose={() => setIsCheckoutOpen(false)}
          onPaymentSuccess={(details) => {
            setIsCheckoutOpen(false);
            showNotification(`Замовлення ${details.receiptId} успішно сплачено онлайн!`);
          }}
          clearCart={clearCart}
        />
      )}

      {/* 4. Live support assistant chat */}
      <SupportChat 
        isOpen={isSupportOpen} 
        onClose={() => setIsSupportOpen(false)} 
      />

      {/* Toast Notification element */}
      {toastMessage && (
        <div id="toast-wrapper" className="fixed bottom-6 left-6 z-50 bg-[#0e0e11] border border-emerald-500/30 text-white px-5 py-4 premium-glow max-w-sm flex items-center gap-3.5 animate-fade-in animate-bounce">
          <div className="w-5 h-5 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center flex-shrink-0">
            <Check className="w-3 h-3 text-emerald-400" />
          </div>
          <div className="text-xs font-mono uppercase tracking-wider leading-relaxed">
            {toastMessage}
          </div>
        </div>
      )}

      {/* Floating Stylist Call to action button */}
      {!isSupportOpen && (
        <button
          id="floating-support-chat-bubble"
          onClick={() => setIsSupportOpen(true)}
          className="fixed bottom-6 right-6 z-45 bg-white text-black hover:bg-zinc-200 p-4 shadow-2xl transition-all duration-300 flex items-center gap-2 group border border-white/10"
          title="Служба турботи 24/7"
        >
          <div className="relative">
            <MessageSquare className="w-5 h-5 text-black" />
            <span className="absolute -top-1 -right-1 block h-2.5 w-2.5 rounded-full bg-emerald-500 border border-white animate-pulse" />
          </div>
          <span className="text-xs font-mono font-bold tracking-widest uppercase hidden md:inline-block max-w-0 overflow-hidden group-hover:max-w-[200px] transition-all duration-500">
            Стиліст 24/7
          </span>
        </button>
      )}

    </div>
  );
}
