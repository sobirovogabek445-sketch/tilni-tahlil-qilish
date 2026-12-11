import { BookmarkPlus, Check, RotateCcw, Sparkles } from 'lucide-react';
import { useState } from 'react';
import {
  SAMPLE_TEXTS,
  type AnalyzedToken,
  type SentimentResult,
} from '../utils/sentimentEngine';
import { SentimentGauge } from './SentimentGauge';

interface AnalyzerViewProps {
  text: string;
  onTextChange: (value: string) => void;
  result: SentimentResult;
  onSaveHistory: () => void;
  justSaved: boolean;
}

function getTokenStyle(token: AnalyzedToken, isSelected: boolean): string {
  const ring = isSelected ? 'ring-2 ring-blue-600 ring-offset-1' : '';
  switch (token.role) {
    case 'positive':
      return `bg-emerald-50 text-emerald-900 border-emerald-200 hover:bg-emerald-100 ${ring}`;
    case 'negative':
      return `bg-rose-50 text-rose-900 border-rose-200 hover:bg-rose-100 ${ring}`;
    case 'negation':
      return `bg-amber-50 text-amber-900 border-amber-200 hover:bg-amber-100 ${ring}`;
    case 'intensifier':
    case 'diminisher':
      return `bg-blue-50 text-blue-900 border-blue-200 hover:bg-blue-100 ${ring}`;
    case 'emoji':
      return `bg-slate-100 text-slate-900 border-slate-200 hover:bg-slate-200 ${ring}`;
    case 'stopword':
      return `bg-slate-50 text-slate-400 border-slate-200/70 hover:bg-slate-100 ${ring}`;
    default:
      return `bg-white text-slate-700 border-slate-200 hover:bg-slate-50 ${ring}`;
  }
}

function getRoleLabel(role: AnalyzedToken['role']): string {
  switch (role) {
    case 'positive':
      return 'Ijobiy so‘z';
    case 'negative':
      return 'Salbiy so‘z';
    case 'negation':
      return 'Inkor';
    case 'intensifier':
      return 'Kuchaytirgich';
    case 'diminisher':
      return 'Yumshatgich';
    case 'emoji':
      return 'Emoji';
    case 'stopword':
      return 'Stop-so‘z';
    default:
      return 'Neytral';
  }
}

export function AnalyzerView({
  text,
  onTextChange,
  result,
  onSaveHistory,
  justSaved,
}: AnalyzerViewProps) {
  const [selectedTokenId, setSelectedTokenId] = useState<number | null>(null);

  const activeToken =
    selectedTokenId !== null
      ? result.tokens.find((t) => t.id === selectedTokenId) ?? null
      : result.tokens.find((t) => t.role === 'positive' || t.role === 'negative') ?? null;

  return (
    <div className="space-y-6">
      {/* Main Two-Zone Interactive Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left / Top Zone: Input + Interactive Token Inspector */}
        <div className="lg:col-span-7 space-y-5">
          {/* Input Card */}
          <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <label htmlFor="sentiment-input" className="text-base font-semibold text-slate-900">
                Tahlil uchun matn
              </label>
              <div className="text-xs text-slate-500 font-mono tabular-nums">
                {text.length} belgi · {result.stats.totalTokens} token
              </div>
            </div>

            {/* Quick Sample Buttons (Horizontal scroll on mobile, wrap on desktop) */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-3 -mx-1 px-1">
              {SAMPLE_TEXTS.map((sample) => {
                const active = text.trim() === sample.text.trim();
                return (
                  <button
                    key={sample.id}
                    type="button"
                    onClick={() => {
                      onTextChange(sample.text);
                      setSelectedTokenId(null);
                    }}
                    className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 border transition-colors ${
                      active
                        ? 'bg-blue-600 text-white border-blue-600'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {sample.title}
                  </button>
                );
              })}
            </div>

            <textarea
              id="sentiment-input"
              rows={5}
              value={text}
              onChange={(e) => {
                onTextChange(e.target.value);
                setSelectedTokenId(null);
              }}
              placeholder="O'zbek, ingliz yoki rus tilidagi fikr, sharh yoki gapni kiriting..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-base text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-colors resize-y min-h-[132px]"
            />

            <div className="flex flex-wrap items-center justify-between gap-3 mt-4">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onSaveHistory}
                  disabled={!text.trim()}
                  className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 active:scale-[0.99] disabled:opacity-45 disabled:pointer-events-none transition-all whitespace-nowrap shrink-0"
                >
                  {justSaved ? (
                    <>
                      <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Saqlandi</span>
                    </>
                  ) : (
                    <>
                      <BookmarkPlus className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Tarixga saqlash</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onTextChange('');
                    setSelectedTokenId(null);
                  }}
                  disabled={!text}
                  className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-700 text-sm font-medium hover:bg-slate-50 disabled:opacity-40 disabled:pointer-events-none transition-colors whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Tozalash</span>
                </button>
              </div>

              <span className="text-xs text-slate-500">
                Natija yozish davomida avtomatik yangilanadi
              </span>
            </div>
          </div>

          {/* Token-by-Token Interactive NLP Breakdown */}
          <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div>
                <h3 className="text-base font-semibold text-slate-900">
                  So‘zlar kesimida tahlil (Tokenizatsiya)
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Qoidani ko‘rish uchun istalgan so‘z ustiga bosing
                </p>
              </div>
              <div className="flex items-center gap-3 text-xs text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm bg-emerald-500 inline-block" aria-hidden="true" />
                  Ijobiy
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm bg-rose-500 inline-block" aria-hidden="true" />
                  Salbiy
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm bg-amber-500 inline-block" aria-hidden="true" />
                  Inkor
                </span>
              </div>
            </div>

            {result.tokens.length === 0 ? (
              <div className="py-8 text-center text-sm text-slate-500 border border-dashed border-slate-200 rounded-xl">
                So‘zlar tahlilini ko‘rish uchun yuqoriga matn kiriting yoki namuna tanlang.
              </div>
            ) : (
              <>
                <div className="flex flex-wrap gap-2">
                  {result.tokens.map((token) => {
                    const isSelected = activeToken?.id === token.id;
                    return (
                      <button
                        key={token.id}
                        type="button"
                        onClick={() => setSelectedTokenId(token.id)}
                        className={`min-h-[38px] px-2.5 py-1 rounded-lg border text-sm font-medium inline-flex items-center gap-1.5 transition-all cursor-pointer ${getTokenStyle(
                          token,
                          isSelected
                        )}`}
                      >
                        <span>{token.raw}</span>
                        {token.finalWeight !== 0 && (
                          <span className="font-mono text-xs tabular-nums opacity-80">
                            {token.finalWeight > 0 ? `+${token.finalWeight}` : token.finalWeight}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Selected Token Explanation Box */}
                {activeToken && (
                  <div className="mt-4 p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="space-y-0.5">
                      <div className="text-xs font-medium text-slate-500">
                        Tanlangan token · {getRoleLabel(activeToken.role)}
                      </div>
                      <div className="text-sm text-slate-900 font-medium">
                        “{activeToken.raw}” — {activeToken.explanation}
                      </div>
                    </div>
                    <div className="font-mono text-sm font-semibold tabular-nums text-slate-900 shrink-0">
                      Ball: {activeToken.finalWeight > 0 ? `+${activeToken.finalWeight}` : activeToken.finalWeight}
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </div>

        {/* Right / Bottom Zone: Polarity Gauge + Pipeline Metrics */}
        <div className="lg:col-span-5 space-y-5">
          <SentimentGauge result={result} />

          {/* 4-Step NLP Pipeline Explainer Card */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-4 h-4 text-blue-600 shrink-0" aria-hidden="true" />
              <h3 className="text-base font-semibold text-slate-900">NLP ishlov berish bosqichlari</h3>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                <div className="text-xs text-slate-500">01. Tokenizatsiya</div>
                <div className="text-lg font-bold text-slate-900 font-mono tabular-nums mt-0.5">
                  {result.stats.totalTokens} ta
                </div>
                <div className="text-xs text-slate-600 mt-0.5">Ajratilgan birliklar</div>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                <div className="text-xs text-slate-500">02. Filtrlash</div>
                <div className="text-lg font-bold text-slate-900 font-mono tabular-nums mt-0.5">
                  {result.stats.meaningfulWords} ta
                </div>
                <div className="text-xs text-slate-600 mt-0.5">Ma’noli so‘zlar</div>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                <div className="text-xs text-slate-500">03. Leksikon va qoida</div>
                <div className="text-lg font-bold text-slate-900 font-mono tabular-nums mt-0.5">
                  {result.stats.sentimentMatches} ta
                </div>
                <div className="text-xs text-slate-600 mt-0.5">
                  {result.stats.negationsApplied} inkor · {result.stats.intensifiersApplied} kuchaytirgich
                </div>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                <div className="text-xs text-slate-500">04. Tezlik</div>
                <div className="text-lg font-bold text-slate-900 font-mono tabular-nums mt-0.5">
                  {result.stats.processingMs} ms
                </div>
                <div className="text-xs text-slate-600 mt-0.5">VADER normallashtirish</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
