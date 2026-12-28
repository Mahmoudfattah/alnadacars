import type { Metadata } from "next";
import Link from "next/link";
import { appendWhatsAppSourceMarker } from "../../lib/whatsapp";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Clock,
  MessageCircle,
} from "lucide-react";

const PHONE_DISPLAY = "0562117196";
const WHATSAPP_LINK = appendWhatsAppSourceMarker(
  "https://wa.me/966562117196?text=" +
    encodeURIComponent("السلام عليكم، أرغب في بيع سيارة تشليح أو سيارة متضررة"),
  "/blog/tashleeh-jeddah-makkah-taif",
);

export const metadata: Metadata = {
  title:
    "شراء سيارات تشليح في جدة ومكة والطائف بأعلى سعر كاش — سحب مجاني | 0562117196",
  description:
    "نشتري سيارات التشليح والمصدومة والتالفة في جدة ومكة والطائف بأعلى سعر كاش، مع سطحة مجانية من موقعك وإنهاء إجراءات الإسقاط عبر أبشر. اتصل أو واتساب 0562117196.",
  alternates: {
    canonical: "https://ba3hacash.com/blog/tashleeh-jeddah-makkah-taif",
  },
  openGraph: {
    title:
      "شراء سيارات تشليح في جدة ومكة والطائف بأعلى سعر كاش — سحب مجاني | 0562117196",
    description:
      "نشتري سيارات التشليح والمصدومة والتالفة في جدة ومكة والطائف بأعلى سعر كاش، مع سطحة مجانية من موقعك وإنهاء إجراءات الإسقاط عبر أبشر. اتصل أو واتساب 0562117196.",
    url: "https://ba3hacash.com/blog/tashleeh-jeddah-makkah-taif",
    siteName: "بيعها كاش لشراء السيارات المصدومة والتشليح",
    locale: "ar_SA",
    type: "article",
  },
};

const FAQS = [
  {
    question: "هل تشترون السيارة إذا كانت تالفة بالكامل؟",
    answer:
      "نعم، نقيّم السيارات المصدومة والتالفة بالكامل وسيارات التشليح والسكراب بحسب حالتها والقطع الموجودة فيها، ثم نوضح لك السعر قبل الاتفاق.",
  },
  {
    question: "هل يجب أن أنقل السيارة إلى موقعكم؟",
    answer:
      "لا، بعد الاتفاق ننسق سطحة مجانية لسحب السيارة من موقعك في جدة أو مكة أو الطائف، حتى لو كانت لا تتحرك.",
  },
  {
    question: "كيف أعرف السعر قبل السحب؟",
    answer:
      "أرسل صور السيارة ومعلوماتها عبر واتساب، ونراجع حالتها ونقدم لك تقييمًا وسعرًا مقترحًا. يتم تأكيد السعر بعد المعاينة والاتفاق.",
  },
  {
    question: "هل تتولون إسقاط اللوحات بعد البيع؟",
    answer:
      "نعم، نساعد في إنهاء إجراءات الإسقاط النظامية عبر أبشر بحسب حالة السيارة ومتطلبات المعاملة.",
  },
];

export default function TashleehJeddahMakkahTaifArticle() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": "https://ba3hacash.com/blog/tashleeh-jeddah-makkah-taif#article",
        headline: "شراء سيارات تشليح في جدة ومكة والطائف بأعلى سعر كاش",
        description: metadata.description,
        datePublished: "2026-12-15T10:00:00+03:00",
        dateModified: "2026-12-15T10:00:00+03:00",
        author: {
          "@type": "Organization",
          name: "بيعها كاش لشراء السيارات المصدومة والتشليح",
          url: "https://ba3hacash.com",
        },
        publisher: {
          "@id": "https://ba3hacash.com/#autodealer",
        },
        mainEntityOfPage:
          "https://ba3hacash.com/blog/tashleeh-jeddah-makkah-taif",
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
            name: "شراء سيارات تشليح في جدة ومكة والطائف",
            item: "https://ba3hacash.com/blog/tashleeh-jeddah-makkah-taif",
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
            شراء سيارات تشليح في جدة ومكة والطائف
          </span>
        </nav>
      </div>

      <article className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
        <div className="rounded-3xl bg-white border border-slate-200/80 p-6 sm:p-10 lg:p-14 shadow-[0_12px_40px_rgba(15,23,42,0.06)]">
          <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm font-bold text-[#0284C7] mb-5">
            <span className="inline-flex items-center gap-2 rounded-full bg-sky-50 border border-sky-200 px-4 py-1.5">
              <BookOpen className="w-4 h-4" />
              <span>دليل بيع سيارات التشليح</span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-slate-500 font-medium">
              <Calendar className="w-4 h-4" />
              <span>ديسمبر 2026</span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-slate-500 font-medium">
              <Clock className="w-4 h-4" />
              <span>وقت القراءة: 4 دقائق</span>
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-[1.25] text-slate-900 max-w-4xl">
            شراء سيارات تشليح في جدة ومكة والطائف بأعلى سعر كاش
          </h1>

          <div className="mt-5 space-y-4 text-base sm:text-lg leading-relaxed text-slate-600 max-w-4xl">
            <p>
              إذا عندك سيارة انتهى عمرها على الطريق أو تضررت في حادث، ما
              تحتاج تتركها متوقفة أو تتحمل مشوار نقلها بنفسك. نشتري سيارات
              التشليح والمصدومة والتالفة من ملاكها في جدة ومكة والطائف، ونقيّم
              كل سيارة حسب حالتها وموديلها والقطع الموجودة فيها. نوضح لك
              السعر قبل إتمام البيع، وبعد موافقتك ننسق سحبها من موقعك بسطحة
              مجانية.
            </p>
            <p>
              سواء كانت السيارة تتحرك أو تحتاج إلى سحب، ابدأ بإرسال صور حديثة
              ومعلومات المركبة عبر واتساب. يساعدنا ذلك على تكوين تقييم أولي
              والتواصل معك حول السعر والخطوات. البيع يتم باتفاق واضح، مع
              استلام المبلغ كاش وإكمال إجراءات نقل الملكية أو إسقاط اللوحات
              عبر أبشر بحسب وضع السيارة.
            </p>
          </div>

          <div className="mt-10 space-y-10">
            <section className="border-t border-slate-100 pt-8">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4">
                شراء سيارات التشليح في جدة
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-700">
                نخدم ملاك السيارات في جدة ممن يرغبون في بيع سيارة مصدومة أو
                تالفة أو غير صالحة للاستخدام. أرسل نوع السيارة وموديلها وصور
                الضرر، وسنراجع حالتها ونوضح لك السعر المقترح. بعد الاتفاق،
                نحدد موعدًا مناسبًا لسحبها من موقعك، ويمكن ترتيب الاستلام في
                اليوم نفسه متى ما توافرت إمكانية التنسيق والمعاينة. للمزيد
                عن خدمات المدينة، تفضل بزيارة{" "}
                <Link
                  href="/jeddah"
                  className="text-[#0284C7] underline font-semibold"
                >
                  شراء سيارات مصدومة في جدة
                </Link>
                {" "}أو اطّلع على{" "}
                <Link
                  href="/blog/tashleeh-jeddah"
                  className="text-[#0284C7] underline font-semibold"
                >
                  شراء سيارات تشليح في جدة
                </Link>
                .
              </p>
            </section>

            <section className="border-t border-slate-100 pt-8">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4">
                شراء سيارات التشليح في مكة
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-700">
                إذا كانت سيارتك في مكة وتحتاج إلى بيعها بحالتها الراهنة،
                نتلقى صورها وبياناتها عبر واتساب ونرتب تقييمًا يناسب وضعها.
                بعد موافقتك على العرض، نتفق على مكان وموعد وصول السطحة، وقد
                يتم السحب في اليوم نفسه حسب التوفر والموقع. اقرأ دليل{" "}
                <Link
                  href="/blog/sell-damaged-car-makkah"
                  className="text-[#0284C7] underline font-semibold"
                >
                  بيع سيارتك المصدومة في مكة
                </Link>{" "}
                لمعرفة تفاصيل تقييم السيارة وإتمام البيع.
              </p>
            </section>

            <section className="border-t border-slate-100 pt-8">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4">
                شراء سيارات التشليح في الطائف
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-700">
                في الطائف، نشتري السيارات التي تعطلت أو تعرضت لضرر ولم تعد
                مناسبة للقيادة، إضافة إلى سيارات التشليح والسكراب. أرسل
                الصور والموديل وموقع السيارة حتى نراجع الحالة ونتفق معك على
                السعر قبل إرسال السطحة. ننسق الاستلام في أقرب وقت ممكن، وقد
                يتاح في اليوم نفسه بعد تأكيد الموعد. يمكنك الاطلاع على دليل{" "}
                <Link
                  href="/blog/sell-damaged-car-taif"
                  className="text-[#0284C7] underline font-semibold"
                >
                  بيع سيارتك المصدومة في الطائف
                </Link>{" "}
                لمعرفة ما تتضمنه خطوات البيع.
              </p>
            </section>

            <section className="border-t border-slate-100 pt-8">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4">
                ما السيارات التي نشتريها؟
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-700">
                نشتري السيارات المصدومة بسبب الحوادث، والسيارات التالفة أو
                المتوقفة بسبب أعطال ميكانيكية، وسيارات التشليح والسكراب
                بمختلف الموديلات. لا يشترط أن تكون المركبة قابلة للحركة؛
                أخبرنا بحالتها بوضوح وأرسل صورًا تبين الأضرار والأجزاء
                الموجودة. نراجع حالة المحرك والقير والهيكل والقطع القابلة
                للاستخدام، إلى جانب اكتمال السيارة وموقعها، ثم نوضح لك التقييم
                والسعر المقترح. لا نحدد مبلغًا موحدًا قبل معرفة تفاصيل
                المركبة ومعاينتها عند الحاجة.
              </p>
            </section>

            <section className="border-t border-slate-100 pt-8">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4">
                كيف تتم عملية البيع؟
              </h2>
              <ol className="list-decimal space-y-3 pr-6 text-sm sm:text-base leading-relaxed text-slate-700">
                <li>
                  أرسل صور السيارة ومعلومات الماركة والموديل والحالة والمدينة
                  عبر واتساب على 0562117196.
                </li>
                <li>
                  نراجع الصور والبيانات، ونتواصل معك بتقييم سريع وسعر مقترح.
                  إذا تطلب الأمر معاينة، نوضح ذلك قبل تثبيت السعر.
                </li>
                <li>
                  بعد قبولك للسعر، نتفق على تفاصيل البيع وطريقة الدفع والموعد
                  والموقع المناسب لسحب السيارة.
                </li>
                <li>
                  نرسل سطحة مجانية إلى موقعك في جدة أو مكة أو الطائف، ونسحب
                  السيارة بعد إتمام الاتفاق. تستلم المبلغ كاش بحسب ما تم
                  الاتفاق عليه.
                </li>
                <li>
                  نكمل إجراءات نقل الملكية أو الإسقاط عبر أبشر بحسب حالة
                  السيارة ومتطلبات المعاملة، ونوضح لك ما يلزم لإتمام الإجراء.
                </li>
              </ol>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-700">
                راجع بيانات السيارة والسعر والخطوات قبل التسليم. عندما تكون
                التفاصيل واضحة للطرفين، يصبح ترتيب المعاينة والسحب وإتمام
                الإجراءات أسهل، وتعرف مسبقًا ما الذي سيحدث في كل مرحلة.
              </p>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-700">
                حتى يكون التقييم الأولي واضحًا، صوّر السيارة من الأمام والخلف
                والجانبين، وأرسل صورة للداخلية والمحرك إن أمكن. اذكر سنة
                الصنع، وهل المحرك والقير يعملان، وأي أجزاء ناقصة أو أضرار
                ظاهرة. إذا كانت السيارة في موقف مغلق أو يصعب وصول السطحة
                إليه، وضّح ذلك من البداية لنختار وقتًا ومكانًا مناسبين
                للاستلام. بإمكانك إرسال الصور والمعلومات حتى لو لم تكن متأكدًا
                من وصف العطل؛ اكتب ما تلاحظه وسنتواصل معك للاستفسار عن
                التفاصيل. بعد مراجعة الحالة نبلغك بما إذا كانت المعاينة
                مطلوبة، ونحدد السعر وطريقة الدفع والموعد قبل تحريك السيارة.
                خذ وقتك في مراجعة العرض، ولا يتم البيع إلا بعد موافقتك
                واتفاقنا على الإجراءات. هذه الخطوات تنطبق على سيارات التشليح
                والمصدومة والتالفة في جدة ومكة والطائف، مع ترتيب السحب من
                موقعك وفق الموعد المتاح.
              </p>
            </section>

            <section className="border-t border-slate-100 pt-8">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-6">
                أسئلة شائعة
              </h2>
              <div className="space-y-4">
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
                سيارتك جاهزة للبيع؟
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-300 leading-relaxed">
                أرسل صورها ومعلوماتها على واتساب {PHONE_DISPLAY} لنراجع
                حالتها ونوضح لك السعر وخطوات السحب والإجراءات.
              </p>
              <Link
                href="/jeddah"
                className="mt-3 inline-block text-sm font-semibold text-sky-300 underline hover:text-white"
              >
                شراء سيارات مصدومة في جدة
              </Link>
            </div>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full lg:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-[#16a34a] px-7 py-3.5 text-sm sm:text-base font-bold text-white hover:bg-[#15803d] transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>راسلنا واتساب: {PHONE_DISPLAY}</span>
            </a>
          </section>
        </div>
      </article>
    </main>
  );
}
