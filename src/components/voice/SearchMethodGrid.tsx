import { useToast } from '../../hooks/useToast';
import { useLanguage } from '../../hooks/useLanguage';
import { Mic, Music, Keyboard } from 'lucide-react';

interface SearchMethodGridProps {
  onSelectMethod: (method: 'voice' | 'hum' | 'text') => void;
  activeMethod: 'voice' | 'hum' | 'text';
}

export function SearchMethodGrid({ onSelectMethod, activeMethod }: SearchMethodGridProps) {
  const { show } = useToast();
  const { t } = useLanguage();

  const methods = [
    {
      id: 'method-voice',
      type: 'voice' as const,
      icon: Mic,
      titleKey: 'voice.method.voice.title',
      descKey: 'voice.method.voice.desc',
      toastKey: 'voice.method.voice.toast',
    },
    {
      id: 'method-hum',
      type: 'hum' as const,
      icon: Music,
      titleKey: 'voice.method.hum.title',
      descKey: 'voice.method.hum.desc',
      toastKey: 'voice.method.hum.toast',
    },
    {
      id: 'method-text',
      type: 'text' as const,
      icon: Keyboard,
      titleKey: 'voice.method.text.title',
      descKey: 'voice.method.text.desc',
      toastKey: 'voice.method.text.toast',
    },
  ];

  const handleSelect = (type: 'voice' | 'hum' | 'text') => {
    onSelectMethod(type);
    const method = methods.find((m) => m.type === type);
    if (method) show(t(method.toastKey), 2000);
  };

  return (
    <div id="search-methods-grid" className="grid grid-cols-3 gap-2.5 w-full">
      {methods.map((method) => {
        const active = activeMethod === method.type;
        const Icon = method.icon;
        return (
          <button
            id={method.id}
            key={method.type}
            onClick={() => handleSelect(method.type)}
            className={`flex flex-col items-center justify-center p-3 rounded-2xl border-2 transition-all cursor-pointer min-h-[104px] text-center ${
              active
                ? 'bg-[#FAEADE] border-primary text-primary shadow-sm'
                : 'bg-slate-800 border-slate-700/60 text-slate-200 hover:border-slate-600'
            }`}
          >
            <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-1.5 ${active ? 'text-primary' : 'text-slate-300'}`}>
              <Icon className="w-5 h-5 stroke-[2.5]" />
            </div>
            <span className={`text-[17px] font-black block leading-none mb-1 ${active ? 'text-primary' : 'text-slate-100'}`}>
              {t(method.titleKey)}
            </span>
            <span className="text-[11px] text-slate-300 font-medium leading-tight line-clamp-2">
              {t(method.descKey)}
            </span>
          </button>
        );
      })}
    </div>
  );
}

export default SearchMethodGrid;
