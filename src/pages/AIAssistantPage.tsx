import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Send, Bot, User } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';

interface Message {
  id: number;
  role: 'bot' | 'user';
  text: string;
}

const DEMO_REPLIES: Record<string, string> = {
  default: '您好！我是樂聲 AI 助手 🎵 您可以問我：\n・推薦一首老歌\n・幫我找鄧麗君的歌\n・我想唱懷舊歌曲',
};

const PRESET_QA: { keywords: string[]; reply: string }[] = [
  {
    keywords: ['推薦', '好聽', '老歌', '懷舊'],
    reply: '為您推薦幾首長輩最愛的懷舊金曲：\n🎵 月亮代表我的心 — 鄧麗君\n🎵 甜蜜蜜 — 鄧麗君\n🎵 梅花 — 費玉清\n\n點選歌名即可開始播放喔！',
  },
  {
    keywords: ['鄧麗君', '君'],
    reply: '鄧麗君的歌曲在本平台共有 12 首，以下是熱門推薦：\n🎵 月亮代表我的心\n🎵 甜蜜蜜\n🎵 恰似你的溫柔\n\n要我幫您直接播放哪一首嗎？',
  },
  {
    keywords: ['費玉清', '費'],
    reply: '費玉清的歌曲共有 8 首，以下是熱門推薦：\n🎵 梅花\n🎵 一剪梅\n🎵 千里之外\n\n要我幫您直接播放哪一首嗎？',
  },
  {
    keywords: ['找', '搜尋', '搜索'],
    reply: '您可以透過以下方式找歌：\n🎤 說出歌名 — 直接說歌名或歌手\n🎵 哼旋律 — 哼幾句旋律就能找到\n⌨️ 打字找 — 輸入歌名或歌詞\n\n要我帶您去找歌嗎？',
  },
  {
    keywords: ['合唱', '朋友', '揪', '一起'],
    reply: '揪朋友合唱很簡單！\n1️⃣ 選好歌曲後點「揪朋友唱」\n2️⃣ 用 LINE 或簡訊發送邀請連結\n3️⃣ 朋友點連結即可一起同步合唱 🎉\n\n不需要出門，在家就能跟朋友一起唱！',
  },
];

function getBotReply(input: string): string {
  const trimmed = input.trim();
  for (const qa of PRESET_QA) {
    if (qa.keywords.some((kw) => trimmed.includes(kw))) {
      return qa.reply;
    }
  }
  return `我現在還在學習中 🤖 您說的「${trimmed}」我還不太懂，但您可以試試問我：推薦老歌、找鄧麗君的歌、或是怎麼揪朋友合唱！`;
}

export function AIAssistantPage() {
  const navigate = useNavigate();
  const { language } = useLanguage();
  const [messages, setMessages] = useState<Message[]>([
    { id: 0, role: 'bot', text: DEMO_REPLIES.default },
  ]);
  const [input, setInput] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = () => {
    const text = input.trim();
    if (!text) return;

    const userMsg: Message = { id: Date.now(), role: 'user', text };
    const botReply: Message = { id: Date.now() + 1, role: 'bot', text: getBotReply(text) };

    setMessages((prev) => [...prev, userMsg, botReply]);
    setInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') handleSend();
  };

  const quickPrompts = ['推薦懷舊老歌', '鄧麗君的歌', '怎麼揪朋友合唱'];

  return (
    <div className="w-full max-w-[430px] min-h-screen bg-warm-bg flex flex-col mx-auto shadow-2xl border-x border-warm-border/60">
      {/* Header */}
      <header className="flex items-center gap-3 px-5 py-4 bg-white border-b border-warm-border shadow-sm sticky top-0 z-10">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-1 px-3 h-11 bg-warm-bg border border-warm-border rounded-xl text-ink font-bold text-base cursor-pointer active:scale-95 transition-all"
        >
          <ChevronLeft className="w-5 h-5 stroke-[2.5]" />
          {language === 'zh' ? '返回' : 'Back'}
        </button>
        <div className="flex items-center gap-2 flex-1">
          <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center shadow-sm shrink-0">
            <Bot className="w-5 h-5 text-white stroke-[2]" />
          </div>
          <div>
            <p className="text-[15px] font-black text-ink leading-tight">
              {language === 'zh' ? 'AI 小助手' : 'AI Assistant'}
            </p>
            <p className="text-[11px] text-emerald-600 font-bold">● 線上服務中</p>
          </div>
        </div>
        <div className="text-[11px] bg-orange-100 text-primary font-black px-2.5 py-1 rounded-full border border-primary/20">
          示意功能
        </div>
      </header>

      {/* Message area */}
      <div className="flex-1 overflow-y-auto px-4 py-5 flex flex-col gap-4 pb-40">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex items-end gap-2 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
          >
            {/* Avatar */}
            <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
              msg.role === 'bot' ? 'bg-primary shadow-sm' : 'bg-slate-300'
            }`}>
              {msg.role === 'bot'
                ? <Bot className="w-4 h-4 text-white stroke-[2]" />
                : <User className="w-4 h-4 text-slate-600 stroke-[2]" />}
            </div>

            {/* Bubble */}
            <div className={`max-w-[78%] px-4 py-3 rounded-2xl text-[14px] font-bold leading-relaxed whitespace-pre-line shadow-sm ${
              msg.role === 'bot'
                ? 'bg-white text-ink border border-warm-border rounded-tl-sm'
                : 'bg-primary text-white rounded-tr-sm'
            }`}>
              {msg.text}
            </div>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      {/* Quick prompts + input fixed at bottom */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-white border-t border-warm-border px-4 pt-3 pb-5 flex flex-col gap-2.5 shadow-[0_-4px_12px_rgba(0,0,0,0.06)]">
        {/* Quick prompts */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-0.5">
          {quickPrompts.map((p) => (
            <button
              key={p}
              onClick={() => { setInput(p); }}
              className="shrink-0 bg-orange-50 text-primary text-[12px] font-black px-3 py-1.5 rounded-full border border-primary/20 cursor-pointer active:scale-95 transition-all hover:bg-orange-100"
            >
              {p}
            </button>
          ))}
        </div>

        {/* Text input */}
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={language === 'zh' ? '輸入您的問題...' : 'Type your question...'}
            className="flex-1 min-h-[48px] bg-[#EEF3F7] text-ink font-bold text-[14px] px-4 rounded-2xl outline-none focus:ring-2 focus:ring-primary/25 border-none"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim()}
            className="w-12 h-12 bg-primary text-white rounded-2xl flex items-center justify-center shrink-0 cursor-pointer active:scale-95 transition-all disabled:opacity-40 shadow-sm"
          >
            <Send className="w-5 h-5 stroke-[2]" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default AIAssistantPage;
