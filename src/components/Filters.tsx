import React, { useMemo } from 'react';
import { Search, SlidersHorizontal, ArrowUpDown, X, Check } from 'lucide-react';
import { Brand, Category, Product } from '../types';
import { PRODUCTS } from '../data/products';

interface FiltersProps {
  activeBrand: string;
  onBrandChange: (brand: string) => void;
  activeCategory: string;
  onCategoryChange: (category: string) => void;
  searchTerm: string;
  onSearchChange: (term: string) => void;
  sortBy: string;
  onSortByChange: (sort: string) => void;
  showOnlyInStock: boolean;
  onStockToggle: (val: boolean) => void;
  priceLimit: number;
  onPriceLimitChange: (val: number) => void;
}

export default function Filters({
  activeBrand,
  onBrandChange,
  activeCategory,
  onCategoryChange,
  searchTerm,
  onSearchChange,
  sortBy,
  onSortByChange,
  showOnlyInStock,
  onStockToggle,
  priceLimit,
  onPriceLimitChange
}: FiltersProps) {
  const brands: (Brand | 'All')[] = ['All', 'Maison Margiela', 'Balenciaga', 'Rick Owens', 'Jil Sander', 'Raf Simons', 'Ann Demeulemeester'];
  const categories: (Category | 'All')[] = ['All', 'Верхній одяг', 'Одяг', 'Взуття', 'Аксесуари'];

  const brandCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    PRODUCTS.forEach((p) => {
      counts[p.brand] = (counts[p.brand] || 0) + 1;
    });
    return counts;
  }, []);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    PRODUCTS.forEach((p) => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });
    return counts;
  }, []);

  const totalProductsCount = PRODUCTS.length;

  return (
    <div id="catalog-filters" className="w-full bg-[#050505] text-[#E5E5E5] py-6 border-b border-white/10 animate-fade-in">
      {/* Search and Sort Row */}
      <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between mb-6">
        <div className="relative flex-1 max-w-lg">
          <input
            id="search-filter-input"
            type="text"
            placeholder="Шукати за назвою, брендом, описом..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full bg-[#121212] border border-white/10 hover:border-white/25 focus:border-white/30 rounded-none py-3 pl-11 pr-10 text-sm font-mono placeholder-zinc-500 focus:outline-none transition-all duration-300 text-[#E5E5E5]"
          />
          <Search className="w-4 h-4 absolute left-4 top-3.5 text-zinc-500" />
          {searchTerm && (
            <button
              id="clear-search-button"
              onClick={() => onSearchChange('')}
              className="absolute right-3 top-3 text-zinc-400 hover:text-white transition-colors duration-150"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-4">
          {/* In Stock toggle */}
          <button
            id="stock-toggle-button"
            onClick={() => onStockToggle(!showOnlyInStock)}
            className={`flex items-center gap-2.5 px-4 py-3 text-xs font-mono tracking-widest uppercase border transition-all duration-200 ${
              showOnlyInStock 
                ? 'bg-zinc-100 text-black border-zinc-100' 
                : 'bg-transparent text-zinc-400 border-white/10 hover:border-white/30'
            }`}
          >
            <span className={`w-2 h-2 rounded-full ${showOnlyInStock ? 'bg-emerald-600' : 'bg-emerald-400 animate-pulse'}`} />
            <span>в наявності</span>
          </button>

          {/* Sort selection custom button look */}
          <div className="relative flex items-center bg-[#121212] border border-white/10 px-3 py-3">
            <ArrowUpDown className="w-3.5 h-3.5 text-zinc-400 mr-2" />
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => onSortByChange(e.target.value)}
              className="bg-transparent text-xs font-mono text-zinc-300 tracking-wider focus:outline-none pr-6 cursor-pointer appearance-none uppercase"
            >
              <option value="featured">РАДЖЕНЕ (ОБРАНЕ)</option>
              <option value="price-asc">ЦІНА: ВІД КУЛЬТОВИХ</option>
              <option value="price-desc">ЦІНА: ВІД ЕКСКЛЮЗИВНИХ</option>
              <option value="name-asc">НАЗВА А-Я</option>
            </select>
            <div className="absolute right-3.5 pointer-events-none text-zinc-500">▼</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 pt-4 border-t border-white/10">
        {/* Left Column: Category selector list */}
        <div className="space-y-4">
          <h4 className="text-xs font-mono tracking-[0.2em] text-zinc-400 uppercase flex items-center justify-between">
            <span>КАТЕГОРІЇ</span>
            <span className="text-[10px] text-zinc-600 font-mono">({totalProductsCount})</span>
          </h4>
          <div className="flex flex-col gap-2">
            {categories.map((cat) => {
              const count = cat === 'All' ? totalProductsCount : categoryCounts[cat] || 0;
              const matches = cat === 'All' ? activeCategory === 'All' : activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => onCategoryChange(cat === 'All' ? 'All' : cat)}
                  className={`flex items-center justify-between py-1.5 px-3 text-xs tracking-wider transition-all duration-150 ${
                    matches 
                      ? 'bg-white/5 text-white font-medium pl-4 border-l border-white/80' 
                      : 'text-zinc-400 hover:text-white hover:bg-white/5 pl-3'
                  }`}
                >
                  <span className="font-serif">{cat === 'All' ? 'Всі Колекції' : cat}</span>
                  <span className="text-[10px] font-mono text-zinc-600">{count}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Columns: Brand selector list */}
        <div className="lg:col-span-2 space-y-4">
          <h4 className="text-xs font-mono tracking-[0.2em] text-zinc-400 uppercase">ФІЛЬТР ЗА БРЕНДОМ</h4>
          <div className="flex flex-wrap gap-2">
            {brands.map((brand) => {
              const isSelected = brand === 'All' ? activeBrand === 'All' : activeBrand === brand;
              const count = brand === 'All' ? totalProductsCount : brandCounts[brand] || 0;
              return (
                <button
                  key={brand}
                  onClick={() => onBrandChange(brand === 'All' ? 'All' : brand)}
                  className={`px-3 py-2 text-xs font-mono tracking-widest uppercase transition-all duration-150 flex items-center gap-1.5 border ${
                    isSelected 
                      ? 'bg-white text-black border-white' 
                      : 'bg-[#121212] text-zinc-400 border-white/10 hover:border-white/30'
                  }`}
                >
                  <span>{brand === 'All' ? 'Всі Бренди' : brand}</span>
                  <span className={`text-[9px] ${isSelected ? 'text-zinc-600' : 'text-zinc-500'}`}>
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Pricing Slider Row */}
        <div className="space-y-4">
          <h4 className="text-xs font-mono tracking-[0.2em] text-zinc-400 uppercase flex items-center justify-between">
            <span>ГРАНИЧНА ЦІНА</span>
            <span className="text-xs text-white font-mono">{priceLimit.toLocaleString('uk-UA')} ₴</span>
          </h4>
          <div className="pt-2">
            <input
              id="price-range-slider"
              type="range"
              min="15000"
              max="95000"
              step="5000"
              value={priceLimit}
              onChange={(e) => onPriceLimitChange(Number(e.target.value))}
              className="w-full h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-white"
            />
            <div className="flex justify-between text-[10px] font-mono text-zinc-500 uppercase mt-2">
              <span>від 15 000 ₴</span>
              <span>до 95 000 ₴+</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
