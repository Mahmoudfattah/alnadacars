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
    encodeURIComponent("السلام عليكم، أرغب في بيع سيارتي التشليح في الطائف"),
  "/blog/tashleeh-taif",
);

export const metadata: Metadata = {
  title: {
    absolute:
      "شراء سيارات تشليح في الطائف بأعلى سعر كاش — سحب مجاني | 0562117196 | بيعها كاش",
  },
  description:
    "نشتري سيارات التشليح والسكراب والمصدومة في الطائف بأعلى سعر كاش، مع تقييم فوري عبر واتساب وسحب مجاني وإسقاط اللوحات عند البيع. اتصل 0562117196.",
  alternates: {
    canonical: "https://ba3hacash.com/blog/tashleeh-taif",
  },
  openGraph: {
    title:
      "شراء سيارات تشليح في الطائف بأعلى سعر كاش — سحب مجاني | 0562117196 | بيعها كاش",
    description:
      "نشتري سيارات التشليح والسكراب والمصدومة في الطائف بأعلى سعر كاش، مع تقييم فوري عبر واتساب وسحب مجاني وإسقاط اللوحات عند البيع. اتصل 0562117196.",
    url: "https://ba3hacash.com/blog/tashleeh-taif",
    siteName: "بيعها كاش لشراء السيارات المصدومة والتشليح",
    locale: "ar_SA",
    type: "article",
  },
};

const FAQS = [
  {
    question: "هل تشترون سيارات التشليح في الطائف؟",
    answer:
      "نعم، نشتري سيارات التشليح والسكراب والمصدومة والمتعطلة في الطائف، ونقيمها بحسب حالتها والقيمة الفعلية للقطع.",
  },
  {
    question: "هل تشترون السيارة إذا كانت الاستمارة منتهية؟",
    answer:
      "نعم، نشتري السيارة المنتهية الاستمارة بحسب حالتها وما يلزم لإتمام إجراءات البيع والإسقاط عند الحاجة.",
  },
  {
    question: "هل السحب من الموقع مجاني؟",
    answer:
      "نعم، نرتب سحبًا مجانيًا بالسطحة من موقعك في الطائف بعد الاتفاق على السعر والموعد.",
  },
  {
    question: "هل تقدمون إسقاط لوحات منفصل؟",
    answer:
      "لا، لا نقدم خدمة إسقاط منفصلة؛ يتم إسقاط اللوحات عبر أبشر عند شراء السيارة منك وبعد إتمام متطلبات البيع.",
  },
];

export default function TashleehTaifArticle() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": "https://ba3hacash.com/blog/tashleeh-taif#article",
        headline: "شراء سيارات تشليح في الطائف بأعلى سعر كاش",
        description: metadata.description,
        datePublished: "2026-12-26T10:00:00+03:00",
        dateModified: "2026-12-26T10:00:00+03:00",
        author: {
          "@type": "Organization",
          name: "بيعها كاش لشراء السيارات المصدومة والتشليح",
          url: "https://ba3hacash.com",
        },
        publisher: {
          "@id": "https://ba3hacash.com/#autodealer",
        },
        mainEntityOfPage: "https://ba3hacash.com/blog/tashleeh-taif",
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
            name: "شراء سيارات تشليح في الطائف",
            item: "https://ba3hacash.com/blog/tashleeh-taif",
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
          <span className="text-[#0284C7] font-bold">
            شراء سيارات تشليح في الطائف
          </span>
        </nav>
      </div>

      <article className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
        <div className="rounded-3xl bg-white border border-slate-200/80 p-6 sm:p-10 lg:p-14 shadow-[0_12px_40px_rgba(15,23,42,0.06)]">
          <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm font-bold text-[#0284C7] mb-5">
            <span className="inline-flex items-center gap-2 rounded-full bg-sky-50 border border-sky-200 px-4 py-1.5">
              <BookOpen className="w-4 h-4" />
              <span>دليل شراء سيارات التشليح في الطائف</span>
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
            شراء سيارات تشليح في الطائف بأعلى سعر كاش
          </h1>

          <div className="mt-5 space-y-4 text-base sm:text-lg leading-relaxed text-slate-600 max-w-4xl">
            <p>
              نشتري سيارات التشليح والسكراب والمصدومة والمتعطلة من أصحابها في
              الطائف، ونقدم سعرًا كاشًا بحسب الحالة الفعلية للمركبة وموديلها
              وقيمة القطع القابلة للاستخدام. إذا كانت سيارتك تالفة بالكامل،
              أو ما تتحرك بسبب عطل في المحرك أو القير، أو أصبحت قديمة ولا تكفي
              تكاليف إصلاحها، يمكنك التواصل معنا لتقييمها والتنسيق لسحبها
              بسطحة مجانية من موقعك.
            </p>
            <p>
              نبدأ بخطوات بسيطة: أرسل صورًا واضحة ومعلومات السيارة وموقعها،
              نراجع الضرر ونرسل عرضًا مقترحًا، ثم نحدد المعاينة والموعد إذا كان
              ذلك لازمًا قبل الاتفاق النهائي. نغطي الحوية وجميع أحياء الطائف
              وننسق الاستلام والدفع كاش بعد وضوح كل تفاصيل البيع.
            </p>
          </div>

          <div className="mt-10 space-y-10">
            <section className="border-t border-slate-100 pt-8">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4">
                ماذا نشتري في الطائف؟
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-700">
                نشتري سيارات التشليح بمختلف أحوالها، سواء كانت قديمة أو متوقفة
                أو تم التأكد من عدم جدوى إصلاحها. يشمل ذلك السيارات السكراب،
                والمصدومة في حادث، والمتعطلة بسبب عطل ميكانيكي أو كهربائي،
                والسيارات التي انتهت استمارتها ولا تزال متداولة على ملك أصحابها.
              </p>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-700">
                تستقبل الخدمة معظم الماركات والموديلات، ولا يشترط أن تكون السيارة
                قابلة للتحرك أو أن تعمل بالمفتاح. نراجع تفاصيل المحرك والقير
                والهيكل والقطع السليمة، ونحدد سهولة الوصول للموقع قبل إرسال
                السطحة. إذا كانت الاستمارة منتهية، نوضح لك المتطلبات اللازمة
                لإتمام البيع والإجراءات المرتبطة به.
              </p>
            </section>

            <section className="border-t border-slate-100 pt-8">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4">
                كيف يتم تقييم السيارة؟
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-700">
                التقييم عبر صور واتساب يبدأ برقم الموديل وسنة الصنع وحالة الصدمة،
                ويشمل حالة المحرك والقير والهيكل والإطارات والقطع الداخلية والخارجية.
                نأخذ بعين الاعتبار مدى الضرر، وقيمة الأجزاء القابلة للاستخدام،
                وحالة السيارة ككل، وليس فقط وزن الحديد أو شكلها العام.
              </p>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-700">
                أرسل صورًا للجهات الأمامية والخلفية والجانبية ومكان العطل، واربط
                كل ملاحظة لها بسؤال واضح حتى نتمكن من إعطائك عرضًا أقرب للحقيقة.
                إذا كانت المعاينة ضرورية لتأكيد الحالة، نرتبها قبل تثبيت السعر
                ولا يتم الاستلام إلا بعد اتفاق الطرفين.
              </p>
            </section>

            <section className="border-t border-slate-100 pt-8">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4">
                خطوات البيع
              </h2>
              <ol className="list-decimal space-y-4 pr-6 text-sm sm:text-base leading-relaxed text-slate-700">
                <li>
                  <strong>أرسل الصور واتساب:</strong> أرسل تفاصيل السيارة وموقعها
                  إلى 0562117196، وحدد هل هي مصدومة أو متعطلة أو سكراب.
                </li>
                <li>
                  <strong>استلم التقييم:</strong> نراجع الصور والبيانات ونقدم
                  عرضًا مقترحًا بحسب الحالة ونوضح العوامل المؤثرة في السعر.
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
                الإسقاط من ضمن خدمة شراء السيارة، وليس خدمة نقدمها بشكل منفصل.
                بعد الاتفاق وشراء المركبة منك، نتابع الإجراءات النظامية المتعلقة
                باللوحات والملكية عبر أبشر بحسب المتطلبات المطبقة على حالة السيارة.
                لا تقوم بإرسال السيارة أو تسليمها قبل وضوح البيع والدفع والإجراءات،
                وسنوضح لك ما يلزم لإخراج السيارة من سجلك.
                اقرأ{" "}
                <Link
                  href="/isqat-lohat"
                  className="text-[#0284C7] underline font-semibold"
                >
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
                جاهز تبيع سيارتك التشليح في الطائف؟
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-300 leading-relaxed">
                أرسل صور سيارتك وبياناتها على واتساب {PHONE_DISPLAY} للحصول على
                تقييم وسحب مجاني ودفع كاش عند الاتفاق.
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
