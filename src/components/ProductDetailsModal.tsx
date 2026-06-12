import React, { useState } from 'react';
import { X, ShoppingBag, Clock, ShieldCheck, HelpCircle, Heart, Star, Check } from 'lucide-react';
import { Product } from '../types';

interface ProductDetailsModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, size: string, color: string, qty: number) => void;
  onBuyNowInstant: (product: Product, size: string, color: string) => void;
}

export default function ProductDetailsModal({
  product,
  onClose,
  onAddToCart,
  onBuyNowInstant
}: ProductDetailsModalProps) {
  if (!product) return null;

  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || '');
  const [selectedColor, setSelectedColor] = useState(product.colors[0] || 'Default');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'desc' | 'specs'>('desc');
  const [liked, setLiked] = useState(false);
  const [showSizeGuide, setShowSizeGuide] = useState(false);

  const handleAddToCart = () => {
    onAddToCart(product, selectedSize, selectedColor, quantity);
    onClose();
  };

  const handleBuyNow = () => {
    onBuyNowInstant(product, selectedSize, selectedColor);
    onClose();
  };

  return (
    <div
      id="product-details-modal"
      className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div className="bg-[#050505] border border-white/10 w-full max-w-4xl max-h-[90vh] overflow-y-auto relative rounded-none animate-fade-in premium-glow">
        
        {/* Close Button top-right */}
        <button
          id="close-details-modal"
          onClick={onClose}
          className="absolute right-4 top-4 z-10 p-2 text-zinc-400 hover:text-white bg-[#121212] border border-white/10 hover:border-white/25 transition-all duration-150"
          title="Закрити вікно"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Left Column: Image showcase with styling */}
          <div className="bg-zinc-950 p-6 flex items-center justify-center relative border-b md:border-b-0 md:border-r border-white/10">
            <img
              src={product.image}
              alt={product.name}
              className="max-h-[500px] w-full object-contain filter grayscale hover:grayscale-0 transition-all duration-500 ease-out"
              referrerPolicy="no-referrer"
            />
            {/* Quick trust assurances under image */}
            <div className="absolute bottom-4 left-6 right-6 flex items-center justify-between text-[11px] font-mono text-zinc-500 uppercase">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>100% АВТЕНТИЧНІСТЬ</span>
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-emerald-400" />
                <span>СЛУЖБА 24/7</span>
              </span>
            </div>
          </div>

          {/* Right Column: Information, Selection and Cart logic */}
          <div className="p-6 sm:p-8 flex flex-col justify-between">
            <div>
              {/* Brand metadata header */}
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-xs font-mono tracking-[0.3em] text-zinc-400 uppercase">
                  {product.brand}
                </span>
                
                {/* Wishlist simulate button */}
                <button 
                  onClick={() => setLiked(!liked)} 
                  className={`p-2 bg-[#121212] border border-white/10 hover:border-white/25 transition-all text-xs flex items-center gap-1.5 font-mono tracking-widest ${liked ? 'text-rose-500' : 'text-zinc-400'}`}
                >
                  <Heart className={`w-3.5 h-3.5 ${liked ? 'fill-rose-500' : ''}`} />
                  <span className="hidden sm:inline">В ОБРАНЕ</span>
                </button>
              </div>

              {/* Product Title */}
              <h2 className="font-serif text-2xl sm:text-3xl text-white font-light tracking-wide leading-tight mb-4">
                {product.name}
              </h2>

              {/* Price list box */}
              <div className="bg-[#121212] border border-white/10 p-4 mb-6 flex items-center justify-between">
                <div>
                  <span className="text-xs font-mono tracking-wider text-zinc-500 uppercase block">ЦІНА В УКРАЇНІ</span>
                  <span id="details-uah-price" className="text-xl sm:text-2xl font-semibold font-mono text-white">
                    {product.priceUah.toLocaleString('uk-UA')} ₴
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-xs font-mono tracking-wider text-zinc-500 uppercase block">ЄВРОПЕЙСЬКИЙ БАЗИС</span>
                  <span className="text-sm font-mono text-zinc-300">
                    €{product.price.toLocaleString('en-US')}
                  </span>
                </div>
              </div>

              {/* Modular mini layout switcher tabs for Desc vs Details Specs */}
              <div className="flex border-b border-white/10 mb-4">
                <button
                  onClick={() => setActiveTab('desc')}
                  className={`pb-2.5 text-xs font-mono tracking-widest uppercase transition-all duration-150 mr-6 ${
                    activeTab === 'desc' ? 'border-b-2 border-white text-white' : 'text-zinc-500 hover:text-zinc-300'
                  }`}
                >
                  ОПИС ТОВАРУ
                </button>
                <button
                  onClick={() => setActiveTab('specs')}
                  className={`pb-2.5 text-xs font-mono tracking-widest uppercase transition-all duration-150 ${
                    activeTab === 'specs' ? 'border-b-2 border-white text-white' : 'text-zinc-500 hover:text-zinc-300'
                  }`}
                >
                  МАТЕРІАЛИ ТА СКЛАД
                </button>
              </div>

              {/* Tab Content Rendering */}
              {activeTab === 'desc' ? (
                <p className="text-zinc-400 text-sm font-light leading-relaxed tracking-wide mb-6">
                  {product.description}
                </p>
              ) : (
                <ul className="text-zinc-400 text-xs font-mono space-y-2 mb-6">
                  {product.details.map((detail, idx) => (
                    <li key={idx} className="flex items-start gap-1.5 uppercase tracking-wide">
                      <span className="text-emerald-400 mt-1">✓</span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              )}

              {/* Sizing choosing stage */}
              <div className="mb-5">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-mono tracking-widest text-zinc-400 uppercase">ОБЕРІТЬ РОЗМІР:</span>
                  <button 
                    onClick={() => setShowSizeGuide(!showSizeGuide)} 
                    className="text-[10px] font-mono tracking-wider text-zinc-500 underline hover:text-white"
                  >
                    Таблиця розмірів
                  </button>
                </div>

                {showSizeGuide && (
                  <div className="mb-4 p-3 bg-[#121212] border border-white/10 text-[10px] font-mono text-zinc-400 leading-relaxed uppercase animate-fade-in">
                    <span className="text-white font-semibold block mb-1">ГІД ПО РОЗМІРАХ БРЕНДІВ:</span>
                    Всі речі відповідають європейським стандартам брендів. Для Balenciaga / Maison Margiela рекомендується купувати на один розмір менше для стандартної посадки, або свій звичайний розмір — для оверсайз.
                  </div>
                )}

                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`min-w-[45px] h-[38px] px-3 flex items-center justify-center text-xs font-mono transition-all duration-150 border uppercase ${
                        selectedSize === size
                          ? 'bg-white text-black border-white'
                          : 'bg-transparent text-zinc-400 border-white/10 hover:border-white/30'
                      }`}
                      title={`Розмір ${size}`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Color choice stage */}
              {product.colors.length > 0 && (
                <div className="mb-6">
                  <span className="text-xs font-mono tracking-widest text-zinc-400 uppercase block mb-2">
                    ДОСТУПНІ КОЛЬОРИ:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {product.colors.map((col) => (
                      <button
                        key={col}
                        onClick={() => setSelectedColor(col)}
                        className={`text-xs font-mono tracking-wider border px-3 py-2 uppercase transition-all duration-150 ${
                          selectedColor === col
                            ? 'bg-white/5 text-white border-white/30'
                            : 'bg-transparent text-zinc-400 border-white/10 hover:border-white/20'
                        }`}
                      >
                        {col}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Action Buttons at the bottom */}
            <div className="pt-4 border-t border-white/10">
              <div className="flex flex-col sm:flex-row gap-3">
                {/* Quantity input controller */}
                {product.inStock && (
                  <div className="flex items-center border border-white/10 bg-[#121212] h-[48px] justify-between px-3 w-full sm:w-[120px]">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="text-zinc-500 hover:text-white font-mono px-2"
                    >
                      -
                    </button>
                    <span className="text-xs font-mono text-zinc-100">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="text-zinc-500 hover:text-white font-mono px-2"
                    >
                      +
                    </button>
                  </div>
                )}

                {product.inStock ? (
                  <>
                    <button
                      id="details-add-to-cart-button"
                      onClick={handleAddToCart}
                      className="flex-1 bg-zinc-100 text-black font-mono text-xs tracking-widest uppercase h-[48px] hover:bg-zinc-200 transition-all duration-200 flex items-center justify-center gap-2"
                    >
                      <ShoppingBag className="w-4 h-4 text-black" />
                      <span>ДО КОШИКА</span>
                    </button>

                    <button
                      id="details-buy-instant-button"
                      onClick={handleBuyNow}
                      className="flex-1 bg-transparent hover:bg-white/5 border border-white/20 text-white font-mono text-xs tracking-widest uppercase h-[48px] transition-all duration-200 flex items-center justify-center gap-1.5"
                    >
                      <span>ШВИДКИЙ ВИКУП</span>
                    </button>
                  </>
                ) : (
                  <div className="w-full text-center py-3 border border-white/10 bg-[#121212] text-zinc-500 text-xs font-mono tracking-widest uppercase">
                    РІЧ ОЧІКУЄТЬСЯ НА СКЛАДІ
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
