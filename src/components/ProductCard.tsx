import React from 'react';
import { Eye, Plus, ShoppingCart, Info, Sparkles } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onSelect: (product: Product) => void;
  onAddToCartDirectly: (product: Product) => void;
}

export default function ProductCard({ product, onSelect, onAddToCartDirectly }: ProductCardProps) {
  return (
    <div
      id={`product-card-${product.id}`}
      className="group relative bg-[#121212] border border-white/10 hover:border-white/20 transition-all duration-300 flex flex-col premium-glow h-full"
    >
      {/* Product Image Stage */}
      <div className="relative aspect-[3/4] overflow-hidden bg-zinc-950 cursor-pointer" onClick={() => onSelect(product)}>
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105 filter grayscale contrast-[1.1] group-hover:grayscale-0 group-hover:contrast-100"
          loading="lazy"
          referrerPolicy="no-referrer"
        />

        {/* Dynamic status tags */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {product.featured && (
            <span className="bg-white text-black font-mono text-[9px] font-bold tracking-[0.15em] uppercase px-2.5 py-1 flex items-center gap-1">
              <Sparkles className="w-3 h-3" /> ARCHIVE
            </span>
          )}
          {!product.inStock && (
            <span className="bg-rose-950/90 text-rose-300 border border-rose-500/20 font-mono text-[9px] tracking-[0.15em] uppercase px-2.5 py-1">
              Очікується поставка
            </span>
          )}
        </div>

        <div className="absolute top-4 right-4 bg-black/70 backdrop-blur-md border border-white/10 text-zinc-400 font-mono text-[9px] px-2.5 py-1 uppercase rounded-none">
          {product.category}
        </div>

        {/* Hover Quick Actions Overlay */}
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-4 gap-3 z-10">
          <button
            id={`view-details-${product.id}`}
            onClick={(e) => {
              e.stopPropagation();
              onSelect(product);
            }}
            className="w-full max-w-[200px] bg-white text-black py-3 text-xs font-mono tracking-widest uppercase transition-all duration-200 hover:bg-zinc-200 flex items-center justify-center gap-2"
          >
            <Eye className="w-4 h-4 text-black" />
            <span>ДЕТАЛЬНО</span>
          </button>

          {product.inStock && (
            <button
              id={`quick-add-${product.id}`}
              onClick={(e) => {
                e.stopPropagation();
                onAddToCartDirectly(product);
              }}
              className="w-full max-w-[200px] bg-transparent hover:bg-white/5 border border-white/20 text-white py-3 text-xs font-mono tracking-widest uppercase transition-all duration-200 flex items-center justify-center gap-2"
            >
              <Plus className="w-4 h-4 text-white" />
              <span>ШВИДКИЙ КОШИК</span>
            </button>
          )}
        </div>
      </div>

      {/* Meta Information Container */}
      <div className="p-5 flex flex-col flex-grow">
        {/* Brand identifier */}
        <p className="text-[10px] sm:text-xs font-mono tracking-[0.25em] text-zinc-400 uppercase mb-1.5 flex items-center justify-between">
          <span>{product.brand}</span>
          <span className="w-1.5 h-1.5 rounded-full bg-zinc-700" />
        </p>

        {/* Product title */}
        <h3 
          className="font-serif text-base sm:text-lg font-light text-white tracking-wide hover:text-zinc-300 transition-colors duration-200 cursor-pointer line-clamp-1 mb-2"
          onClick={() => onSelect(product)}
        >
          {product.name}
        </h3>

        {/* Size chips description */}
        <div className="mb-4 flex flex-wrap gap-1">
          {product.sizes.slice(0, 4).map((sz) => (
            <span key={sz} className="text-[9px] font-mono border border-white/10 text-zinc-500 px-1.5 py-0.5 uppercase">
              {sz}
            </span>
          ))}
          {product.sizes.length > 4 && (
            <span className="text-[9px] font-mono text-zinc-600 px-1 py-0.5">
              +{product.sizes.length - 4}
            </span>
          )}
        </div>

        {/* Footer info: price and direct action indicator */}
        <div className="mt-auto pt-3 border-t border-white/10 flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-sm font-semibold tracking-wide text-white font-mono">
              {product.priceUah.toLocaleString('uk-UA')} ₴
            </span>
            <span className="text-[10px] text-zinc-500 font-mono">
              €{product.price.toLocaleString('en-US')}
            </span>
          </div>

          <div className="flex items-center gap-1 text-zinc-500 text-[10px] font-mono uppercase tracking-wider">
            {product.inStock ? (
              <span className="text-emerald-500 flex items-center gap-1.5">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
                </span>
                <span>Доступно 24/7</span>
              </span>
            ) : (
              <span className="text-zinc-600">Немає</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
