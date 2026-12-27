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
    encodeURIComponent("السلام عليكم، أرغب في بيع سيارتي المصدومة في مكة"),
  "/blog/sell-damaged-car-makkah",
);

export const metadata: Metadata = {
  title: "بيع سيارتك المصدومة في مكة — أعلى سعر كاش وسحب مجاني من موقعك | 0562117196",
  description:
    "عندك سيارة مصدومة أو متعطلة في مكة؟ نشتريها منك مباشرة بأعلى سعر كاش، مع سطحة مجانية من موقعك وإسقاط لوحات نظامي عبر أبشر. أرسل صور سيارتك واتساب: 0562117196",
  alternates: {
    canonical: "https://ba3hacash.com/blog/sell-damaged-car-makkah",
  },
  openGraph: {
    title: "بيع سيارتك المصدومة في مكة — أعلى سعر كاش وسحب مجاني من موقعك | 0562117196",
    description:
      "عندك سيارة مصدومة أو متعطلة في مكة؟ نشتريها منك مباشرة بأعلى سعر كاش، مع سطحة مجانية من موقعك وإسقاط لوحات نظامي عبر أبشر. أرسل صور سيارتك واتساب: 0562117196",
    url: "https://ba3hacash.com/blog/sell-damaged-car-makkah",
    siteName: "بيعها كاش لشراء السيارات المصدومة والتشليح",
    locale: "ar_SA",
    type: "article",
  },
};

const FAQS = [
  {
    question: "سيارتي متعطلة وما تتحرك، هل تشترونها؟",
    answer:
      "نعم، نشتري السيارات المتعطلة والمصدومة في مكة بأي حالة، ونسحبها بسطحة مجانية من موقعك — راسلنا واتساب على 0562117196 بصور السيارة.",
  },
  {
    question: "كم تستغرق عملية البيع؟",
    answer:
      "بعد إرسال الصور والتقييم والاتفاق على السعر، تتم عملية الشراء والسحب غالبًا في نفس اليوم داخل مكة.",
  },
  {
    question: "هل لازم أسقط اللوحات بنفسي؟",
    answer:
      "لا، نتولى إجراءات إسقاط اللوحات عبر أبشر بعد الشراء حتى تخرج السيارة من سجلك رسميًا.",
  },
  {
    question: "تشترون جميع أنواع السيارات؟",
    answer:
      "نعم، نشتري جميع الماركات والموديلات — المصدومة والمتعطلة والقديمة والسكراب — في مكة وجدة والطائف، بأعلى سعر كاش.",
  },
];

export default function SellDamagedCarMakkahArticle() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": "https://ba3hacash.com/blog/sell-damaged-car-makkah#article",
        headline: "بيع سيارتك المصدومة في مكة — شراء فوري كاش وسحب من موقعك",
        description: metadata.description,
        datePublished: "2026-12-07T10:00:00+03:00",
        dateModified: "2026-12-07T10:00:00+03:00",
        author: {
          "@type": "Organization",
          name: "بيعها كاش لشراء السيارات المصدومة والتشليح",
          url: "https://ba3hacash.com",
        },
        publisher: {
          "@id": "https://ba3hacash.com/#autodealer",
        },
        mainEntityOfPage: "https://ba3hacash.com/blog/sell-damaged-car-makkah",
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
            name: "بيع سيارتك المصدومة في مكة",
            item: "https://ba3hacash.com/blog/sell-damaged-car-makkah",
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
            بيع سيارتك المصدومة في مكة
          </span>
        </nav>
      </div>

      <article className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
        <div className="rounded-3xl bg-white border border-slate-200/80 p-6 sm:p-10 lg:p-14 shadow-[0_12px_40px_rgba(15,23,42,0.06)]">
          <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm font-bold text-[#0284C7] mb-5">
            <span className="inline-flex items-center gap-2 rounded-full bg-sky-50 border border-sky-200 px-4 py-1.5">
              <BookOpen className="w-4 h-4" />
              <span>دليل بيع السيارات المصدومة في مكة</span>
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
            بيع سيارتك المصدومة في مكة — شراء فوري كاش وسحب من موقعك
          </h1>

          <div className="mt-5 space-y-4 text-base sm:text-lg leading-relaxed text-slate-600 max-w-4xl">
            <p>
              عندك سيارة مصدومة أو متعطلة في مكة وتبي تبيعها؟ نشتري السيارات
              مباشرة من ملاكها وندفع قيمتها كاش، سواء كانت أمام البيت أو في
              ورشة أو في موقع حادث. كثير ممن يبحثون عن{" "}
              <strong>سيارات مصدومة للبيع في مكة</strong> يكون قصدهم في الواقع
              بيع سيارتهم المتضررة، لا البحث عن سيارة لشرائها. إذا هذا اللي
              تبيه، نراجع حالة المركبة ونتفق معك على السعر وموعد سحبها من
              موقعك. اقرأ عن{" "}
              <Link
                href="/makkah"
                className="text-[#0284C7] underline font-semibold"
              >
                بيع سيارتك المصدومة في مكة
              </Link>{" "}
              وكيف تبدأ الخطوات بسهولة.
              ولخيارات السيارات التشليح والسكراب، اطّلع على{" "}
              <Link
                href="/blog/tashleeh-makkah"
                className="text-[#0284C7] underline font-semibold"
              >
                شراء سيارات تشليح في مكة
              </Link>
              .
            </p>
            <p>
              ما تحتاج تصلح السيارة أو تنقلها بنفسك قبل التواصل. أرسل صورًا
              واضحة ومعلوماتها الأساسية وموقعها، واشرح لنا الضرر المعروف
              وحالتها الميكانيكية. نستخدم هذه التفاصيل لتقييمها وإعطائك عرضًا
              مبدئيًا، ثم نوضح إن كانت المعاينة مطلوبة قبل تثبيت السعر النهائي.
              راجع العرض وتفاصيل السحب والدفع والإجراءات، ولا يتم البيع إلا
              بعد موافقتك واتفاق الطرفين.
            </p>
          </div>

          <div className="mt-10 space-y-10">
            <section className="border-t border-slate-100 pt-8">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4">
                مين يشتري سيارتك المصدومة في مكة؟
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-700">
                نحن نشتري السيارات المصدومة والمتعطلة والمتضررة بالكامل،
                والسيارات القديمة أو التي لم تعد مناسبة للاستخدام، من أصحابها
                في مكة. نستقبل مختلف الماركات والموديلات، ولا يشترط أن تكون
                السيارة قابلة للقيادة؛ نقيّمها كما هي وننسق سحبها بسطحة مجانية
                بعد اتفاقك على السعر. للتعرف على الخدمة والتواصل بشأن مركبتك،
                تفضل بزيارة صفحة{" "}
                <Link
                  href="/makkah"
                  className="text-[#0284C7] underline font-semibold"
                >
                  شراء سيارات مصدومة في مكة
                </Link>
                .
              </p>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-700">
                يشمل ذلك السيارة التي تعرضت لحادث أو تعطلت بسبب المحرك أو
                القير، وكذلك المركبة التي لم تعد تعمل أو تضررت أجزاؤها. أرسل
                وصفًا صريحًا لحالتها وصورًا حديثة من الجهات المتاحة؛ هذا يساعد
                على فهم الضرر قبل التنسيق، ويقلل من احتمال اختلاف التوقعات
                عندما تتم معاينة السيارة في موقعها.
              </p>
            </section>

            <section className="border-t border-slate-100 pt-8">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4">
                كيف يتم تحديد سعر سيارتك؟
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-700">
                تختلف قيمة كل سيارة بحسب حالتها الفعلية، لذلك لا نعتمد أسعارًا
                ثابتة أو نحدد مبلغًا قبل معرفة تفاصيل المركبة. نراجع الصور
                والبيانات، وقد نحتاج إلى معاينة السيارة قبل تأكيد العرض. ومن
                أبرز العوامل التي تدخل في التقييم:
              </p>
              <ul className="mt-4 list-disc space-y-4 pr-6 text-sm sm:text-base leading-relaxed text-slate-700">
                <li>
                  <strong>مدى الضرر وحالة السيارة:</strong> نراعي إن كانت
                  مصدومة أو متعطلة أو تالفة بالكامل، ومكان الضرر وحجمه. وضّح
                  ما إذا كان هناك ضرر في الهيكل أو المقصورة أو أجزاء أخرى،
                  وأرسل صورًا تظهر الحالة بوضوح.
                </li>
                <li>
                  <strong>الماركة والموديل وسنة الصنع:</strong> تساعدنا بيانات
                  الصانع والطراز والسنة على تحديد نوع المركبة وقطعها. أرسل
                  المعلومات كما تظهر في الاستمارة إن أمكن، وأخبرنا إذا كانت
                  السيارة ينقصها بعض الأجزاء أو تغيرت تجهيزاتها.
                </li>
                <li>
                  <strong>حالة المحرك والقير:</strong> نأخذ في الاعتبار إن كان
                  المحرك يعمل وحالة ناقل الحركة، أو إن كان العطل يمنع تشغيل
                  السيارة. لا تحاول قيادتها إذا كانت غير آمنة؛ اذكر ذلك لنا
                  لنتفق على سحبها من موقعها.
                </li>
                <li>
                  <strong>قيمة القطع القابلة للاستخدام:</strong> تدخل الأجزاء
                  السليمة التي يمكن الاستفادة منها في التقييم بحسب حالتها،
                  مثل بعض المكونات الميكانيكية أو أجزاء الهيكل والمقصورة.
                  لذلك قد تختلف قيمة سيارة عن أخرى حتى مع تقارب الموديل.
                </li>
                <li>
                  <strong>قيمة السكراب وموقع المركبة:</strong> إذا كان الضرر
                  كبيرًا أو كانت القطع الصالحة محدودة، تؤخذ قيمة السكراب
                  بعين الاعتبار. كما ننظر إلى موقع السيارة وطريقة الوصول
                  إليها عند ترتيب السطحة، خصوصًا إذا كانت في موقف ضيق أو
                  موقع يحتاج تنسيقًا مسبقًا.
                </li>
              </ul>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-700">
                بعد الاطلاع على المعلومات والمعاينة عند الحاجة، نقدم لك أعلى
                سعر كاش نقدر نعطيه للسيارة بحسب حالتها الفعلية. السعر النهائي
                يتحدد بعد المعاينة والاتفاق بيننا، وليس هناك رقم موحد أو سعر
                مضمون قبل معرفة تفاصيلها. أرسل صورًا خارجية وداخلية وصورة
                للضرر، مع الموديل والحي، لتحصل على تقييم أوضح.
              </p>
            </section>

            <section className="border-t border-slate-100 pt-8">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4">
                خطوات البيع في 5 خطوات
              </h2>
              <ol className="list-decimal space-y-4 pr-6 text-sm sm:text-base leading-relaxed text-slate-700">
                <li>
                  <strong>أرسل صور السيارة وبياناتها:</strong> تواصل معنا عبر
                  واتساب على 0562117196 وأرسل صورًا من أكثر من جهة. اكتب
                  الماركة والموديل وسنة الصنع ووصف الضرر، وحدد موقع السيارة
                  أو الحي في مكة، واذكر إن كانت تتحرك أو تحتاج إلى سطحة.
                </li>
                <li>
                  <strong>استلم التقييم والسعر المقترح:</strong> نراجع الصور
                  والتفاصيل ونعود إليك بالتقييم والعرض المبدئي. إذا احتجنا
                  معلومات إضافية أو معاينة للتأكد من حالة السيارة، نوضح لك
                  ذلك قبل اعتماد السعر النهائي.
                </li>
                <li>
                  <strong>اتفق على التفاصيل وموعد السحب:</strong> بعد مراجعة
                  العرض، نسجل ما تم الاتفاق عليه بشأن السعر والدفع والإجراءات
                  وموقع الاستلام. إذا وافقت، ننسق معك موعدًا مناسبًا لوصول
                  السطحة ونرتب أي احتياج للوصول إلى الموقع.
                </li>
                <li>
                  <strong>استلام السيارة والدفع كاش:</strong> نصل إلى موقعك
                  بسطحة مجانية ونسحب السيارة بعد التحقق من تفاصيل الاتفاق
                  وإكمال متطلبات البيع ونقل الملكية. تستلم المبلغ كاش عند
                  إتمام البيع حسب ما اتفقنا عليه، من دون الحاجة إلى قيادة
                  السيارة أو نقلها بنفسك.
                </li>
                <li>
                  <strong>إسقاط اللوحات عند الحاجة:</strong> بعد الشراء
                  نستكمل الإجراءات المناسبة لحالة المركبة، ومنها إسقاط
                  اللوحات عبر أبشر عند الحاجة. لمعرفة تفاصيل الإجراء، اقرأ
                  عن{" "}
                  <Link
                    href="/isqat-lohat"
                    className="text-[#0284C7] underline font-semibold"
                  >
                    إسقاط لوحات السيارات التالفة
                  </Link>{" "}
                  وما يتعلق بإتمامه رسميًا.
                </li>
              </ol>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-700">
                جهز معلومات المركبة والمستندات اللازمة بحسب وضعها، واطلب
                توضيح أي خطوة غير واضحة قبل موعد السحب. وإذا كان للسيارة أكثر
                من مالك أو وضع خاص، أخبرنا عند التواصل حتى نوضح لك ما يلزم
                قبل إتمام البيع. لا تسلم المركبة إلا بعد الاتفاق على تفاصيل
                الدفع والإجراءات.
              </p>
            </section>

            <section className="border-t border-slate-100 pt-8">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4">
                إسقاط اللوحات بعد البيع
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-700">
                بعد إتمام البيع، يجب إنهاء الإجراءات الرسمية المتعلقة بنقل
                المركبة وإسقاط لوحاتها حتى تخرج من سجل البائع وتُخلى مسؤوليته.
                نتولى متابعة الإجراء عبر أبشر بحسب المتطلبات المنطبقة، ونوضح
                لك ما يلزم لإكماله. اقرأ عن{" "}
                <Link
                  href="/isqat-lohat"
                  className="text-[#0284C7] underline font-semibold"
                >
                  إسقاط لوحات السيارة في مكة
                </Link>{" "}
                لمعرفة مزيد من التفاصيل حول الخطوات النظامية.
              </p>
            </section>

            <section className="border-t border-slate-100 pt-8">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4">
                هل تشترون السيارات في جدة والطائف أيضًا؟
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-700">
                نعم، نقدم خدمة شراء السيارات المصدومة والمتعطلة في جدة
                والطائف أيضًا، وننسق تقييم المركبة وسحبها من موقعها. للتفاصيل
                عن{" "}
                <Link
                  href="/jeddah"
                  className="text-[#0284C7] underline font-semibold"
                >
                  شراء سيارات مصدومة في جدة
                </Link>{" "}
                أو الخدمة{" "}
                <Link
                  href="/taif"
                  className="text-[#0284C7] underline font-semibold"
                >
                  في الطائف
                </Link>
                ، أرسل صور السيارة وموقعها لبدء التقييم.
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
                جاهز تبيع سيارتك في مكة؟
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-300 leading-relaxed">
                أرسل صور سيارتك عبر واتساب على {PHONE_DISPLAY} لنقيّم حالتها
                ونقدم لك أعلى سعر كاش ممكن مع سطحة مجانية من موقعك.
              </p>
              <Link
                href="/makkah"
                className="mt-3 inline-block text-sm font-semibold text-sky-300 underline hover:text-white"
              >
                شراء سيارات مصدومة في مكة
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
