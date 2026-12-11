import { ArrowUpRight, Minus, ThumbsDown, ThumbsUp, Trash2 } from 'lucide-react';
import { useState } from 'react';
import type { HistoryEntry, SentimentLabel } from '../utils/sentimentEngine';

interface HistoryViewProps {
  items: HistoryEntry[];
  onSelectEntry: (text: string) => void;
  onDeleteEntry: (id: string) => void;
  onClearAll: () => void;
}

export function HistoryView({
  items,
  onSelectEntry,
  onDeleteEntry,
  onClearAll,
}: HistoryViewProps) {
  const [filter, setFilter] = useState<'Hammasi' | SentimentLabel>('Hammasi');

  const filtered =
    filter === 'Hammasi' ? items : items.filter((item) => item.label === filter);

  return (
    <div className="space-y-5">
      <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-slate-900">Saqlangan tahlillar tarixi</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Qurilmangiz xotirasida saqlangan {items.length} ta yozuv
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl">
            {(['Hammasi', 'Ijobiy', 'Neytral', 'Salbiy'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`min-h-[36px] px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  filter === tab
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {items.length > 0 && (
            <button
              type="button"
              onClick={onClearAll}
              className="min-h-[40px] inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-rose-200 text-rose-700 bg-rose-50/50 text-xs font-medium hover:bg-rose-50 transition-colors whitespace-nowrap shrink-0"
            >
              <Trash2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Barchasini o‘chirish</span>
            </button>
          )}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center">
          <p className="text-sm font-medium text-slate-700">Saqlangan tahlillar hali yo‘q</p>
          <p className="text-xs text-slate-500 mt-1">
            “Tahlil” bo‘limida matnni tekshirib, “Tarixga saqlash” tugmasini bosing.
          </p>
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-2xl divide-y divide-slate-100 overflow-hidden">
          {filtered.map((entry) => {
            const Icon =
              entry.label === 'Ijobiy'
                ? ThumbsUp
                : entry.label === 'Salbiy'
                  ? ThumbsDown
                  : Minus;
            const badgeStyle =
              entry.label === 'Ijobiy'
                ? 'text-emerald-700 bg-emerald-50 border-emerald-200'
                : entry.label === 'Salbiy'
                  ? 'text-rose-700 bg-rose-50 border-rose-200'
                  : 'text-slate-700 bg-slate-100 border-slate-200';

            const dateStr = new Date(entry.timestamp).toLocaleString('uz-UZ', {
              month: 'short',
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
            });

            return (
              <div
                key={entry.id}
                className="p-4 sm:px-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50/70 transition-colors"
              >
                <button
                  type="button"
                  onClick={() => onSelectEntry(entry.text)}
                  className="text-left min-w-0 flex-1 group"
                >
                  <p className="text-sm text-slate-900 font-medium line-clamp-2 group-hover:text-blue-700 transition-colors">
                    {entry.text}
                  </p>
                  <div className="text-xs text-slate-500 mt-1">
                    {entry.language} · {dateStr}
                  </div>
                </button>

                <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
                  <span className="font-mono text-sm font-semibold tabular-nums text-slate-900">
                    {entry.compound > 0 ? `+${entry.compound.toFixed(2)}` : entry.compound.toFixed(2)}
                  </span>

                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs font-semibold whitespace-nowrap shrink-0 ${badgeStyle}`}
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{entry.label}</span>
                  </span>

                  <button
                    type="button"
                    onClick={() => onSelectEntry(entry.text)}
                    title="Tahlilchida ochish"
                    className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl text-slate-500 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                  >
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onDeleteEntry(entry.id)}
                    title="O‘chirish"
                    className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
