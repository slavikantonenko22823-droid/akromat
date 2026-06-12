import React, { useState, useEffect, useRef } from 'react';
import { Send, Smile, Clock, ShieldCheck, X, MessageSquare, Compass, Check } from 'lucide-react';
import { SupportMessage } from '../types';

interface SupportChatProps {
  isOpen: boolean;
  onClose: () => void;
}

const CONVERSATION_STARTERS = [
  'Чи оригінальні ваші речі?',
  'Як дізнатися свій розмір Balenciaga?',
  'Для чого потрібен розділений носок у Tabi?',
  'Які у вас умови оплати та доставки?'
];

const PRESET_REPONSES: Record<string, string> = {
  'чи оригінальні ваші речі?': 'Усі речі в нашому бутіку є на 100% оригінальними архівними та колекційними речами. Ми постачаємо товари безпосередньо з міланських та паризьких дистриб\'юторів Maison Margiela, Balenciaga, Rick Owens та Jil Sander. Кожне замовлення супроводжується оригінельною коробкою, фірмовими пильовиками, сертифікатами автентичності та унікальними фірмовими шильдиками.',
  'як дізнатися свій розмір balenciaga?': 'Дякуємо за запитання. Дизайнер Демна Гвасалія розробляє одяг та взуття Balenciaga з вираженим оверсайз-силуетом (oversized fit). Якщо ви замовляєте куртку або худі, вони будуть сидіти об’ємно. Взуття (наприклад Speed Trainer) іде розмір в розмір (true to size), проте якщо ви маєте проміжний розмір, рекомендуємо замовити примірку нашого куща у нашого консультанта.',
  'для чого потрібен розділений носок у tabi?': 'О, легендарне запитання! Історія Tabi від Maison Margiela бере початок від японських шкарпеток 15 століття "табі", які розділяли великий палець для зручності носіння сандалей. Мартін Маржела представив свій перший варіант у 1988 році для створення балансу, стійкості та унікального інтелектуального силуету. Вони надзвичайно зручні завдяки особливому розродженню зв’язок стопи.',
  'які у вас умови оплати та доставки?': 'Ми забезпечуємо миттєвий автоматизований онлайн-еквайринг з безпекою 3D Secure 24/7. Доставка по Україні здійснюється безкоштовно протягом 24 годин кур\'єром або у відділення Нової Пошти. Ви можете приміряти речі безпосередньо при отриманні та оформити повернення протягом 14 днів у разі невідповідності розміру.'
};

export default function SupportChat({ isOpen, onClose }: SupportChatProps) {
  const [messages, setMessages] = useState<SupportMessage[]>([
    {
      id: 'i-1',
      sender: 'support',
      text: 'Вітаю у цілодобовому консьєрж-сервісі AKROMAT. Я ваш персональний асистент у світі деконструктивного та авангардного дизайну. Чим можу допомогти вам сьогодні?',
      timestamp: 'Щойно'
    }
  ]);
  const [inputVal, setInputVal] = useState('');
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, typing]);

  const handleSendMessage = (text: string) => {
    if (!text.trim()) return;

    const userMsg: SupportMessage = {
      id: 'u-' + Math.random(),
      sender: 'user',
      text: text,
      timestamp: new Date().toLocaleTimeString('uk-UA', { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputVal('');
    setTyping(true);

    // Auto response mapping
    setTimeout(() => {
      let replyText = 'Дякую за повідомлення. Наш автентичний стиліст вивчає ваш запит. Оскільки ми працюємо 24/7 в автоматизованому режимі, менеджер зателефонує вам протягом 5-10 хвилин для уточнення деталей.';
      const cleanCheck = text.toLowerCase().trim();

      // Find partially matching pre-configured replies
      for (const key of Object.keys(PRESET_REPONSES)) {
        if (cleanCheck.includes(key.substring(0, 15)) || key.includes(cleanCheck)) {
          replyText = PRESET_REPONSES[key];
          break;
        }
      }

      const styleReply: SupportMessage = {
        id: 's-' + Math.random(),
        sender: 'support',
        text: replyText,
        timestamp: new Date().toLocaleTimeString('uk-UA', { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, styleReply]);
      setTyping(false);
    }, 1200);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 w-full max-w-sm bg-[#050505] border border-white/10 premium-glow text-white animate-fade-in flex flex-col h-[500px]">
      
      {/* Header card support */}
      <div className="bg-[#050505] p-4 border-b border-white/10 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="relative">
            <div className="w-8 h-8 rounded-full border border-white/15 flex items-center justify-center bg-zinc-950">
              <Compass className="w-4 h-4 text-zinc-300" />
            </div>
            <span className="absolute bottom-0 right-0 block h-2.5 w-2.5 rounded-full bg-emerald-500 border border-[#0e0e11]" />
          </div>
          <div>
            <h4 className="text-xs font-mono font-bold tracking-wider text-white">СТИЛІСТ 24/7 OНЛАЙН</h4>
            <span className="text-[9px] font-mono text-zinc-500 uppercase flex items-center gap-1">
              <Clock className="w-3 h-3 text-emerald-500" /> ЧАС ВІДПОВІДІ ~ 1 ХВЛИНИ
            </span>
          </div>
        </div>
        <button
          onClick={onClose}
          className="p-1.5 text-zinc-400 hover:text-white bg-zinc-900 border border-white/10 transition-all duration-150"
          title="Мінімізувати чат"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Messages area */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-[#050505]">
        {messages.map((m) => (
          <div key={m.id} className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] p-3.5 text-xs tracking-wide leading-relaxed ${
              m.sender === 'user' 
                ? 'bg-[#E5E5E5] text-black border border-white/10' 
                : 'bg-[#121212] text-zinc-300 border border-white/10'
            }`}>
              <p>{m.text}</p>
              <div className="flex items-center justify-between gap-2 mt-1.5 text-[8px] font-mono text-zinc-500 uppercase">
                <span>{m.timestamp}</span>
                {m.sender === 'support' && (
                  <span className="text-emerald-500 flex items-center gap-0.5">
                    ● Перевірено стилістом
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
        {typing && (
          <div className="flex justify-start">
            <div className="bg-[#121212] border border-white/10 text-zinc-500 p-3 text-xs font-mono tracking-widest lowercase animate-pulse">
              асистент стилю друкує...
            </div>
          </div>
        )}
      </div>

      {/* Helper fast recommendation prompt blocks */}
      <div className="p-2.5 bg-[#050505]/40 border-t border-white/10 flex gap-1.5 overflow-x-auto no-scrollbar scroll-smooth">
        {CONVERSATION_STARTERS.map((s) => (
          <button
            key={s}
            onClick={() => handleSendMessage(s)}
            className="flex-shrink-0 bg-[#121212] hover:bg-zinc-800 text-[10px] font-sans text-zinc-400 hover:text-white border border-white/10 px-2.5 py-1.5 transition-all outline-none rounded-none whitespace-nowrap"
          >
            {s}
          </button>
        ))}
      </div>

      {/* Inputs control strip */}
      <div className="p-3 border-t border-white/10 bg-[#050505] flex items-center gap-2">
        <input
          type="text"
          placeholder="Напишіть нам..."
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSendMessage(inputVal)}
          className="flex-1 bg-[#121212] border border-white/10 focus:border-white/20 py-2 px-3 text-xs font-mono placeholder-zinc-600 focus:outline-none text-white rounded-none"
        />
        <button
          onClick={() => handleSendMessage(inputVal)}
          className="p-2.5 bg-white text-black hover:bg-zinc-200 duration-150 rounded-none cursor-pointer flex items-center justify-center"
          title="Надіслати повідомлення"
        >
          <Send className="w-3.5 h-3.5" />
        </button>
      </div>

    </div>
  );
}
