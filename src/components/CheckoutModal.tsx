import React, { useState } from 'react';
import { X, CreditCard, ShieldCheck, Landmark, CheckCircle2, Loader2, Sparkles, AlertCircle, ShoppingBag } from 'lucide-react';
import { CartItem } from '../types';

interface CheckoutModalProps {
  cart: CartItem[];
  onClose: () => void;
  onPaymentSuccess: (details: any) => void;
  clearCart: () => void;
}

export default function CheckoutModal({
  cart,
  onClose,
  onPaymentSuccess,
  clearCart
}: CheckoutModalProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('Київ');
  const [branch, setBranch] = useState('');
  
  // Card states
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  
  // App status states
  const [processingState, setProcessingState] = useState<'idle' | 'calling' | 'secure_validation' | 'completed'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const totalAmount = cart.reduce((acc, item) => acc + item.product.priceUah * item.quantity, 0);

  // Formatting cardNumber: XXXX XXXX XXXX XXXX
  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let val = e.target.value.replace(/\D/g, '');
    if (val.length > 16) val = val.slice(0, 16);
    const matches = val.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || '';
    const parts = [];

    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }

    if (parts.length > 0) {
      setCardNumber(parts.join(' '));
    } else {
      setCardNumber(val);
    }
  };

  // Formatting expiry: MM/YY
  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let val = e.target.value.replace(/\D/g, '');
    if (val.length > 4) val = val.slice(0, 4);
    if (val.length >= 2) {
      setExpiry(val.slice(0, 2) + '/' + val.slice(2, 4));
    } else {
      setExpiry(val);
    }
  };

  // Formatting CVV: XXX
  const handleCvvChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/\D/g, '');
    if (val.length <= 3) {
      setCvv(val);
    }
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!fullName || !email || !phone || !branch) {
      setErrorMessage('Будь ласка, заповніть усі обов’язкові поля доставки.');
      return;
    }

    if (cardNumber.replace(/\s/g, '').length < 16) {
      setErrorMessage('Неправильний номер картки. Потрібно вказати 16 цифр.');
      return;
    }

    if (expiry.length < 5) {
      setErrorMessage('Неправильний термін дії картки (формат MM/YY).');
      return;
    }

    if (cvv.length < 3) {
      setErrorMessage('Неправильний код безпеки CVV (3 цифри).');
      return;
    }

    // Begin premium simulation
    setProcessingState('calling');
    setTimeout(() => {
      setProcessingState('secure_validation');
      setTimeout(() => {
        setProcessingState('completed');
        setTimeout(() => {
          onPaymentSuccess({
            fullName,
            email,
            phone,
            city,
            branch,
            receiptId: 'AKR-' + Math.floor(100000 + Math.random() * 900000),
            amount: totalAmount
          });
          clearCart();
        }, 1500);
      }, 2000);
    }, 1500);
  };

  if (processingState === 'completed') {
    return (
      <div className="fixed inset-0 z-50 overflow-y-auto bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
        <div className="bg-[#050505] border border-white/10 p-8 w-full max-w-md text-center rounded-none animate-fade-in text-white shadow-2xl">
          <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-8 h-8 text-emerald-400 animate-bounce" />
          </div>
          
          <span className="text-[10px] font-mono tracking-[0.3em] text-emerald-400 uppercase">ОПЛАТА УСПІШНА</span>
          <h2 className="font-serif text-2xl font-light text-white mt-2 mb-4">ДЯКУЄМО ЗА ЗАМОВЛЕННЯ</h2>
          <p className="text-zinc-400 text-xs font-mono uppercase tracking-wider mb-6">
            МИ ПРАЦЮЄМО 24/7. ВАШ ЧЕК ВЖЕ НАДІСЛАНО НА {email.toUpperCase()}. НАШ КУР’ЄР ЗВ’ЯЖЕТЬСЯ З ВАМИ НАЙБЛИЖЧИМ ЧАСОМ.
          </p>

          <div className="bg-[#121212] p-4 border border-white/10 space-y-2 text-left mb-6 font-mono text-xs">
            <div className="flex justify-between text-zinc-500">
              <span>СТАТУС:</span>
              <span className="text-emerald-400 uppercase">ПІДТВЕРДЖЕНО 24/7</span>
            </div>
            <div className="flex justify-between text-zinc-500">
              <span>СУМА ОПЛАТИ:</span>
              <span className="text-white font-semibold">{totalAmount.toLocaleString('uk-UA')} ₴</span>
            </div>
            <div className="flex justify-between text-zinc-500">
              <span>ОТРИМУВАЧ:</span>
              <span className="text-white uppercase line-clamp-1">{fullName}</span>
            </div>
            <div className="flex justify-between text-zinc-500">
              <span>ДОСТАВКА:</span>
              <span className="text-white uppercase text-right leading-tight">НОВА ПОШТА, {city}, ВІДДІЛЕННЯ №{branch}</span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-full bg-white text-black font-mono text-xs tracking-widest uppercase py-4 hover:bg-zinc-200 transition-all duration-200"
          >
            ПОВЕРНУТИСЬ ДО БУТІКА
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#050505] border border-white/10 w-full max-w-3xl overflow-hidden rounded-none animate-fade-in premium-glow relative">
        
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-10 p-2 text-zinc-400 hover:text-white bg-[#121212] border border-white/10 transition-all duration-150"
          title="Скасувати оплату"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Loading overlay states for simulation */}
        {processingState !== 'idle' && (
          <div className="absolute inset-0 z-50 bg-[#0c0c0e]/95 backdrop-blur-md flex flex-col items-center justify-center text-center p-8 text-white">
            <Loader2 className="w-12 h-12 text-zinc-400 animate-spin mb-6" />
            
            {processingState === 'calling' && (
              <div className="space-y-2">
                <span className="text-[10px] font-mono tracking-[0.25em] text-zinc-500 uppercase block">КРОК 1 / 2</span>
                <h3 className="font-serif text-xl font-light">БЕЗПЕЧНЕ З’ЄДНАННЯ З БАНКОМ-ЕКВАЙЄРОМ...</h3>
                <p className="text-xs font-mono text-zinc-500 max-w-sm uppercase tracking-wider mx-auto leading-relaxed">
                  Будь ласка, зачекайте. Відбувається перевірка платіжного шлюзу та наявність лімітів на оплату в інтернеті.
                </p>
              </div>
            )}

            {processingState === 'secure_validation' && (
              <div className="space-y-2">
                <span className="text-[10px] font-mono tracking-[0.25em] text-emerald-400 uppercase block">КРОК 2 / 2</span>
                <h3 className="font-serif text-xl font-light text-emerald-400 flex items-center justify-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-emerald-400" />
                  <span>3D SECURE АВТОРИЗАЦІЯ ПРЕМІУМ-ПЛАТЕЖУ...</span>
                </h3>
                <p className="text-xs font-mono text-zinc-400 max-w-sm uppercase tracking-wider mx-auto leading-relaxed">
                  Опрацьовуємо токен платіжної транзакції. Наш унікальний робот 24/7 фіксує переказ від імені {fullName.toUpperCase()}.
                </p>
              </div>
            )}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-5">
          
          {/* Left Column: Form (Delivery + Credit Card) */}
          <form onSubmit={handlePaymentSubmit} className="p-6 sm:p-8 md:col-span-3 space-y-6">
            <div>
              <span className="text-[9px] font-mono tracking-[0.3em] text-emerald-400 uppercase block mb-1">ФОРМА ОФОРМЛЕННЯ</span>
              <h2 className="font-serif text-2xl text-white font-light tracking-wide">ІНТЕГРОВАНА ЦІЛОДОБОВА ОПЛАТА</h2>
            </div>

            {errorMessage && (
              <div className="bg-rose-950/40 border border-rose-500/20 text-rose-300 p-3 text-xs font-mono flex items-center gap-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* Delivery Fields */}
            <div className="space-y-3">
              <h3 className="text-xs font-mono tracking-widest text-zinc-400 uppercase border-b border-white/10 pb-1.5">
                1. ДОСТАВКА НОВОЮ ПОШТОЮ (ВІДПРАВКА 24/7)
              </h3>
              <div className="grid grid-cols-1 gap-3">
                <div>
                  <label className="text-[10px] font-mono text-zinc-500 uppercase block mb-1">ПІБ Отримувача *</label>
                  <input
                    type="text"
                    required
                    placeholder="Шевченко Андрій Миколайович"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full bg-[#121212] border border-white/10 focus:border-white/20 py-2.5 px-3 text-xs font-mono text-white placeholder-zinc-700 outline-none rounded-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[10px] font-mono text-zinc-400 uppercase block mb-1">Електронна пошта *</label>
                    <input
                      type="email"
                      required
                      placeholder="client@designer.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-[#121212] border border-white/10 focus:border-white/20 py-2.5 px-3 text-xs font-mono text-white placeholder-zinc-700 outline-none rounded-none"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-mono text-zinc-400 uppercase block mb-1">Номер телефону *</label>
                    <input
                      type="tel"
                      required
                      placeholder="+380 99 123 4567"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-[#121212] border border-white/10 focus:border-white/20 py-2.5 px-3 text-xs font-mono text-white placeholder-zinc-700 outline-none rounded-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[10px] font-mono text-zinc-400 uppercase block mb-1">Місто отримання *</label>
                    <input
                      type="text"
                      required
                      placeholder="Київ"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full bg-[#121212] border border-white/10 focus:border-white/20 py-2.5 px-3 text-xs font-mono text-white placeholder-zinc-700 outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-mono text-zinc-400 uppercase block mb-1">№ Відділення Нової Пошти *</label>
                    <input
                      type="text"
                      required
                      placeholder="Відділення №4 (пл. Перемоги)"
                      value={branch}
                      onChange={(e) => setBranch(e.target.value)}
                      className="w-full bg-[#121212] border border-white/10 focus:border-white/20 py-2.5 px-3 text-xs font-mono text-white placeholder-zinc-700 outline-none"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Credit Card info */}
            <div className="space-y-3">
              <h3 className="text-xs font-mono tracking-widest text-[#E5E5E5] uppercase border-b border-white/10 pb-1.5">
                2. ОНЛАЙН-ОПЛАТА КАРТКОЮ (3D SECURE)
              </h3>
              <div className="bg-[#121212] p-4 border border-white/10 space-y-3.5">
                <div>
                  <label className="text-[10px] font-mono text-zinc-400 uppercase block mb-1">Номер банківської карти *</label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      placeholder="4441 1144 5555 6666"
                      value={cardNumber}
                      onChange={handleCardNumberChange}
                      className="w-full bg-[#050505] border border-white/10 focus:border-white/20 py-2.5 pl-11 pr-3 text-xs font-mono text-white placeholder-zinc-700 outline-none rounded-none"
                    />
                    <CreditCard className="w-4 h-4 absolute left-3 top-3 text-zinc-600" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[10px] font-mono text-zinc-400 uppercase block mb-1">Термін дії *</label>
                    <input
                      type="text"
                      required
                      placeholder="MM/YY"
                      value={expiry}
                      onChange={handleExpiryChange}
                      className="w-full bg-[#050505] border border-white/10 focus:border-white/20 py-2.5 px-3 text-xs font-mono text-white placeholder-zinc-700 outline-none rounded-none text-center"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-mono text-zinc-400 uppercase block mb-1">Форвардна безпека (CVV) *</label>
                    <input
                      type="password"
                      required
                      placeholder="•••"
                      maxLength={3}
                      value={cvv}
                      onChange={handleCvvChange}
                      className="w-full bg-[#050505] border border-white/10 focus:border-white/20 py-2.5 px-3 text-xs font-mono text-white placeholder-zinc-700 outline-none rounded-none text-center tracking-widest"
                    />
                  </div>
                </div>
              </div>
            </div>

            <button
              id="confirm-checkout-action-button"
              type="submit"
              className="w-full bg-white text-black font-mono text-xs tracking-widest uppercase py-4 hover:bg-zinc-200 transition-all duration-200 flex items-center justify-center gap-2"
            >
              <ShieldCheck className="w-4 h-4 text-black" />
              <span>СПЛАТИТИ ОНЛАЙН {totalAmount.toLocaleString('uk-UA')} ₴</span>
            </button>
          </form>

          {/* Right Column: Order Summary details */}
          <div className="md:col-span-2 bg-[#121212] p-6 sm:p-8 border-t md:border-t-0 md:border-l border-white/10 flex flex-col justify-between">
            <div>
              <span className="text-[9px] font-mono tracking-[0.25em] text-zinc-500 uppercase block mb-1">ВАШ КОШИК</span>
              <h3 className="font-serif text-lg text-white mb-4">СПИСОК ТОВАРІВ</h3>
              
              <div className="space-y-3 max-h-[250px] overflow-y-auto pr-2">
                {cart.map((item, idx) => (
                  <div key={idx} className="flex gap-3 py-2 border-b border-white/10 text-xs font-mono">
                    <span className="text-zinc-500">{item.quantity}x</span>
                    <div className="flex-1">
                      <span className="text-white block line-clamp-1">{item.product.name}</span>
                      <span className="text-[10px] text-zinc-500 uppercase tracking-widest block">{item.product.brand} • РОЗМІР {item.selectedSize}</span>
                    </div>
                    <span className="text-zinc-300">{(item.product.priceUah * item.quantity).toLocaleString('uk-UA')} ₴</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Calculations Box */}
            <div className="space-y-3 pt-6 border-t border-white/10">
              <div className="flex justify-between text-xs font-mono text-zinc-400 uppercase">
                <span>Експрес-доставка:</span>
                <span className="text-emerald-400">БЕЗКОШТОВНО</span>
              </div>
              <div className="flex justify-between text-xs font-mono text-zinc-400 uppercase">
                <span>Кур’єрська збірка:</span>
                <span className="text-emerald-400">ВКЛЮЧЕНО</span>
              </div>
              
              <div className="bg-[#050505] p-4 border border-white/10 space-y-1">
                <span className="text-[9px] font-mono text-zinc-500 uppercase block">Усього до оплати</span>
                <div className="flex justify-between items-baseline">
                  <span className="text-lg font-bold font-mono text-white">
                    {totalAmount.toLocaleString('uk-UA')} ₴
                  </span>
                  <span className="text-[10px] text-zinc-400 font-mono">
                    ~ €{Math.round(totalAmount / 45).toLocaleString('en-US')}
                  </span>
                </div>
              </div>

              {/* Security label */}
              <div className="text-[10px] font-mono text-zinc-500 leading-normal uppercase text-left space-y-1 mt-4">
                <p className="flex items-center gap-1 text-emerald-400">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>АВТОМАТИЗОВАНИЙ ПРОЦЕСИНГ</span>
                </p>
                <p>Ваші платіжні дані захищено шифруванням AES-256. Магазин не зберігає інформацію платіжних карток.</p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
