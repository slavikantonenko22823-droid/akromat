import React from 'react';
import { X, Trash2, ArrowRight, ShieldCheck, ShoppingBag } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQty: (product_id: string, size: string, color: string, newQty: number) => void;
  onRemoveItem: (product_id: string, size: string, color: string) => void;
  onCheckoutTrigger: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  onUpdateQty,
  onRemoveItem,
  onCheckoutTrigger
}: CartDrawerProps) {
  if (!isOpen) return null;

  const totalUah = cart.reduce((acc, item) => acc + item.product.priceUah * item.quantity, 0);
  const totalEur = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop overlay */}
      <div 
        className="absolute inset-0 bg-black/75 backdrop-blur-xs transition-opacity" 
        onClick={onClose} 
      />

      {/* Slide-over panel container */}
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#050505] border-l border-white/10 flex flex-col justify-between">
          
          {/* Header */}
          <div className="p-6 border-b border-white/10 flex items-center justify-between">
            <h2 className="text-sm font-mono tracking-[0.2em] text-white uppercase flex items-center gap-2">
              <ShoppingBag className="w-4 h-4 text-zinc-400" />
              <span>КОШИК ІЗ ЗАМОВЛЕННЯМИ ({cart.reduce((s, i) => s + i.quantity, 0)})</span>
            </h2>
            <button
              id="close-cart-drawer"
              onClick={onClose}
              className="p-2 text-zinc-400 hover:text-white bg-zinc-900 border border-white/5 transition-all duration-150"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Cart Contents list */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-16 h-16 rounded-full border border-white/5 flex items-center justify-center mb-4 bg-zinc-950">
                  <ShoppingBag className="w-6 h-6 text-zinc-600" />
                </div>
                <h3 className="font-serif text-lg text-white mb-2">Ваш кошик порожній</h3>
                <p className="text-xs font-mono text-zinc-500 max-w-xs leading-relaxed uppercase tracking-wider mb-6">
                  ДОДАЙТЕ РЕЧІ З КОЛЕКЦІЙ MAISON MARGIELA, BALENCIAGA ТА RICK OWENS
                </p>
                <button
                  onClick={onClose}
                  className="bg-white text-black font-mono text-xs tracking-widest px-6 py-3 uppercase hover:bg-zinc-200 transition-all duration-200"
                >
                  ПОВЕРНУТИСЬ ДО КАТАЛОГУ
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {cart.map((item, idx) => (
                  <div
                    key={`${item.product.id}-${item.selectedSize}-${item.selectedColor}-${idx}`}
                    className="flex gap-4 p-4 bg-[#121212] border border-white/10"
                  >
                    {/* Item Image */}
                    <div className="w-20 h-24 bg-zinc-950 flex-shrink-0 relative overflow-hidden">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-full h-full object-cover filter grayscale contrast-125"
                        referrerPolicy="no-referrer"
                      />
                    </div>

                    {/* Item parameters & Actions */}
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        {/* Brand & Delete */}
                        <div className="flex items-start justify-between gap-1">
                          <span className="text-[10px] font-mono tracking-widest text-[#9ca3af] uppercase">
                            {item.product.brand}
                          </span>
                          <button
                            id={`remove-item-${item.product.id}`}
                            onClick={() => onRemoveItem(item.product.id, item.selectedSize, item.selectedColor)}
                            className="text-zinc-500 hover:text-rose-400 transition-colors p-1"
                            title="Видалити"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        {/* Title */}
                        <h4 className="font-serif text-sm text-white font-medium line-clamp-1 mb-1">
                          {item.product.name}
                        </h4>

                        {/* Size Choice review */}
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-[9px] font-mono bg-zinc-950 text-zinc-300 border border-white/5 px-1.5 py-0.5 uppercase">
                            Розмір: {item.selectedSize}
                          </span>
                          {item.selectedColor !== 'Default' && (
                            <span className="text-[9px] font-mono bg-zinc-950 text-zinc-400 px-1.5 py-0.5 uppercase line-clamp-1 max-w-[100px]">
                              {item.selectedColor.split(' ')[0]}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Quantity control and Pricing */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center border border-white/10 bg-[#050505]">
                          <button
                            onClick={() => onUpdateQty(item.product.id, item.selectedSize, item.selectedColor, item.quantity - 1)}
                            className="text-zinc-500 hover:text-white px-2 py-0.5 text-xs font-mono"
                          >
                            -
                          </button>
                          <span className="text-[11px] font-mono px-2 text-zinc-300">{item.quantity}</span>
                          <button
                            onClick={() => onUpdateQty(item.product.id, item.selectedSize, item.selectedColor, item.quantity + 1)}
                            className="text-zinc-500 hover:text-white px-2 py-0.5 text-xs font-mono"
                          >
                            +
                          </button>
                        </div>

                        <div className="text-right">
                          <span className="text-xs font-semibold font-mono text-white block">
                            {(item.product.priceUah * item.quantity).toLocaleString('uk-UA')} ₴
                          </span>
                          <span className="text-[9px] font-mono text-zinc-500">
                            €{(item.product.price * item.quantity).toLocaleString('en-US')}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer Checkout details */}
          {cart.length > 0 && (
            <div className="bg-[#050505] p-6 border-t border-white/10 space-y-4 font-mono">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-mono text-zinc-400">
                  <span>ПРОМІЖНИЙ ПІДСУМОК:</span>
                  <span>{totalUah.toLocaleString('uk-UA')} ₴</span>
                </div>
                <div className="flex items-center justify-between text-xs font-mono text-zinc-400">
                  <span>БЕЗКОШТОВНА ЕКСПРЕС-ДОСТАВКА:</span>
                  <span className="text-emerald-400 uppercase">БЕЗКОШТОВНО</span>
                </div>
                <div className="flex items-center justify-between text-xs font-mono text-zinc-400">
                  <span>БАЗОВИЙ ЕКВІВАЛЕНТ:</span>
                  <span>€{totalEur.toLocaleString('en-US')}</span>
                </div>
                <div className="border-t border-white/5 pt-2 flex items-center justify-between text-sm font-mono text-white">
                  <span className="font-semibold uppercase">ЗАГАЛЬНА СУМА:</span>
                  <div className="text-right">
                    <span className="text-lg font-bold text-white block">
                      {totalUah.toLocaleString('uk-UA')} ₴
                    </span>
                  </div>
                </div>
              </div>

              {/* Secure checkout info */}
              <div className="flex items-center justify-center gap-2 py-1 bg-[#121212] border border-white/10 text-[9px] font-mono text-zinc-400 uppercase">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>ОНЛАЙН-ПРОЦЕСИНГ ЗАХИЩЕНО 3D SECURE</span>
              </div>

              {/* Checkout buttons */}
              <div className="space-y-2">
                <button
                  id="checkout-trigger-button"
                  onClick={onCheckoutTrigger}
                  className="w-full bg-white text-black font-mono text-xs tracking-widest uppercase py-4.5 hover:bg-zinc-200 transition-all duration-200 flex items-center justify-center gap-2 group"
                >
                  <span>ПЕРЕЙТИ ДО ОПЛАТИ</span>
                  <ArrowRight className="w-4 h-4 text-black group-hover:translate-x-1 transition-transform" />
                </button>

                <button
                  id="continue-shopping-button"
                  onClick={onClose}
                  className="w-full bg-transparent text-zinc-400 hover:text-white hover:bg-white/5 font-mono text-xs tracking-widest uppercase py-3 transition-all duration-150"
                >
                  продовжити покупки
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
