import { BookOpen, Check, Copy } from 'lucide-react';
import { useState } from 'react';

const SUMMARY_FOR_REPORT = `MUSTAQIL ISH MAVZUSI: Tabiiy tilni qayta ishlash (NLP) va sentiment tahlili

1. Sentiment tahlili tushunchasi:
Sentiment tahlili (Opinion Mining) — matnli ma'lumotlardagi muallifning hissiy munosabatini (ijobiy, salbiy yoki neytral) avtomatik aniqlashga qaratilgan tabiiy tilni qayta ishlash (TTQI / NLP) yo'nalishidir.

2. Qo'llanilgan metodologiya (Leksikon va qoidalarga asoslangan yondashuv):
- Tokenizatsiya: Matnni alohida so'z va belgilarga ajratish.
- Morfologik normallashtirish: O'zbek tilidagi qo'shimchalarni (-li, -siz, -roq, -madi, -maydi) tahlil qilish.
- Kontekst qoidalari: Kuchaytirgichlar (juda, nihoyatda -> x1.5), yumshatgichlar (biroz, sal -> x0.6) hamda inkor so'zlar (emas, yo'q, hech -> x-0.85) ta'sirini hisoblash.
- VADER normallashtirish formulasi:
  Compound = sum(w_i) / sqrt(sum(w_i)^2 + 15)
  Natija [-1.00; +1.00] oralig'iga keltiriladi:
  >= +0.05 -> Ijobiy | <= -0.05 -> Salbiy | (-0.05; +0.05) -> Neytral.`;

export function TheoryView() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(SUMMARY_FOR_REPORT);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored silently
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Banner Card */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 text-xs font-medium text-blue-700">
            <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Mustaqil ish uchun qisqacha nazariy qo‘llanma</span>
          </div>
          <h2 className="text-xl font-bold text-slate-900">
            Tabiiy tilni qayta ishlash: Sentiment tahlili
          </h2>
          <p className="text-sm text-slate-600 max-w-2xl">
            Himoya va taqdimot jarayonida dasturning ishlash algoritmi va matematik formulasini
            tushuntirish uchun asosiy ma’lumotlar.
          </p>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-colors whitespace-nowrap shrink-0"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Nusxalandi</span>
            </>
          ) : (
            <>
              <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Matnni nusxalash</span>
            </>
          )}
        </button>
      </div>

      {/* 4 Structured Theory Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <article className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-3">
          <div className="text-xs font-medium text-slate-500">01. Asosiy tushuncha</div>
          <h3 className="text-lg font-semibold text-slate-900">Sentiment tahlili nima?</h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            Sentiment tahlili (inglizcha <em>Sentiment Analysis</em> yoki <em>Opinion Mining</em>) —
            foydalanuvchi yozgan matn, sharh yoki izoh ortidagi hissiy bahoni aniqlaydigan NLP
            texnologiyasidir. Dastur matnni uch asosiy sinfga ajratadi:
          </p>
          <ul className="space-y-2 text-sm text-slate-700 pt-1">
            <li>
              <strong className="text-emerald-700">Ijobiy (+0.05 dan yuqori):</strong> mamnunlik,
              maqtov, minnatdorchilik bildirilgan matnlar.
            </li>
            <li>
              <strong className="text-slate-800">Neytral (-0.05 dan +0.05 gacha):</strong> xolis
              xabar, fakt yoki muvozanatli fikrlar.
            </li>
            <li>
              <strong className="text-rose-700">Salbiy (-0.05 dan past):</strong> shikoyat, tanqid,
              norozilik yoki xato haqidagi fikrlar.
            </li>
          </ul>
        </article>

        <article className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-3">
          <div className="text-xs font-medium text-slate-500">02. Matematik model</div>
          <h3 className="text-lg font-semibold text-slate-900">VADER normallashtirish formulasi</h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            Har bir topilgan so‘z vazni yig‘ilib, yakuniy natija uzun gaplarda ham{' '}
            <span className="font-mono text-slate-800">[-1.00; +1.00]</span> oralig‘idan chiqib
            ketmasligi uchun VADER formulasi qo‘llaniladi:
          </p>
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 font-mono text-sm text-slate-900 text-center overflow-x-auto">
            Compound = ∑wᵢ / √((∑wᵢ)² + α) , &nbsp; α = 15
          </div>
          <p className="text-xs text-slate-500 leading-relaxed">
            Bu yerda <span className="font-mono">wᵢ</span> — har bir tokenning kontekst
            (inkor va kuchaytirgich) hisobga olingan yakuniy vazni,{' '}
            <span className="font-mono">α = 15</span> — normallashtirish koeffitsiyenti.
          </p>
        </article>

        <article className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-3">
          <div className="text-xs font-medium text-slate-500">03. O‘zbek tili xususiyatlari</div>
          <h3 className="text-lg font-semibold text-slate-900">Morfologiya va inkor qoidalari</h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            O‘zbek tili agglyutinativ til bo‘lgani uchun so‘z o‘zagi oxiriga ko‘plab qo‘shimchalar
            qo‘shiladi. Ushbu dastur quyidagi qoidalarni inobatga oladi:
          </p>
          <ul className="space-y-2 text-sm text-slate-700 pt-1">
            <li>
              <strong>Post-pozitsiyali inkor:</strong> “yaxshi <em>emas</em>”, “foydasi{' '}
              <em>yo‘q</em>” kabi birikmalarda inkor so‘zdan keyin keladi va ballni{' '}
              <span className="font-mono">×(-0.85)</span> ga o‘zgartiradi.
            </li>
            <li>
              <strong>Qo‘shimcha orqali inkor:</strong> “foyda<em>siz</em>”, “yoq<em>madi</em>”,
              “ishla<em>maydi</em>” so‘zlarining ma’nosi salbiyga buriladi.
            </li>
            <li>
              <strong>Kuchaytirgichlar:</strong> “<em>juda</em> yaxshi”, “<em>nihoyatda</em>{' '}
              ajoyib” iboralari so‘z kuchini <span className="font-mono">1.5×</span> oshiradi.
            </li>
          </ul>
        </article>

        <article className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-3">
          <div className="text-xs font-medium text-slate-500">04. Amaliy ahamiyati</div>
          <h3 className="text-lg font-semibold text-slate-900">Qayerlarda qo‘llaniladi?</h3>
          <ul className="space-y-2 text-sm text-slate-700">
            <li>
              <strong>Elektron tijorat:</strong> Xaridorlarning mahsulot haqidagi minglab
              sharhlarini avtomatik saralash.
            </li>
            <li>
              <strong>Ta’lim tizimi:</strong> Talabalarning dars va kurslar bo‘yicha fikrlarini
              tahlil qilish.
            </li>
            <li>
              <strong>Ijtimoiy tarmoqlar:</strong> Brend yoki yangiliklarga nisbatan jamoatchilik
              kayfiyatini kuzatish.
            </li>
            <li>
              <strong>Mijozlarni qo‘llab-quvvatlash:</strong> Shikoyat xatlarini tezkor ajratib
              birinchi navbatda ko‘rib chiqish.
            </li>
          </ul>
        </article>
      </div>
    </div>
  );
}
