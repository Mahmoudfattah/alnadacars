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
    encodeURIComponent("السلام عليكم، أرغب في بيع سيارتي سكراب"),
  "/blog/buy-scrap-cars",
);

export const metadata: Metadata = {
  title: {
    absolute:
      "شراء سيارات سكراب بأعلى سعر كاش — تقييم فوري وسحب مجاني | 0562117196 | بيعها كاش",
  },
  description:
    "نشتري السيارات السكراب والقديمة والتالفة بأعلى سعر كاش في جدة ومكة والطائف، مع تقييم عبر واتساب وسحب مجاني وإسقاط اللوحات عند البيع. اتصل 0562117196.",
  alternates: {
    canonical: "https://ba3hacash.com/blog/buy-scrap-cars",
  },
  openGraph: {
    title:
      "شراء سيارات سكراب بأعلى سعر كاش — تقييم فوري وسحب مجاني | 0562117196 | بيعها كاش",
    description:
      "نشتري السيارات السكراب والقديمة والتالفة بأعلى سعر كاش في جدة ومكة والطائف، مع تقييم عبر واتساب وسحب مجاني وإسقاط اللوحات عند البيع. اتصل 0562117196.",
    url: "https://ba3hacash.com/blog/buy-scrap-cars",
    siteName: "بيعها كاش لشراء السيارات المصدومة والتشليح",
    locale: "ar_SA",
    type: "article",
  },
};

const FAQS = [
  {
    question: "هل تشترون السيارات السكراب القديمة؟",
    answer:
      "نعم، نشتري السيارات السكراب والقديمة والتالفة والمتوقفة في جدة ومكة والطائف، ونقيّمها بحسب حالتها والقطع الموجودة.",
  },
  {
    question: "هل سعر السكراب يعتمد على الوزن فقط؟",
    answer:
      "لا، لا يعتمد على الوزن وحده؛ تؤخذ الماركة والموديل والقطع السليمة وحالة المحرك والقير والهيكل ومكانها بعين الاعتبار.",
  },
  {
    question: "هل سحب السيارة السكراب مجاني؟",
    answer:
      "نعم، نرتب سحبًا مجانيًا بالسطحة من موقعك بعد الاتفاق على السعر والموعد.",
  },
  {
    question: "هل تقدمون خدمة إسقاط لوحات منفصلة؟",
    answer:
      "لا، لا نقدم خدمة إسقاط منفصلة؛ يتم إسقاط اللوحات عبر أبشر عند شراء السيارة منك وبعد إتمام متطلبات البيع.",
  },
];

export default function BuyScrapCarsArticle() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": "https://ba3hacash.com/blog/buy-scrap-cars#article",
        headline: "شراء سيارات سكراب بأعلى سعر كاش",
        description: metadata.description,
        datePublished: "2026-12-30T10:00:00+03:00",
        dateModified: "2026-12-30T10:00:00+03:00",
        author: {
          "@type": "Organization",
          name: "بيعها كاش لشراء السيارات المصدومة والتشليح",
          url: "https://ba3hacash.com",
        },
        publisher: {
          "@id": "https://ba3hacash.com/#autodealer",
        },
        mainEntityOfPage: "https://ba3hacash.com/blog/buy-scrap-cars",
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
            name: "شراء سيارات سكراب",
            item: "https://ba3hacash.com/blog/buy-scrap-cars",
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
          <span className="text-[#0284C7] font-bold">شراء سيارات سكراب</span>
        </nav>
      </div>

      <article className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
        <div className="rounded-3xl bg-white border border-slate-200/80 p-6 sm:p-10 lg:p-14 shadow-[0_12px_40px_rgba(15,23,42,0.06)]">
          <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm font-bold text-[#0284C7] mb-5">
            <span className="inline-flex items-center gap-2 rounded-full bg-sky-50 border border-sky-200 px-4 py-1.5">
              <BookOpen className="w-4 h-4" />
              <span>دليل شراء السيارات السكراب</span>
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
            شراء سيارات سكراب بأعلى سعر كاش
          </h1>

          <div className="mt-5 space-y-4 text-base sm:text-lg leading-relaxed text-slate-600 max-w-4xl">
            <p>
              نشتري السيارات السكراب والقديمة والتالفة مباشرة من أصحابها في جدة
              ومكة والطائف، ونقدم عرضًا كاشًا بحسب الحالة الفعلية للسيارة وقطعها
              وموقعها. قد تكون المركبة متوقفة منذ سنوات، محروقة، تالفة بالكامل،
              أو غير صالحة للاستخدام، ومع ذلك يمكن تقييمها إذا كانت لها قطع قابلة
              للاستفادة أو إذا كان وزنها ومحتواها المعدني يستحق الاسترجاع.
            </p>
            <p>
              نبدأ بتقييم الصور والمعلومات عبر واتساب، ثم نوضح السعر المقترح ونرتب
              المعاينة إذا كانت لازمة. بعد الاتفاق، تصل السطحة المجانية إلى موقعك،
              ونكمل متطلبات الاستلام والدفع كاش. كل ذلك دون إلزامك بتحريك السيارة
              أو فصل قطعها أو نقلها بنفسك.
            </p>
          </div>

          <div className="mt-10 space-y-10">
            <section className="border-t border-slate-100 pt-8">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4">
                كيف يُحسب سعر السكراب؟
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-700">
                لا يعتمد سعر سيارة السكراب على الوزن وحده. قد يكون للسيارة وزن
                حديدي مماثل لسيارة أخرى، لكن يختلف تقييمها بسبب وجود المحرك والقير،
                أو اكتمال الهيكل، أو وجود أبواب ومقصورة وقطع خارجية قابلة للاستخدام.
                نراجع هذه العناصر قبل تحديد العرض.
              </p>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-700">
                تدخل الماركة والموديل وسنة الصنع في التقييم لأن الطلب على قطع
                الغيار يختلف بين السيارات، وبعض الموديلات تحتوي على قطع يمكن
                الاستفادة منها بأكبر من غيرها. كذلك نلاحظ حالة المحرك والقير،
                ومدى تلف الهيكل، وما إذا كانت الأجزاء ناقصة أو متغيرة، وصعوبة
                الوصول إلى السيارة وترتيب السحب.
              </p>
            </section>

            <section className="border-t border-slate-100 pt-8">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4">
                ماذا نشتري؟
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-700">
                نشتري السيارات السكراب والقديمة والمتهالكة، والسيارات المصدومة أو
                المحروقة التي لا تستحق الإصلاح، والسيارات المتوقفة منذ سنوات،
                والسيارات التالفة بفقد قطع أو عطل مستمر بالمحرك أو القير.
              </p>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-700">
                لا يشترط أن تكون السيارة قابلة للتحرك أو أن تكون الأجزاء كاملة.
                أرسل لنا صورًا من الخارج والداخل ومن مكان الوقوف، مع الماركة
                والموديل وسنة الصنع وحالة الاستمارة إن أمكن. نحدد إن كانت المعاينة
                مطلوبة، ونشرح لك مدى تأثير حالة الأجزاء والموقع على السعر النهائي.
              </p>
            </section>

            <section className="border-t border-slate-100 pt-8">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4">
                خطوات البيع
              </h2>
              <ol className="list-decimal space-y-4 pr-6 text-sm sm:text-base leading-relaxed text-slate-700">
                <li>
                  <strong>أرسل الصور واتساب:</strong> أرسل تفاصيل السيارة وموقعها
                  إلى 0562117196، وحدد هل هي سكراب أو قديمة أو تالفة أو محروقة.
                </li>
                <li>
                  <strong>استلم التقييم:</strong> نراجع الماركة والموديل والحالة
                  والقطع السليمة ونوضح لك عرضًا مقترحًا والعوامل المؤثرة فيه.
                </li>
                <li>
                  <strong>اتفق على المعاينة والموعد:</strong> عند الحاجة نقوم
                  بمعاينة المركبة ونؤكد السعر والموعد ومكان الاستلام.
                </li>
                <li>
                  <strong>استلام السيارة والدفع كاش:</strong> تصل السطحة المجانية
                  إلى موقعك، ونكمل متطلبات البيع وتسلم المبلغ المتفق عليه كاش.
                </li>
                <li>
                  <strong>إنهاء الإسقاط عند الحاجة:</strong> عند شراء السيارة
                  نكمل الإجراءات المرتبطة بالبيع وإسقاط اللوحات عبر أبشر بحسب
                  حالة المركبة والمتطلبات النظامية.
                </li>
              </ol>
            </section>

            <section className="border-t border-slate-100 pt-8">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4">
                شراء مع إسقاط اللوحات عبر أبشر
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-700">
                الإسقاط من ضمن خدمة شراء السيارة، وليس خدمة إسقاط تقدم بشكل منفصل.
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
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-6">
                أسئلة شائعة
              </h2>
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
              <h2 className="text-xl text-[#E8F2FE] sm:text-2xl font-extrabold">
                جاهز تبيع سيارتك السكراب؟
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-300 leading-relaxed">
                أرسل صور سيارتك وبياناتها على واتساب {PHONE_DISPLAY} للحصول على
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
