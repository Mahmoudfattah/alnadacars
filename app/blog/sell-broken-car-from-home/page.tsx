import type { Metadata } from "next";
import Link from "next/link";
import { appendWhatsAppSourceMarker } from "../../lib/whatsapp";
import {
  Phone,
  MessageCircle,
  BookOpen,
  Calendar,
  Clock,
  ArrowRight,
  Camera,
  MapPin,
  Banknote,
  Truck,
  CheckCircle2,
} from "lucide-react";

const PHONE_DISPLAY = "0562117196";
const PHONE_TEL = "+966562117196";
const WHATSAPP_LINK = appendWhatsAppSourceMarker(
  "https://wa.me/966562117196?text=" +
    encodeURIComponent(
    "السلام عليكم، أرغب في تقييم وبيع سيارتي العطلانة من أمام المنزل عبر الواتساب",
    ),
  "/blog/sell-broken-car-from-home",
);

export const metadata: Metadata = {
  title:
    "بيع سيارتك من أمام المنزل مع إسقاط فوري — نشتري ونخلص الإجراءات وانت في بيتك | 0562117196",
  description:
    "إسقاط فوري لسيارتك من أمام المنزل في جدة ومكة والطائف: نشتريها كاش بأعلى سعر، سطحة مجانية من باب بيتك، وإنهاء إجراءات الإسقاط عبر أبشر وانت في مكانك. اتصل أو واتساب 0562117196",
  keywords: [
    "تخليص سيارات تشليح من امام المنزل",
    "تقييم سيارة مصدومة عبر الواتساب",
    "شراء سيارة عطلانة جدة ومكة والطائف",
    "سطحة مجانية لشراء السيارات المتعطلة",
    "بيعها كاش",
  ],
  alternates: {
    canonical: "https://ba3hacash.com/blog/sell-broken-car-from-home",
  },
  openGraph: {
    title:
      "بيع سيارتك من أمام المنزل مع إسقاط فوري — نشتري ونخلص الإجراءات وانت في بيتك | 0562117196 | بيعها كاش",
    description:
      "إسقاط فوري لسيارتك من أمام المنزل في جدة ومكة والطائف: نشتريها كاش بأعلى سعر، سطحة مجانية من باب بيتك، وإنهاء إجراءات الإسقاط عبر أبشر وانت في مكانك. اتصل أو واتساب 0562117196",
    url: "https://ba3hacash.com/blog/sell-broken-car-from-home",
    siteName: "بيعها كاش لشراء السيارات المصدومة والتشليح",
    locale: "ar_SA",
    type: "article",
  },
};

const HOME_STEPS = [
  {
    step: "01",
    title: "أرسل صور السيارة ومعلوماتها",
    desc: "صوّر السيارة من الجهات المتاحة ومكان الضرر، وأرسل الصور مع النوع والموديل والمدينة على واتساب 0562117196.",
    icon: Camera,
  },
  {
    step: "02",
    title: "استلم التقييم والسعر المقترح",
    desc: "نراجع الصور وحالة المحرك والقير ونتواصل معك بالسعر المقترح. يتحدد السعر النهائي بعد المعاينة والاتفاق.",
    icon: Banknote,
  },
  {
    step: "03",
    title: "اتفق على موعد السحب من البيت",
    desc: "بعد موافقتك على السعر، ننسق موعدًا وموقعًا مناسبين لوصول السطحة المجانية أمام منزلك.",
    icon: MapPin,
  },
  {
    step: "04",
    title: "نسحب السيارة وتستلم المبلغ",
    desc: "تصل السطحة إلى موقعك في جدة أو مكة أو الطائف، وبعد إتمام البيع تستلم المبلغ كاش بحسب الاتفاق.",
    icon: Truck,
  },
  {
    step: "05",
    title: "نُنهي إجراءات الإسقاط عبر أبشر",
    desc: "نتابع إجراء إسقاط السيارة ولوحاتها بحسب متطلبات المعاملة، ولا تحتاج إلى الذهاب لأي مكان لإتمام التنسيق معنا.",
    icon: CheckCircle2,
  },
];

const WHATSAPP_CHECKLIST = [
  "نوع السيارة وموديلها وسنة الصنع إن توفرت.",
  "صور واضحة من الخارج ومكان العطل أو الصدمة.",
  "المدينة وموقع السيارة، وهل يمكن تحريكها أم لا.",
  "حالة الاستمارة وأي معلومة تساعد على فهم وضع المركبة.",
];

const FAQS = [
  {
    question: "هل لازم أكون موجود وقت السحب؟",
    answer:
      "ننسق معك مسبقًا على موعد ومكان الاستلام، ونوضح من يلزم حضوره لإكمال البيع والإجراءات بحسب وضع السيارة. إذا تعذر حضورك، أخبرنا قبل الموعد لنتفق على الترتيب المناسب.",
  },
  {
    question: "سيارتي واقفة وما تقدر تتحرك، هل تسحبونها؟",
    answer:
      "نعم، نشتري السيارات المتعطلة والمصدومة التي لا تتحرك، ونرتب سطحة مجانية من أمام المنزل بعد الاتفاق على السعر وموعد الاستلام.",
  },
  {
    question: "هل أقدر أبيع السيارة إذا الاستمارة منتهية؟",
    answer:
      "أرسل لنا بيانات السيارة وحالة الاستمارة، ونوضح لك المتطلبات والخطوات النظامية المناسبة ونساعد في متابعة الإسقاط عبر أبشر عند الحاجة.",
  },
  {
    question: "هل لازم أروح لمقر أو جهة لإسقاط اللوحات؟",
    answer:
      "نتولى التنسيق لإكمال إجراءات الإسقاط عبر أبشر بحسب المتطلبات، وتتم خطوات البيع والسحب من موقعك دون أن تحتاج إلى الذهاب لأي مكان للتواصل معنا.",
  },
];

export default function SellBrokenCarFromHomeArticle() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": "https://ba3hacash.com/blog/sell-broken-car-from-home#article",
        headline:
          "بيع سيارتك من أمام المنزل مع إسقاط فوري — نشتري ونخلص الإجراءات وانت في بيتك",
        datePublished: "2026-11-19T10:00:00+03:00",
        dateModified: "2026-12-15T10:00:00+03:00",
        description: metadata.description,
        author: {
          "@type": "Organization",
          name: "بيعها كاش لشراء السيارات المصدومة والتشليح",
          url: "https://ba3hacash.com",
        },
        publisher: {
          "@id": "https://ba3hacash.com/#autodealer",
        },
        mainEntityOfPage:
          "https://ba3hacash.com/blog/sell-broken-car-from-home",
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
            name: "بيع سيارتك من أمام المنزل مع إسقاط فوري",
            item: "https://ba3hacash.com/blog/sell-broken-car-from-home",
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

      {/* Breadcrumb */}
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
          <span className="text-[#0284C7] font-bold">
            بيع سيارتك من أمام المنزل مع إسقاط فوري
          </span>
        </nav>
      </div>

      {/* Article Section */}
      <article className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
        <div className="rounded-3xl bg-white border border-slate-200/80 p-6 sm:p-10 lg:p-14 shadow-[0_12px_40px_rgba(15,23,42,0.06)]">
          <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm font-bold text-[#0284C7] mb-5">
            <span className="inline-flex items-center gap-2 rounded-full bg-sky-50 border border-sky-200 px-4 py-1.5">
              <BookOpen className="w-4 h-4" />
              <span>دليل شراء سيارتك مع إسقاطها من أمام المنزل</span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-slate-500 font-medium">
              <Calendar className="w-4 h-4" />
              <span>نوفمبر 2026</span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-slate-500 font-medium">
              <Clock className="w-4 h-4" />
              <span>وقت القراءة: 5 دقائق</span>
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-[1.25] text-slate-900 max-w-4xl">
            بيع سيارتك من أمام المنزل مع إسقاط فوري — نشتري ونخلص الإجراءات وانت في بيتك
          </h1>

          <div className="mt-5 space-y-4 text-base sm:text-lg leading-relaxed text-slate-600 max-w-4xl">
            <p>
              سيارتك واقفة قدام البيت من فترة، استمارتها منتهية، أو ما تقدر
              تتحرك بسبب عطل أو حادث؟ نشتري السيارات المتعطلة والمصدومة من
              أصحابها، وننسق تقييمها وسحبها من أمام المنزل. ما تحتاج تنقلها
              بنفسك أو تروح لمقرنا؛ أرسل صورها ومعلوماتها على واتساب، ونتفق
              معك على السعر والموعد قبل إرسال السطحة.
              «ملحوظة: لا نقدم خدمة إسقاط منفصلة — الإسقاط يتم عند شراء السيارة
              منك، فتخرج من عندنا بالكاش ولوحاتك مسقطة نظاميًا.»
            </p>
            <p>
              بعد موافقتك، نرتب سطحة مجانية من باب بيتك، ونكمل إجراءات البيع
              والإسقاط النظامي عبر أبشر بحسب حالة السيارة. تستلم المبلغ كاش
              وفق الاتفاق، وتتابع معنا من مكانك في جدة أو مكة أو الطائف.
              اقرأ عن{" "}
              <Link
                href="/isqat-lohat"
                className="text-[#0284C7] underline font-semibold"
              >
                شراء سيارات مع إسقاط اللوحات عبر أبشر
              </Link>{" "}
              لمعرفة تفاصيل الإجراء والمتطلبات.
            </p>
            <p>
              نشتري السيارة المصدومة أو المتعطلة، والسيارة القديمة أو التي
              ترغب ببيعها للتشليح. نراجع حالة المركبة وما يظهر في صورها، ثم
              نوضح لك السعر المقترح قبل تحديد موعد السحب. لا ترسل السيارة
              قبل الاتفاق؛ خذ وقتك في مراجعة العرض والاستفسار عن خطوات نقل
              الملكية وإسقاط اللوحات.
            </p>
          </div>

          <section className="mt-10 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <h2 className="text-2xl font-extrabold text-slate-900 mb-4">
              خدمة من أمام المنزل في جدة ومكة والطائف
            </h2>
            <div className="space-y-4 text-sm sm:text-base leading-relaxed text-slate-700">
              <p>
                <strong>جدة:</strong> ننسق استلام السيارة من موقعك في جدة،
                سواء كانت متوقفة أمام المنزل أو في موقف قريب، ونحدد موعد
                السطحة بعد الاتفاق على السعر.
              </p>
              <p>
                <strong>مكة:</strong> نرتب السحب من موقع السيارة داخل مكة،
                بما في ذلك الحالات التي لا يمكن قيادتها. أرسل موقعك وصور
                المركبة لنراجع إمكانية الوصول ونرتب الوقت المناسب.
              </p>
              <p>
                <strong>الطائف:</strong> نغطي الطائف وننسق معك مباشرة على
                موقع الاستلام وموعده. قد يختلف وقت الوصول بحسب الموقع
                وتوفر السطحة، لذلك نؤكد الموعد معك قبل التحرك.
              </p>
              <p>
                في المدن الثلاث، اذكر لنا إذا كانت السيارة داخل كراج أو في
                مكان يصعب الوصول إليه، حتى نعرف التفاصيل اللازمة قبل إرسال
                السطحة. لا يلزم أن تقود السيارة أو تنقلها إلى مكان آخر.
              </p>
            </div>
          </section>

          {/* At-home sale steps */}
          <section className="mt-10 pt-8 border-t border-slate-100">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-6">
              خطوات البيع والإسقاط من البيت
            </h2>
            <p className="mb-6 max-w-4xl text-sm sm:text-base leading-relaxed text-slate-600">
              العملية تبدأ برسالة وصور، وبعدها نوضح التقييم ونرتب التفاصيل
              معك. السحب يتم بعد موافقتك على السعر والموعد، والدفع كاش عند
              إتمام البيع وفق ما اتفقتما عليه. إذا كانت الاستمارة منتهية أو
              تحتاج السيارة إلى إسقاط، نوضح لك ما يلزم وننسق الإجراء عبر
              أبشر بحسب المتطلبات النظامية.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {HOME_STEPS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.step}
                    className="rounded-3xl border border-slate-200/80 bg-slate-50/70 p-6 sm:p-8 flex items-start gap-4 transition-all duration-200 hover:border-sky-200 hover:bg-white hover:shadow-md"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-slate-900 text-sky-400 font-extrabold text-sm">
                      {item.step}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <Icon className="w-4 h-4 text-[#0284C7]" />
                        <h3 className="text-lg font-bold text-slate-900">
                          {item.title}
                        </h3>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* WhatsApp Checklist */}
          <section className="mt-12 rounded-3xl border border-sky-200 bg-sky-50/60 p-6 sm:p-8">
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mb-5">
              معلومات تساعدنا على تقييم السيارة
            </h2>
            <ul className="space-y-3.5">
              {WHATSAPP_CHECKLIST.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 text-sm sm:text-base text-slate-700"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#0284C7] shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-12">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-6">
              أسئلة شائعة عن شراء السيارة وإسقاطها من أمام المنزل
            </h2>
            <div className="space-y-4">
              {FAQS.map(({ question, answer }) => (
                <div
                  key={question}
                  className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6"
                >
                  <h3 className="font-bold text-slate-900">{question}</h3>
                  <p className="mt-2 text-sm sm:text-base leading-relaxed text-slate-600">
                    {answer}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Direct CTA */}
          <div className="mt-10 rounded-3xl bg-slate-900 p-6 sm:p-10 text-white flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <h2 className="text-xl text-[#E8F2FE] sm:text-2xl font-extrabold   ">
                إسقاط سيارتك من أمام المنزل يبدأ برسالة
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-300 leading-relaxed">
                أرسل صور السيارة وموقعها على واتساب 0562117196، ونسق معنا
                التقييم والسحب المجاني وإجراءات أبشر وأنت في بيتك.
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
                <span>تقييم فوري واتساب</span>
              </a>
              <a
                href={`tel:${PHONE_TEL}`}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-[#0284C7] px-7 py-3.5 text-sm sm:text-base font-bold text-white hover:bg-sky-600 transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span dir="ltr">{PHONE_DISPLAY}</span>
              </a>
            </div>
          </div>

          {/* Related Internal Links */}
          <div className="mt-10 pt-6 border-t border-slate-200 flex flex-col md:flex-row items-center justify-between gap-4">
            <span className="font-bold text-sm text-slate-700">
              تصفح أيضاً:
            </span>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/scrap-car-brands"
                className="rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:border-sky-500 transition-all"
              >
                الماركات التي نشتريها
              </Link>
              <Link
                href="/blog/tashleeh-jeddah-makkah-taif"
                className="rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:border-sky-500 transition-all"
              >
                شراء سيارات تشليح في جدة ومكة والطائف
              </Link>
              <Link
                href="/isqat-lohat"
                className="rounded-full bg-sky-50 border border-sky-200 px-5 py-2.5 text-sm font-bold text-[#0284C7] hover:bg-sky-100 transition-all"
              >
                شراء سيارات مع إسقاط اللوحات عبر أبشر
              </Link>
            </div>
          </div>
        </div>
      </article>
    </main>
  );
}
