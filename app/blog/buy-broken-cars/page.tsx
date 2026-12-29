import type { Metadata } from "next";
import Link from "next/link";
import { appendWhatsAppSourceMarker } from "../../lib/whatsapp";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Clock,
  MessageCircle,
  Phone,
} from "lucide-react";

const PHONE_DISPLAY = "0562117196";
const PHONE_TEL = "+966562117196";
const WHATSAPP_LINK = appendWhatsAppSourceMarker(
  "https://wa.me/966562117196?text=" +
    encodeURIComponent("السلام عليكم، أرغب في بيع سيارتي المتعطلة"),
  "/blog/buy-broken-cars",
);

export const metadata: Metadata = {
  title: {
    absolute:
      "شراء سيارات متعطلة بأعلى سعر كاش — سحب مجاني من موقعك | 0562117196 | بيعها كاش",
  },
  description:
    "نشتري السيارات المتعطلة بعطل مكينة أو قير أو كهرباء بأعلى سعر كاش في جدة ومكة والطائف، مع تقييم عبر واتساب وسحب مجاني وإسقاط اللوحات عند البيع. اتصل 0562117196.",
  alternates: {
    canonical: "https://ba3hacash.com/blog/buy-broken-cars",
  },
  openGraph: {
    title:
      "شراء سيارات متعطلة بأعلى سعر كاش — سحب مجاني من موقعك | 0562117196 | بيعها كاش",
    description:
      "نشتري السيارات المتعطلة بعطل مكينة أو قير أو كهرباء بأعلى سعر كاش في جدة ومكة والطائف، مع تقييم عبر واتساب وسحب مجاني وإسقاط اللوحات عند البيع. اتصل 0562117196.",
    url: "https://ba3hacash.com/blog/buy-broken-cars",
    siteName: "بيعها كاش لشراء السيارات المصدومة والتشليح",
    locale: "ar_SA",
    type: "article",
  },
};

const FAQS = [
  {
    question: "هل تشترون السيارة التي لا تعمل ولا تتحرك؟",
    answer:
      "نعم، نشتري السيارات المتعطلة والمقعدة عن الحركة، ونرتب سحبها بسطحة مجانية من موقعك في جدة ومكة والطائف.",
  },
  {
    question: "هل يشترط إصلاح السيارة قبل البيع؟",
    answer:
      "لا، نشتري السيارة بحالتها المتعطلة ونقيّمها وفق العطل وقيمة القطع السليمة، دون إلزامك بإصلاحها مسبقًا.",
  },
  {
    question: "كيف يتم تحديد سعر السيارة المتعطلة؟",
    answer:
      "يعتمد التقييم على الماركة والموديل وسنة الصنع ونوع العطل وحالة المحرك والقير والهيكل والقطع القابلة للاستخدام.",
  },
  {
    question: "هل تقدمون خدمة إسقاط لوحات منفصلة؟",
    answer:
      "لا، لا نقدم خدمة إسقاط منفصلة؛ عند شراء السيارة منك نكمل إسقاط لوحاتها عبر أبشر بحسب متطلبات البيع والإجراء النظامي.",
  },
];

export default function BuyBrokenCarsArticle() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": "https://ba3hacash.com/blog/buy-broken-cars#article",
        headline: "شراء سيارات متعطلة بأعلى سعر كاش",
        description: metadata.description,
        datePublished: "2026-12-29T10:00:00+03:00",
        dateModified: "2026-12-29T10:00:00+03:00",
        author: {
          "@type": "Organization",
          name: "بيعها كاش لشراء السيارات المصدومة والتشليح",
          url: "https://ba3hacash.com",
        },
        publisher: {
          "@id": "https://ba3hacash.com/#autodealer",
        },
        mainEntityOfPage: "https://ba3hacash.com/blog/buy-broken-cars",
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQS.map(({ question, answer }) => ({
          "@type": "Question",
          name: question,
          acceptedAnswer: {
            "@type": "Answer",
            text: answer,
          },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "الرئيسية",
            item: "https://ba3hacash.com",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "المدونة",
            item: "https://ba3hacash.com/blog",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "شراء سيارات متعطلة",
            item: "https://ba3hacash.com/blog/buy-broken-cars",
          },
        ],
      },
    ],
  };

  return (
    <main dir="rtl" className="min-h-screen bg-[#F8FAFC] text-slate-900 pt-28 pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-6">
        <nav aria-label="مسار التنقل" className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-500">
          <Link href="/" className="hover:text-[#0284C7] transition-colors flex items-center gap-1 font-medium">
            <ArrowRight className="w-3.5 h-3.5" />
            <span>الرئيسية (بيعها كاش)</span>
          </Link>
          <span>/</span>
          <Link href="/blog" className="hover:text-[#0284C7] transition-colors">المدونة</Link>
          <span>/</span>
          <span className="text-[#0284C7] font-bold">شراء سيارات متعطلة</span>
        </nav>
      </div>

      <article className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
        <div className="rounded-3xl bg-white border border-slate-200/80 p-6 sm:p-10 lg:p-14 shadow-[0_12px_40px_rgba(15,23,42,0.06)]">
          <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm font-bold text-[#0284C7] mb-5">
            <span className="inline-flex items-center gap-2 rounded-full bg-sky-50 border border-sky-200 px-4 py-1.5">
              <BookOpen className="w-4 h-4" />
              <span>دليل شراء السيارات المتعطلة</span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-slate-500 font-medium">
              <Calendar className="w-4 h-4" />
              <span>ديسمبر 2026</span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-slate-500 font-medium">
              <Clock className="w-4 h-4" />
              <span>وقت القراءة: 5 دقائق</span>
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-[1.25] text-slate-900 max-w-4xl">
            شراء سيارات متعطلة بأعلى سعر كاش
          </h1>

          <div className="mt-5 space-y-4 text-base sm:text-lg leading-relaxed text-slate-600 max-w-4xl">
            <p>
              إذا سيارتك ما تشغل، القير ما يدخل، المكينة تخبط، أو ظهرت مشكلة
              كهربائية صعبة، قد لا يكون إصلاحها الخيار الأنسب بحسب تكلفة الصيانة
              وقيمة السيارة الحالية. نشتري السيارات المتعطلة من أصحابها في جدة
              ومكة والطائف، ونقدّم عرضًا كاشًا بعد معرفة حالة المركبة ونوع العطل،
              مع سحب مجاني من موقعها. لا تحتاج نقل السيارة أو إصلاحها قبل
              التواصل معنا.
            </p>
            <p>
              يمكنك إرسال الصور والفيديوهات عبر واتساب على 0562117196، وذكر
              الموديل وسنة الصنع ومكان السيارة إن كانت لا تتحرك أو تحتاج سطحة.
              نراجع المعلومات ونناقش معك التقييم قبل تحديد موعد المعاينة إذا كانت
              ضرورية، ثم ننسق الاستلام والدفع بعد الاتفاق.
            </p>
          </div>

          <div className="mt-10 space-y-10">
            <section className="border-t border-slate-100 pt-8">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4">
                متى يكون البيع أفضل من الإصلاح؟
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-700">
                يكون البيع خيارًا مناسبًا عندما تتجاوز تكلفة إصلاح المكينة أو القير
                أو الأعطال الكهربائية قيمة الفائدة المتوقعة من السيارة، أو عندما
                تحتاج قطعًا كثيرة وبمجموعة مشاكل تجعل الإصلاح بطيئًا وغير مضمون.
                كذلك إذا كانت السيارة متوقفة لفترة طويلة وغير قابلة للاستخدام،
                فقد تفضل تحويلها إلى كاش بدل دفع رسوم الصيانة والسحب والتجديد.
              </p>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-700">
                لا يعني العطل أن السيارة بلا قيمة؛ فقد تبقى قطع الهيكل والداخلية
                والمحرك والقير وبعض المكونات قابلة للاستفادة. نقارن قيمة هذه
                العوامل بحالتها الفعلية ونوضح لك العرض المقترح، ولا نعد بثمن ثابت
                قبل رؤية المعلومات أو المعاينة عند الحاجة.
              </p>
            </section>

            <section className="border-t border-slate-100 pt-8">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4">
                ماذا نشتري؟
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-700">
                نشتري السيارات المتعطلة بعطل المكينة، عطل القير، الأعطال الكهربائية،
                الأعطال التي تمنع التشغيل، ومختلف الأعطال التي تجعل قيادتها غير ممكنة.
                يشمل ذلك السيارة التي لا تحرك، السيارة التي تحتاج إلى تشخيص غالي،
                والسيارة المتعطلة في المنزل أو في الورشة أو على الطريق.
              </p>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-700">
                تستقبل الخدمة الماركات والموديلات المختلفة، سواء كانت عطلاناً حديثة
                أو قديمة أو منتهية الاستمارة. نراجع تفاصيل المحرك والقير والقطع
                السليمة وحالة الهيكل وموقع السيارة، ونرتب سحبها بسطحة مجانية بعد
                الاتفاق.
              </p>
            </section>

            <section className="border-t border-slate-100 pt-8">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4">
                خطوات البيع
              </h2>
              <ol className="list-decimal space-y-4 pr-6 text-sm sm:text-base leading-relaxed text-slate-700">
                <li><strong>أرسل الصور واتساب:</strong> أرسل صورًا للسيارة والعطل وموقعها، مع الماركة والموديل وسنة الصنع عبر واتساب 0562117196.</li>
                <li><strong>استلم التقييم:</strong> نراجع حالة المحرك والقير والكهرباء والقطع السليمة ونوضح لك عرضًا مقترحًا والعوامل المؤثرة في السعر.</li>
                <li><strong>المعاينة والاتفاق:</strong> إذا كان التشخيص يحتاج معاينة، نحدد موعدًا ومكانًا مناسبًا ونؤكد السعر النهائي بوضوح.</li>
                <li><strong>الدفع والسحب:</strong> بعد الاتفاق تصل السطحة المجانية، ونكمل متطلبات البيع وتسلم المبلغ كاش وفق الاتفاق.</li>
                <li><strong>الإجراءات النظامية:</strong> عند شراء السيارة نتابع المتطلبات المناسبة لحالتها، ومنها إسقاط اللوحات عبر أبشر عند الحاجة.</li>
              </ol>
            </section>

            <section className="border-t border-slate-100 pt-8">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4">
                شراء مع إسقاط اللوحات عبر أبشر
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-700">
                الإسقاط من ضمن خدمة شراء السيارة، وليس خدمة نقدمها بشكل منفصل.
                بعد الاتفاق وشراء المركبة منك، نتابع الإجراءات النظامية المتعلقة
                باللوحات والملكية عبر أبشر بحسب المتطلبات المطبقة على حالة السيارة.
                لا تسلم السيارة قبل وضوح البيع والدفع والإجراءات، وسنوضح لك ما يلزم
                لإخراجها من سجلك. اقرأ{" "}
                <Link href="/isqat-lohat" className="text-[#0284C7] underline font-semibold">
                  شراء سيارات مع إسقاط اللوحات عبر أبشر
                </Link>
                .
              </p>
            </section>

            <section className="border-t border-slate-100 pt-8">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-6">أسئلة شائعة</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {FAQS.map((item) => (
                  <div key={item.question} className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 sm:p-6">
                    <h3 className="text-lg font-bold text-slate-900">{item.question}</h3>
                    <p className="mt-2 text-sm sm:text-base leading-relaxed text-slate-700">{item.answer}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <section className="mt-10 rounded-3xl bg-slate-900 p-6 sm:p-10 text-white flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <h2 className="text-xl text-[#E8F2FE] sm:text-2xl font-extrabold">جاهز تبيع سيارتك المتعطلة؟</h2>
              <p className="mt-2 text-sm sm:text-base text-slate-300 leading-relaxed">
                أرسل صور سيارتك وعطلها على واتساب {PHONE_DISPLAY} للحصول على
                تقييم وسحب مجاني ودفع كاش عند الاتفاق.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row w-full lg:w-auto gap-3 shrink-0">
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-[#16a34a] px-7 py-3.5 text-sm sm:text-base font-bold text-white hover:bg-[#15803d] transition-colors">
                <MessageCircle className="w-4 h-4" />
                <span>واتساب: {PHONE_DISPLAY}</span>
              </a>
              <a href={`tel:${PHONE_TEL}`} className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-[#0284C7] px-7 py-3.5 text-sm sm:text-base font-bold text-white hover:bg-sky-600 transition-colors">
                <Phone className="w-4 h-4" />
                <span dir="ltr">{PHONE_DISPLAY}</span>
              </a>
            </div>
          </section>
        </div>
      </article>
    </main>
  );
}
