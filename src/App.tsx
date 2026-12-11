import { BookOpen, History, Layers, MessageSquareText } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { AnalyzerView } from './components/AnalyzerView';
import { BatchView } from './components/BatchView';
import { HistoryView } from './components/HistoryView';
import { TheoryView } from './components/TheoryView';
import {
  analyzeSentiment,
  SAMPLE_TEXTS,
  type HistoryEntry,
} from './utils/sentimentEngine';

type ActiveTab = 'analyzer' | 'batch' | 'theory' | 'history';

const STORAGE_KEY = 'sentimentlab_history_v1';

const NAV_ITEMS: { id: ActiveTab; label: string; icon: typeof MessageSquareText }[] = [
  { id: 'analyzer', label: 'Tahlil', icon: MessageSquareText },
  { id: 'batch', label: 'To‘plam', icon: Layers },
  { id: 'theory', label: 'Nazariya', icon: BookOpen },
  { id: 'history', label: 'Tarix', icon: History },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('analyzer');
  const [text, setText] = useState<string>(SAMPLE_TEXTS[0].text);
  const [sampleIndex, setSampleIndex] = useState<number>(0);
  const [justSaved, setJustSaved] = useState<boolean>(false);

  const [history, setHistory] = useState<HistoryEntry[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage read errors
    }
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
    } catch {
      // Ignore storage write errors
    }
  }, [history]);

  const result = useMemo(() => analyzeSentiment(text), [text]);

  const handleSaveHistory = () => {
    if (!text.trim()) return;
    const entry: HistoryEntry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      timestamp: Date.now(),
      text: result.text,
      label: result.label,
      compound: result.compound,
      language: result.language,
    };
    setHistory((prev) => [entry, ...prev].slice(0, 50));
    setJustSaved(true);
    setTimeout(() => setJustSaved(false), 1800);
  };

  const handleCycleSample = () => {
    const nextIdx = (sampleIndex + 1) % SAMPLE_TEXTS.length;
    setSampleIndex(nextIdx);
    setText(SAMPLE_TEXTS[nextIdx].text);
    setActiveTab('analyzer');
  };

  const handleSelectFromHistory = (selectedText: string) => {
    setText(selectedText);
    setActiveTab('analyzer');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteEntry = (id: string) => {
    setHistory((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearHistory = () => {
    setHistory([]);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 pb-20 md:pb-10">
      {/* Desktop & Mobile Top Header (3-zone contract; static on mobile so sticky stays <= 15%) */}
      <header className="relative md:sticky md:top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 md:h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <button
            type="button"
            onClick={() => setActiveTab('analyzer')}
            className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
          >
            SentimentLab
          </button>

          {/* Zone 2: 4 clean single-line text navigation links */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium" aria-label="Asosiy navigatsiya">
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`py-5 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'border-blue-600 text-slate-900 font-semibold'
                      : 'border-transparent text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={handleCycleSample}
              className="min-h-[40px] px-4 py-2 rounded-xl bg-slate-900 text-white text-xs sm:text-sm font-medium hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Namuna almashtirish
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 pt-5 sm:pt-7">
        {/* Clean Topic Header */}
        <section className="mb-5 sm:mb-6">
          <div className="text-xs font-medium text-slate-500 mb-1">
            Tabiiy tilni qayta ishlash · Mustaqil ish dasturi
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Matnlar sentiment tahlili
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mt-1 max-w-2xl">
            O‘zbek, ingliz va rus tillaridagi matnlarning hissiy ohangini (ijobiy, salbiy yoki
            neytral) so‘zlar kesimida tezkor aniqlang.
          </p>
        </section>

        {/* Active View */}
        {activeTab === 'analyzer' && (
          <AnalyzerView
            text={text}
            onTextChange={setText}
            result={result}
            onSaveHistory={handleSaveHistory}
            justSaved={justSaved}
          />
        )}

        {activeTab === 'batch' && <BatchView />}

        {activeTab === 'theory' && <TheoryView />}

        {activeTab === 'history' && (
          <HistoryView
            items={history}
            onSelectEntry={handleSelectFromHistory}
            onDeleteEntry={handleDeleteEntry}
            onClearAll={handleClearHistory}
          />
        )}
      </main>

      {/* Quiet Desktop Footer */}
      <footer className="hidden md:block max-w-6xl w-full mx-auto px-6 pt-10 text-xs text-slate-500">
        <div className="border-t border-slate-200 pt-5 flex items-center justify-between">
          <span>SentimentLab — Tabiiy tilni qayta ishlash bo‘yicha o‘quv dasturi</span>
          <span>Leksikon va VADER normallashtirish modeli</span>
        </div>
      </footer>

      {/* Mobile Fixed Bottom Navigation Bar (56px height, well under 15% cap) */}
      <nav
        aria-label="Mobil menyu"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 pb-safe"
      >
        <div className="grid grid-cols-4 h-14">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveTab(item.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 transition-colors ${
                  isActive ? 'text-blue-600' : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                <Icon className="w-5 h-5" strokeWidth={isActive ? 2.25 : 1.75} aria-hidden="true" />
                <span className="text-[11px] font-medium tracking-tight whitespace-nowrap">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
