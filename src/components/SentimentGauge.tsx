import { Minus, ThumbsDown, ThumbsUp } from 'lucide-react';
import type { SentimentResult } from '../utils/sentimentEngine';

interface SentimentGaugeProps {
  result: SentimentResult;
}

export function SentimentGauge({ result }: SentimentGaugeProps) {
  // Map compound [-1, 1] to angle [-90deg, +90deg]
  const clamped = Math.max(-1, Math.min(1, result.compound));
  const percent = ((clamped + 1) / 2) * 100;
  // Semi-circle arc length = pi * r = 3.14159 * 80 ≈ 251.3
  const radius = 80;
  const arcLength = Math.PI * radius;
  const needleAngleDeg = clamped * 90;

  const isPositive = result.label === 'Ijobiy';
  const isNegative = result.label === 'Salbiy';

  const statusTone = isPositive
    ? {
        surface: 'bg-emerald-50 text-emerald-800 border-emerald-200',
        bar: 'bg-emerald-600',
        stroke: '#059669',
        Icon: ThumbsUp,
        desc: 'Matnda ijobiy hissiyot va ma’qullash ustunlik qiladi.',
      }
    : isNegative
      ? {
          surface: 'bg-rose-50 text-rose-800 border-rose-200',
          bar: 'bg-rose-600',
          stroke: '#E11D48',
          Icon: ThumbsDown,
          desc: 'Matnda salbiy baho, norozilik yoki tanqidiy ohang mavjud.',
        }
      : {
          surface: 'bg-slate-100 text-slate-800 border-slate-200',
          bar: 'bg-slate-500',
          stroke: '#475569',
          Icon: Minus,
          desc: 'Matn xolis yoki ijobiy va salbiy fikrlar muvozanatda.',
        };

  const StatusIcon = statusTone.Icon;

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6">
      <div className="flex items-center justify-between gap-4 mb-4">
        <div>
          <h2 className="text-base font-semibold text-slate-900">Tahlil natijasi</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            {result.language} · Ishonchlilik: <span className="font-mono tabular-nums">{result.confidence}%</span>
          </p>
        </div>

        <div
          className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border text-sm font-semibold whitespace-nowrap shrink-0 ${statusTone.surface}`}
        >
          <StatusIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{result.label}</span>
        </div>
      </div>

      {/* Semi-circular SVG Polarity Meter */}
      <div className="flex flex-col items-center py-2">
        <div className="relative w-full max-w-[230px]">
          <svg viewBox="0 0 200 116" className="w-full h-auto overflow-visible" role="img" aria-label={`Sentiment ko'rsatkichi: ${result.compound}`}>
            {/* Background track arc */}
            <path
              d="M 20 100 A 80 80 0 0 1 180 100"
              fill="none"
              stroke="#E2E8F0"
              strokeWidth="14"
              strokeLinecap="round"
            />

            {/* Colored polarity zones subtle hints */}
            <path
              d="M 20 100 A 80 80 0 0 1 70 26"
              fill="none"
              stroke="#FDA4AF"
              strokeWidth="14"
              strokeLinecap="round"
              opacity="0.45"
            />
            <path
              d="M 130 26 A 80 80 0 0 1 180 100"
              fill="none"
              stroke="#6EE7B7"
              strokeWidth="14"
              strokeLinecap="round"
              opacity="0.45"
            />

            {/* Active progress dot along arc */}
            <g transform={`translate(100, 100) rotate(${needleAngleDeg})`}>
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="-68"
                stroke="#0F172A"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <circle cx="0" cy="-80" r="6.5" fill={statusTone.stroke} stroke="#FFFFFF" strokeWidth="2.5" />
              <circle cx="0" cy="0" r="5" fill="#0F172A" />
            </g>

            {/* Scale labels */}
            <text x="16" y="114" textAnchor="middle" className="fill-slate-400 text-[10px] font-mono">
              -1.0
            </text>
            <text x="100" y="12" textAnchor="middle" className="fill-slate-400 text-[10px] font-mono">
              0.0
            </text>
            <text x="184" y="114" textAnchor="middle" className="fill-slate-400 text-[10px] font-mono">
              +1.0
            </text>
          </svg>
        </div>

        <div className="text-center mt-1">
          <div className="text-3xl font-bold tracking-tight text-slate-900 font-mono tabular-nums">
            {result.compound > 0 ? `+${result.compound.toFixed(2)}` : result.compound.toFixed(2)}
          </div>
          <div className="text-xs text-slate-500 mt-1">
            Normallashtirilgan ball (Compound · xom yig‘indi:{' '}
            <span className="font-mono tabular-nums text-slate-700">
              {result.rawSum > 0 ? `+${result.rawSum}` : result.rawSum}
            </span>
            )
          </div>
        </div>
      </div>

      <p className="text-sm text-slate-600 text-center mt-3 mb-5">{statusTone.desc}</p>

      {/* Polarity distribution breakdown */}
      <div className="pt-4 border-t border-slate-100 space-y-3">
        <div className="flex items-center justify-between text-xs font-medium text-slate-600">
          <span>Hissiyot taqsimoti</span>
          <span className="font-mono tabular-nums text-slate-400">{Math.round(percent)}% shkala</span>
        </div>

        <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden flex">
          {result.positiveShare > 0 && (
            <div
              className="bg-emerald-600 h-full transition-all duration-200"
              style={{ width: `${result.positiveShare}%` }}
              title={`Ijobiy: ${result.positiveShare}%`}
            />
          )}
          {result.neutralShare > 0 && (
            <div
              className="bg-slate-300 h-full transition-all duration-200"
              style={{ width: `${result.neutralShare}%` }}
              title={`Neytral: ${result.neutralShare}%`}
            />
          )}
          {result.negativeShare > 0 && (
            <div
              className="bg-rose-600 h-full transition-all duration-200"
              style={{ width: `${result.negativeShare}%` }}
              title={`Salbiy: ${result.negativeShare}%`}
            />
          )}
        </div>

        <div className="grid grid-cols-3 gap-2 pt-1 text-center">
          <div className="py-2 px-2 rounded-lg bg-emerald-50/70">
            <div className="text-xs text-emerald-700 font-medium">Ijobiy</div>
            <div className="text-base font-semibold text-emerald-900 font-mono tabular-nums mt-0.5">
              {result.positiveShare}%
            </div>
          </div>
          <div className="py-2 px-2 rounded-lg bg-slate-100/80">
            <div className="text-xs text-slate-600 font-medium">Neytral</div>
            <div className="text-base font-semibold text-slate-800 font-mono tabular-nums mt-0.5">
              {result.neutralShare}%
            </div>
          </div>
          <div className="py-2 px-2 rounded-lg bg-rose-50/70">
            <div className="text-xs text-rose-700 font-medium">Salbiy</div>
            <div className="text-base font-semibold text-rose-900 font-mono tabular-nums mt-0.5">
              {result.negativeShare}%
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
