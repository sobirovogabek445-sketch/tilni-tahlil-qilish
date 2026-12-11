import { Download, FileUp, Minus, RotateCcw, ThumbsDown, ThumbsUp } from 'lucide-react';
import { useMemo, useRef, useState } from 'react';
import { analyzeSentiment, SAMPLE_BATCH_TEXT, type SentimentLabel } from '../utils/sentimentEngine';

export function BatchView() {
  const [batchInput, setBatchInput] = useState(SAMPLE_BATCH_TEXT);
  const [filter, setFilter] = useState<'Hammasi' | SentimentLabel>('Hammasi');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const rows = useMemo(() => {
    return batchInput
      .split('\n')
      .map((line) => line.trim())
      .filter((line) => line.length > 0)
      .map((line, index) => ({
        index: index + 1,
        ...analyzeSentiment(line),
      }));
  }, [batchInput]);

  const summary = useMemo(() => {
    const total = rows.length;
    const positive = rows.filter((r) => r.label === 'Ijobiy').length;
    const neutral = rows.filter((r) => r.label === 'Neytral').length;
    const negative = rows.filter((r) => r.label === 'Salbiy').length;
    const avgCompound =
      total > 0 ? Number((rows.reduce((acc, r) => acc + r.compound, 0) / total).toFixed(2)) : 0;

    return { total, positive, neutral, negative, avgCompound };
  }, [rows]);

  const filteredRows = useMemo(() => {
    if (filter === 'Hammasi') return rows;
    return rows.filter((r) => r.label === filter);
  }, [rows, filter]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setBatchInput(reader.result);
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleDownloadCsv = () => {
    const header = 'Tartib,Matn,Til,Natija,Ball,Ijobiy %,Neytral %,Salbiy %\n';
    const body = rows
      .map((r) => {
        const escaped = `"${r.text.replace(/"/g, '""')}"`;
        return `${r.index},${escaped},${r.language},${r.label},${r.compound},${r.positiveShare},${r.neutralShare},${r.negativeShare}`;
      })
      .join('\n');

    const blob = new Blob(['\uFEFF' + header + body], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'sentiment_tahlil_natijalari.csv';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Input & File Upload Card */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              Ko‘plab matnlarni bir vaqtda tahlil qilish
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Har bir qator alohida fikr yoki sharh sifatida tahlil qilinadi
            </p>
          </div>

          <div className="flex items-center gap-2">
            <input
              ref={fileInputRef}
              type="file"
              accept=".txt,.csv"
              onChange={handleFileUpload}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="min-h-[44px] inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-slate-700 text-xs sm:text-sm font-medium hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
            >
              <FileUp className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Fayl yuklash (.txt)</span>
            </button>
            <button
              type="button"
              onClick={() => setBatchInput(SAMPLE_BATCH_TEXT)}
              className="min-h-[44px] inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 text-slate-700 text-xs sm:text-sm font-medium hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0"
            >
              Namuna yuklash
            </button>
          </div>
        </div>

        <textarea
          rows={5}
          value={batchInput}
          onChange={(e) => setBatchInput(e.target.value)}
          placeholder="Har bir qatorga bittadan gap yoki sharh yozing..."
          className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm sm:text-base text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-colors resize-y"
        />

        <div className="flex flex-wrap items-center justify-between gap-3 mt-4">
          <button
            type="button"
            onClick={() => setBatchInput('')}
            disabled={!batchInput}
            className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-200 bg-white text-slate-700 text-sm font-medium hover:bg-slate-50 disabled:opacity-40 transition-colors whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Tozalash</span>
          </button>

          <button
            type="button"
            onClick={handleDownloadCsv}
            disabled={rows.length === 0}
            className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 disabled:opacity-45 transition-colors whitespace-nowrap shrink-0"
          >
            <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>CSV yuklab olish</span>
          </button>
        </div>
      </div>

      {/* Summary KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="bg-white border border-slate-200 rounded-2xl p-4">
          <div className="text-xs text-slate-500">Jami qatorlar</div>
          <div className="text-2xl font-bold text-slate-900 font-mono tabular-nums mt-1">
            {summary.total}
          </div>
          <div className="text-xs text-slate-500 mt-1">
            O‘rtacha ball: <span className="font-mono tabular-nums text-slate-800">{summary.avgCompound}</span>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-4">
          <div className="text-xs text-emerald-700 font-medium">Ijobiy fikrlar</div>
          <div className="text-2xl font-bold text-emerald-700 font-mono tabular-nums mt-1">
            {summary.positive}
          </div>
          <div className="text-xs text-slate-500 font-mono tabular-nums mt-1">
            {summary.total > 0 ? Math.round((summary.positive / summary.total) * 100) : 0}% ulush
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-4">
          <div className="text-xs text-slate-600 font-medium">Neytral fikrlar</div>
          <div className="text-2xl font-bold text-slate-800 font-mono tabular-nums mt-1">
            {summary.neutral}
          </div>
          <div className="text-xs text-slate-500 font-mono tabular-nums mt-1">
            {summary.total > 0 ? Math.round((summary.neutral / summary.total) * 100) : 0}% ulush
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-4">
          <div className="text-xs text-rose-700 font-medium">Salbiy fikrlar</div>
          <div className="text-2xl font-bold text-rose-700 font-mono tabular-nums mt-1">
            {summary.negative}
          </div>
          <div className="text-xs text-slate-500 font-mono tabular-nums mt-1">
            {summary.total > 0 ? Math.round((summary.negative / summary.total) * 100) : 0}% ulush
          </div>
        </div>
      </div>

      {/* Results Table / Mobile List */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
        <div className="p-4 sm:p-5 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-base font-semibold text-slate-900">Qatorlar bo‘yicha natijalar</h3>

          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl overflow-x-auto">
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
        </div>

        {filteredRows.length === 0 ? (
          <div className="p-8 text-center text-sm text-slate-500">
            Ushbu mezon bo‘yicha natija topilmadi.
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {filteredRows.map((row) => {
              const Icon =
                row.label === 'Ijobiy'
                  ? ThumbsUp
                  : row.label === 'Salbiy'
                    ? ThumbsDown
                    : Minus;
              const badgeColor =
                row.label === 'Ijobiy'
                  ? 'text-emerald-700 bg-emerald-50 border-emerald-200'
                  : row.label === 'Salbiy'
                    ? 'text-rose-700 bg-rose-50 border-rose-200'
                    : 'text-slate-700 bg-slate-100 border-slate-200';

              return (
                <div
                  key={row.index}
                  className="p-4 sm:px-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50/70 transition-colors"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <span className="font-mono text-xs text-slate-400 tabular-nums pt-1 shrink-0">
                      {String(row.index).padStart(2, '0')}
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm text-slate-900 leading-relaxed break-words">{row.text}</p>
                      <p className="text-xs text-slate-500 mt-1">
                        {row.language} · {row.stats.sentimentMatches} ta hissiy so‘z
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0 pl-7 sm:pl-0">
                    <div className="text-right font-mono text-sm font-semibold tabular-nums text-slate-900">
                      {row.compound > 0 ? `+${row.compound.toFixed(2)}` : row.compound.toFixed(2)}
                    </div>
                    <div
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs font-semibold whitespace-nowrap shrink-0 ${badgeColor}`}
                    >
                      <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{row.label}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
