import React, { useState, useEffect } from 'react';
import { ArrowRight, Sparkles, ShieldCheck, CreditCard, RotateCcw, Clock } from 'lucide-react';

interface HeroProps {
  onExploreClick: () => void;
  onBrandSelect: (brand: string) => void;
}

const SLIDES = [
  {
    image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=1600',
    subtitle: 'Maison Margiela / Balenciaga / Rick Owens',
    title: 'ЕСТЕTIKA ДЕКОНСТРУКЦIЇ & АВАНГАРДУ',
    description: 'Колекційний одяг з духом свободи та деструктивні концептуальні силуети для шанувальників інтелектуальної моди.',
    tag: 'ARCHIVE SELECTION'
  },
  {
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&q=80&w=1600',
    subtitle: '100% Оригінальність Гарантовано',
    title: 'ПРЕМIУМ СЛУЖБА СТИЛЮ ЦIЛОДOБОВО',
    description: 'Оформлюйте та сплачуйте замовлення онлайн 24 години на добу, 7 днів на тиждень із автоматизованим миттєвим процесингом.',
    tag: 'ONLINE APPAREL ENGINE'
  }
];

export default function Hero({ onExploreClick, onBrandSelect }: HeroProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div id="app-hero" className="relative bg-black select-none overflow-hidden h-[75vh] min-h-[500px]">
      {/* Background slide images with subtle crossfade */}
      {SLIDES.map((slide, idx) => (
        <div
          key={idx}
          className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
            idx === currentSlide ? 'opacity-40 scale-100' : 'opacity-0 scale-105 pointer-events-none'
          } transform duration-1000`}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover object-center filter grayscale contrast-125"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505]/60" />
        </div>
      ))}

      {/* Hero Interactive Board with extreme editorial layout */}
      <div className="absolute inset-0 z-10 flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col justify-center">
          <div className="max-w-2xl text-left">
            <span className="inline-flex items-center gap-2 px-2.5 py-1 bg-white/5 border border-white/10 text-white font-mono text-[9px] tracking-[0.25em] uppercase mb-6 animate-fade-in">
              <Sparkles className="w-3 h-3 text-zinc-400" />
              {SLIDES[currentSlide].tag}
            </span>

            {/* Brands concept */}
            <p className="text-xs sm:text-sm font-mono tracking-[0.3em] text-zinc-400 uppercase mb-3 uppercase">
              {SLIDES[currentSlide].subtitle}
            </p>

            {/* Main Headline */}
            <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl font-light text-white leading-tight tracking-wide mb-6">
              {SLIDES[currentSlide].title}
            </h1>

            {/* Narrative text */}
            <p className="text-zinc-400 text-sm sm:text-base font-light italic tracking-wide max-w-lg mb-8 leading-relaxed">
              {SLIDES[currentSlide].description}
            </p>

            {/* Quick Actions */}
            <div className="flex flex-wrap items-center gap-4">
              <button
                id="hero-explore-button"
                onClick={onExploreClick}
                className="group flex items-center justify-between gap-4 bg-white hover:bg-zinc-200 text-black px-6 py-4.5 text-xs font-mono tracking-widest uppercase transition-all duration-300"
              >
                <span>ПЕРЕГЛЯНУТИ КАТАЛОГ</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-200 text-black" />
              </button>

              <button
                id="hero-select-margiela"
                onClick={() => onBrandSelect('Maison Margiela')}
                className="bg-transparent hover:bg-white/5 text-white border border-white/10 hover:border-white/30 px-6 py-4.5 text-xs font-mono tracking-widest uppercase transition-all duration-200"
              >
                Maison Margiela
              </button>
              <button
                id="hero-select-balenciaga"
                onClick={() => onBrandSelect('Balenciaga')}
                className="bg-transparent hover:bg-white/5 text-white border border-white/10 hover:border-white/30 px-6 py-4.5 text-xs font-mono tracking-widest uppercase transition-all duration-200"
              >
                Balenciaga
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Indicators */}
      <div className="absolute bottom-6 right-8 z-20 flex gap-2">
        {SLIDES.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            className={`w-12 h-1 transition-all duration-300 ${
              idx === currentSlide ? 'bg-white' : 'bg-white/20 hover:bg-white/40'
            }`}
            title={`Slide ${idx + 1}`}
          />
        ))}
      </div>

      {/* Quick features bar at the bottom */}
      <div className="absolute bottom-0 left-0 right-0 z-20 bg-[#050505]/95 backdrop-blur-xs border-t border-white/10 py-4 px-4 hidden lg:block">
        <div className="max-w-7xl mx-auto grid grid-cols-4 gap-4 text-center">
          <div className="flex items-center justify-center gap-2.5 text-zinc-400 font-mono text-[10px] tracking-wider uppercase">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>100% АВТЕНТИЧНИЙ ДИЗАЙН</span>
          </div>
          <div className="flex items-center justify-center gap-2.5 text-zinc-400 font-mono text-[10px] tracking-wider uppercase border-l border-white/10">
            <CreditCard className="w-4 h-4 text-emerald-400" />
            <span>ОНЛАЙН-ОПЛАТА 3DS SECURE</span>
          </div>
          <div className="flex items-center justify-center gap-2.5 text-zinc-400 font-mono text-[10px] tracking-wider uppercase border-l border-white/10">
            <Clock className="w-4 h-4 text-emerald-400" />
            <span>ОБРОБКА ЗАМОВЛЕНЬ 24/7</span>
          </div>
          <div className="flex items-center justify-center gap-2.5 text-zinc-400 font-mono text-[10px] tracking-wider uppercase border-l border-white/10">
            <RotateCcw className="w-4 h-4 text-emerald-400" />
            <span>ПРИМІРКА ТА ПОВЕРНЕННЯ 14 ДНІВ</span>
          </div>
        </div>
      </div>
    </div>
  );
}
