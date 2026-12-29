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
  CheckCircle2,
} from "lucide-react";

const PHONE_DISPLAY = "0562117196";
const PHONE_TEL = "+966562117196";
const WHATSAPP_LINK = appendWhatsAppSourceMarker(
  "https://wa.me/966562117196?text=" +
    encodeURIComponent("السلام عليكم، أرغب في بيع سيارتي المصدومة"),
  "/blog/buy-damaged-cars",
);

export const metadata: Metadata = {
  title: {
    absolute:
      "شراء سيارات مصدومة بأعلى سعر كاش — تقييم فوري وسحب مجاني | 0562117196 | بيعها كاش",
  },
  description:
    "نشتري السيارات المصدومة والتالفة والمتعطلة في جدة ومكة والطائف بأعلى سعر كاش، مع تقييم فوري عبر واتساب وسحب مجاني وإسقاط اللوحات عند البيع. اتصل 0562117196.",
  alternates: {
    canonical: "https://ba3hacash.com/blog/buy-damaged-cars",
  },
  openGraph: {
    title:
      "شراء سيارات مصدومة بأعلى سعر كاش — تقييم فوري وسحب مجاني | 0562117196 | بيعها كاش",
    description:
      "نشتري السيارات المصدومة والتالفة والمتعطلة في جدة ومكة والطائف بأعلى سعر كاش، مع تقييم فوري عبر واتساب وسحب مجاني وإسقاط اللوحات عند البيع. اتصل 0562117196.",
    url: "https://ba3hacash.com/blog/buy-damaged-cars",
    siteName: "بيعها كاش لشراء السيارات المصدومة والتشليح",
    locale: "ar_SA",
    type: "article",
  },
};

const FAQS = [
  {
    question: "هل تشترون السيارات المصدومة التي لا تعمل؟",
    answer:
      "نعم، نشتري السيارات المصدومة والمتعطلة حتى لو كانت لا تتحرك، ونرتب سحبها بسطحة مجانية من موقعك.",
  },
  {
    question: "كيف يتم تحديد سعر السيارة؟",
    answer:
      "نقيّم السيارة حسب حالتها ومدى الضرر والماركة والموديل وسنة الصنع وحالة المحرك والقير والقطع القابلة للاستخدام، ثم نتفق معك على السعر.",
  },
  {
    question: "هل السحب مجاني؟",
    answer:
      "نعم، السحب مجاني في جدة ومكة والطائف بعد الاتفاق على موعد الاستلام والسعر.",
  },
  {
    question: "هل تقدمون خدمة إسقاط لوحات منفصلة؟",
    answer:
      "لا، لا نقدم خدمة إسقاط منفصلة؛ عند شراء السيارة منك نكمل إسقاط لوحاتها عبر أبشر بحسب متطلبات البيع والإجراء النظامي.",
  },
];

export default function BuyDamagedCarsArticle() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": "https://ba3hacash.com/blog/buy-damaged-cars#article",
        headline: "شراء سيارات مصدومة بأعلى سعر كاش",
        description: metadata.description,
        datePublished: "2026-12-23T10:00:00+03:00",
        dateModified: "2026-12-23T10:00:00+03:00",
        author: {
          "@type": "Organization",
          name: "بيعها كاش لشراء السيارات المصدومة والتشليح",
          url: "https://ba3hacash.com",
        },
        publisher: {
          "@id": "https://ba3hacash.com/#autodealer",
        },
        mainEntityOfPage: "https://ba3hacash.com/blog/buy-damaged-cars",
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
            name: "شراء سيارات مصدومة",
            item: "https://ba3hacash.com/blog/buy-damaged-cars",
          },
        ],
      },
    ],
  };

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-[#F8FAFC] text-slate-900 pt-28 pb-16"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-6">
        <nav
          aria-label="مسار التنقل"
          className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-500"
        >
          <Link
            href="/"
            className="hover:text-[#0284C7] transition-colors flex items-center gap-1 font-medium"
          >
            <ArrowRight className="w-3.5 h-3.5" />
            <span>الرئيسية (بيعها كاش)</span>
          </Link>
          <span>/</span>
          <Link href="/blog" className="hover:text-[#0284C7] transition-colors">
            المدونة
          </Link>
          <span>/</span>
          <span className="text-[#0284C7] font-bold">شراء سيارات مصدومة</span>
        </nav>
      </div>

      <article className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
        <div className="rounded-3xl bg-white border border-slate-200/80 p-6 sm:p-10 lg:p-14 shadow-[0_12px_40px_rgba(15,23,42,0.06)]">
          <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm font-bold text-[#0284C7] mb-5">
            <span className="inline-flex items-center gap-2 rounded-full bg-sky-50 border border-sky-200 px-4 py-1.5">
              <BookOpen className="w-4 h-4" />
              <span>دليل شراء السيارات المصدومة</span>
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
            شراء سيارات مصدومة بأعلى سعر كاش
          </h1>

          <div className="mt-5 space-y-4 text-base sm:text-lg leading-relaxed text-slate-600 max-w-4xl">
            <p>
              نشتري السيارات المصدومة والتالفة والمتعطلة مباشرة من أصحابها
              في جدة ومكة والطائف، ونقدم عرضًا كاشًا بعد تقييم الحالة الفعلية
              للمركبة. سواء تعرضت سيارتك لحادث مروري، أو تعطلت المكينة أو
              القير، أو أصبحت غير قابلة للتشغيل، نراجع بياناتها وننسق سحبها
              بسطحة مجانية من موقعها دون أن تحتاج إلى إصلاحها أو نقلها بنفسك.
              يصل التقييم والسحب والدفع خلال خطوات واضحة تبدأ برسالة واتساب،
              وتتم المعاينة والاتفاق بحسب نوع وموديل السيارة وحالتها.
            </p>
            <p>
              هدفنا أن تحصل على عرض واضح ويصل لك المبلغ المتفق عليه بسرعة،
              من دون انتظار أو التزام بإعلان طويل. نغطي الأحياء والمناطق
              داخل المدن، ونرتب الموعد بعد مراجعة الصور ومعلومات المركبة.
              للتواصل والمتابعة يمكنك مراسلتنا على واتساب {PHONE_DISPLAY}
              وأرسل صورًا حديثة للسيارة ومكانها وحالة الاستمارة إن توفرت.
              إذا كان العطل ميكانيكيًا أو كهربائيًا، راجع{" "}
              <Link
                href="/blog/buy-broken-cars"
                className="text-[#0284C7] underline font-semibold"
              >
                شراء سيارات متعطلة
              </Link>
              .
            </p>
          </div>

          <div className="mt-10 space-y-10">
            <section className="border-t border-slate-100 pt-8">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4">
                كيف نقيّم سيارتك المصدومة؟
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-700">
                يبدأ التقييم بإرسال صور السيارة عبر واتساب، مع نوعها وموديلها
                وسنة الصنع ونوع الضرر وحالة تشغيل المحرك والقير. نراجع الصور
                ومدى الصدمة وأجزاء الهيكل، ونحدد ما إذا كانت هناك قطع سليمة
                يمكن الاستفادة منها أو ما إذا كانت السيارة مناسبة للسكراب
                بحسب حالتها. كما نأخذ بعين الاعتبار مكان السيارة وسهولة الوصول
                إليها عند ترتيب السطحة.
              </p>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-700">
                لا يعتمد التقييم على صورة واحدة فقط. يفضل إرسال صور من الأمام
                والخلف والجانبين والمقصورة ومكان العطل، مع صورة لوحة البيانات
                إن أمكن. قد نطلب معاينة سريعة في حال كانت التفاصيل تحتاج إلى
                تأكيد، ويعرض عليك السعر بعد اكتمال المعلومات، لا يتم تثبيت
                المبلغ قبل الاتفاق والتحقق من حالة المركبة.
              </p>
            </section>

            <section className="border-t border-slate-100 pt-8">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4">
                خطوات البيع
              </h2>
              <ol className="list-decimal space-y-4 pr-6 text-sm sm:text-base leading-relaxed text-slate-700">
                <li>
                  <strong>التواصل:</strong> أرسل بيانات السيارة وصورها وموقعها
                  على واتساب 0562117196، واذكر إن كانت تتحرك.
                </li>
                <li>
                  <strong>التقييم:</strong> نراجع الصور والموديل وسنة الصنع،
                  ونبين لك التقييم المبدئي والعوامل المؤثرة في السعر.
                </li>
                <li>
                  <strong>المعاينة والاتفاق:</strong> إذا كانت المعاينة لازمة،
                  نحدد موعدًا وموقعًا مناسبًا ونؤكد السعر النهائي بوضوح.
                </li>
                <li>
                  <strong>الدفع والسحب:</strong> بعد الاتفاق تصل السطحة المجانية،
                  ونستلم المركبة ونتمم متطلبات البيع، وتستلم المبلغ كاش.
                </li>
                <li>
                  <strong>الإجراءات النظامية:</strong> عند شراء السيارة نساعد في
                  إنهاء المتطلبات والإجراءات المناسبة لحالتها، ومنها إسقاط اللوحات
                  عبر أبشر.
                </li>
              </ol>
            </section>

            <section className="border-t border-slate-100 pt-8">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4">
                شراء مع إسقاط اللوحات
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-700">
                الإسقاط من ضمن ترتيب البيع عند شراء السيارة منك، وليس خدمة منفصلة.
                بعد إتمام الاتفاق واستلام المركبة، نتولى متابعة الإجراءات المعتمدة
                عبر أبشر بحسب حالة الاستمارة ومتطلبات نقل الملكية أو إخلاء المسؤولية.
                لا يقدم معنا إجراء إسقاط لوحده؛ فالخدمة مرتبطة بشراء سيارتك الفعلية
                من مالكها. لمعرفة المزيد{" "}
                <Link
                  href="/isqat-lohat"
                  className="text-[#0284C7] underline font-semibold"
                >
                  اشترِ سيارتك معنا مع إسقاط اللوحات عبر أبشر
                </Link>
                .
              </p>
            </section>

            <section className="border-t border-slate-100 pt-8">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4">
                لماذا تبيع لنا؟
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  "عرض كاش يحدد حسب حالة السيارة الفعلية، من دون وعد بثمن ثابت قبل التقييم.",
                  "سطحة مجانية لسحب السيارة من موقعك في جدة ومكة والطائف.",
                  "تواصل سريع وتنسيق مباشر للمعاينة والسحب والدفع والإجراءات بعد الاتفاق.",
                ].map((point) => (
                  <div
                    key={point}
                    className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 flex items-start gap-3"
                  >
                    <CheckCircle2 className="w-5 h-5 text-[#0284C7] shrink-0 mt-0.5" />
                    <p className="text-sm leading-relaxed text-slate-700">{point}</p>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-700">
                نشتري المصدومة والمتعطلة والتالفة والسكراب، ونخدم مدن جدة ومكة
                والطائف بمواعيد تناسب مواقعها وحالة المركبة. قبل إرسال السيارة
                تأكد أن العرض والموعد وتفاصيل الدفع واضحة لك، ولا توجد رسومات
                لا تعرف عنها.
              </p>
            </section>

            <section className="border-t border-slate-100 pt-8">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-6">
                أسئلة شائعة
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {FAQS.map((item) => (
                  <div
                    key={item.question}
                    className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 sm:p-6"
                  >
                    <h3 className="text-lg font-bold text-slate-900">
                      {item.question}
                    </h3>
                    <p className="mt-2 text-sm sm:text-base leading-relaxed text-slate-700">
                      {item.answer}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <section className="mt-10 rounded-3xl bg-slate-900 p-6 sm:p-10 text-white flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <h2 className="text-xl text-[#E8F2FE] sm:text-2xl font-extrabold">
                جاهز تبيع سيارتك المصدومة؟
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-300 leading-relaxed">
                أرسل صور سيارتك عبر واتساب على {PHONE_DISPLAY} للحصول على تقييم،
                وسحب مجاني، ودفع كاش عند الاتفاق في جدة ومكة والطائف.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row w-full lg:w-auto gap-3 shrink-0">
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-[#16a34a] px-7 py-3.5 text-sm sm:text-base font-bold text-white hover:bg-[#15803d] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>واتساب: {PHONE_DISPLAY}</span>
              </a>
              <a
                href={`tel:${PHONE_TEL}`}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-[#0284C7] px-7 py-3.5 text-sm sm:text-base font-bold text-white hover:bg-sky-600 transition-colors"
              >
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
