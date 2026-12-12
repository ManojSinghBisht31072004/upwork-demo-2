import {Bot, Info, RotateCcw, Send, User} from 'lucide-react';
import {useEffect, useRef, useState} from 'react';
import {useSearchParams} from 'react-router-dom';
import {APP_CONFIG} from '@/config';
import {AI_STARTER_PROMPTS} from '@/data/assistantData';
import {askEducationalAssistant} from '@/services/aiAssistantService';
import type {ChatMessage} from '@/types';
import {sanitizeText} from '@/utils/formatters';

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: 'welcome-1',
    sender: 'assistant',
    topicTag: 'Welcome · Demo Educational Engine',
    content:
      'Welcome to the TradeMind AI Learning Assistant. Ask me about stock market fundamentals, candlestick structures, technical indicators like RSI or MACD, order types, or position-sizing math.',
    keyPoints: [
      'Responses focus on objective educational definitions and formulas.',
      'This frontend prototype uses a clearly labelled demo engine unless VITE_AI_API_ENDPOINT is wired to your backend proxy.',
    ],
    timestamp: 'Ready',
    isDemo: true,
  },
];

export default function AiAssistantPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const endRef = useRef<HTMLDivElement>(null);
  const handledQueryRef = useRef<string | null>(null);

  const submitPrompt = async (rawText: string) => {
    const clean = sanitizeText(rawText);
    if (!clean) {
      setErrorMsg('Please enter an educational trading question first.');
      return;
    }
    setErrorMsg('');

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      content: clean,
      timestamp: new Date().toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'}),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const reply = await askEducationalAssistant(clean);
      setMessages((prev) => [...prev, reply]);
    } catch {
      setErrorMsg('Unable to generate an educational response right now. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const initialQ = searchParams.get('q');
    if (initialQ && handledQueryRef.current !== initialQ) {
      handledQueryRef.current = initialQ;
      void submitPrompt(initialQ);
      setSearchParams({}, {replace: true});
    }
  }, [searchParams, setSearchParams]);

  useEffect(() => {
    endRef.current?.scrollIntoView({behavior: 'smooth'});
  }, [messages, isLoading]);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isLoading) {
      void submitPrompt(input);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-semibold text-[#16C8F5]">
            {APP_CONFIG.aiApiEndpoint
              ? 'Connected AI Endpoint'
              : 'Demo Educational Response System'}
          </p>
          <h1 className="mt-1 font-display text-3xl font-bold text-white sm:text-4xl">
            AI Trading Learning Assistant
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-400">
            Interactive study companion for market terminology, technical indicators,
            candlestick reading, and risk management formulas.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setMessages(INITIAL_MESSAGES)}
          className="inline-flex items-center gap-2 self-start rounded-lg border border-white/15 px-4 py-2 text-xs font-medium text-slate-300 hover:border-white/30 hover:text-white transition-colors"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Reset Conversation</span>
        </button>
      </div>

      {/* Educational Disclaimer */}
      <div className="mt-6 flex items-start gap-3 rounded-xl border border-[#16C8F5]/30 bg-[#0D1722] p-4 text-xs leading-relaxed text-slate-300">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#16C8F5]" />
        <div>
          <span className="font-semibold text-white">Educational Scope Notice: </span>
          This assistant explains trading concepts and mathematical formulas for study
          purposes only. It does not provide personalized investment advice, stock picks, or
          guaranteed signals.
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Starter Prompts */}
        <aside className="lg:col-span-4 space-y-4">
          <div className="rounded-2xl border border-white/10 bg-[#0D1722] p-5">
            <h2 className="font-display text-base font-semibold text-white">
              Suggested Study Topics
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              Click any topic below to explore a structured breakdown.
            </p>
            <div className="mt-4 space-y-2">
              {AI_STARTER_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  disabled={isLoading}
                  onClick={() => void submitPrompt(prompt)}
                  className="w-full rounded-xl border border-white/10 bg-[#070D14] px-3.5 py-2.5 text-left text-xs font-medium text-slate-200 hover:border-[#39F05A]/50 hover:text-[#39F05A] disabled:opacity-50 transition-colors"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Right: Chat Window */}
        <section className="lg:col-span-8 flex flex-col rounded-2xl border border-white/10 bg-[#0D1722] overflow-hidden min-h-[540px] max-h-[720px]">
          <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-5">
            {messages.map((msg) => {
              const isUser = msg.sender === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex gap-3.5 ${isUser ? 'justify-end' : 'justify-start'}`}
                >
                  {!isUser && (
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#16C8F5]/30 bg-[#070D14] text-[#16C8F5]">
                      <Bot className="h-4 w-4" />
                    </div>
                  )}

                  <div
                    className={`max-w-2xl rounded-2xl p-4 sm:p-5 ${
                      isUser
                        ? 'bg-[#39F05A] text-[#041008]'
                        : 'border border-white/10 bg-[#070D14] text-slate-200'
                    }`}
                  >
                    {!isUser && msg.topicTag && (
                      <div className="mb-1.5 text-xs font-semibold text-[#16C8F5]">
                        {msg.topicTag}
                      </div>
                    )}
                    <p
                      className={`text-sm leading-relaxed ${
                        isUser ? 'font-medium text-[#041008]' : 'text-slate-200'
                      }`}
                    >
                      {msg.content}
                    </p>

                    {msg.formula && (
                      <div className="mt-3 rounded-lg border border-white/10 bg-[#0D1722] px-3.5 py-2.5 font-mono text-xs text-[#39F05A]">
                        {msg.formula}
                      </div>
                    )}

                    {msg.keyPoints && msg.keyPoints.length > 0 && (
                      <ul className="mt-3 space-y-1.5 border-t border-white/10 pt-3 text-xs text-slate-300">
                        {msg.keyPoints.map((pt) => (
                          <li key={pt} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#39F05A]" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    <div
                      className={`mt-2 text-[11px] ${
                        isUser ? 'text-[#041008]/70' : 'text-slate-500'
                      }`}
                    >
                      {msg.timestamp}
                    </div>
                  </div>

                  {isUser && (
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-[#070D14] text-slate-200">
                      <User className="h-4 w-4" />
                    </div>
                  )}
                </div>
              );
            })}

            {isLoading && (
              <div className="flex items-center gap-3 text-xs text-slate-400">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#16C8F5]/30 bg-[#070D14] text-[#16C8F5]">
                  <Bot className="h-4 w-4" />
                </div>
                <span>Preparing structured educational explanation...</span>
              </div>
            )}
            <div ref={endRef} />
          </div>

          <form
            onSubmit={handleFormSubmit}
            className="border-t border-white/10 bg-[#070D14] p-4"
          >
            {errorMsg && (
              <p className="mb-2 text-xs font-medium text-rose-400" role="alert">
                {errorMsg}
              </p>
            )}
            <div className="flex gap-3">
              <label htmlFor="assistant-input" className="sr-only">
                Ask an educational question
              </label>
              <input
                id="assistant-input"
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about candlestick patterns, RSI, stop-loss sizing, or order types..."
                className="flex-1 rounded-lg border border-white/15 bg-[#0D1722] px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#39F05A] focus:outline-none"
              />
              <button
                type="submit"
                disabled={isLoading}
                className="inline-flex items-center gap-2 rounded-lg bg-[#39F05A] px-5 py-2.5 text-sm font-semibold text-[#041008] hover:bg-[#2CD84C] disabled:opacity-50 transition-colors whitespace-nowrap"
              >
                <Send className="h-4 w-4" />
                <span>Send</span>
              </button>
            </div>
          </form>
        </section>
      </div>
    </div>
  );
}
