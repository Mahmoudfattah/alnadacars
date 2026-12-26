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
    encodeURIComponent("السلام عليكم، أرغب في بيع سيارتي المصدومة في الطائف"),
  "/blog/sell-damaged-car-taif",
);

export const metadata: Metadata = {
  title: "بيع سيارتك المصدومة في الطائف — شراء فوري كاش وسحب من موقعك | 0562117196",
  description:
    "هل تريد بيع سيارتك المصدومة أو المتعطلة في الطائف؟ نحن نشتريها منك كاش فورًا ونسحبها من موقعك — تعرف على الخطوات وكيف يتم تحديد السعر وإسقاط اللوحات. واتساب: 0562117196",
  alternates: {
    canonical: "https://ba3hacash.com/blog/sell-damaged-car-taif",
  },
  openGraph: {
    title: "بيع سيارتك المصدومة في الطائف — شراء فوري كاش وسحب من موقعك | 0562117196",
    description:
      "هل تريد بيع سيارتك المصدومة أو المتعطلة في الطائف؟ نحن نشتريها منك كاش فورًا ونسحبها من موقعك — تعرف على الخطوات وكيف يتم تحديد السعر وإسقاط اللوحات. واتساب: 0562117196",
    url: "https://ba3hacash.com/blog/sell-damaged-car-taif",
    siteName: "بيعها كاش لشراء السيارات المصدومة والتشليح",
    locale: "ar_SA",
    type: "article",
  },
};

const FAQS = [
  {
    question: "سيارتي متعطلة وما تتحرك، هل تشترونها؟",
    answer:
      "نعم، نشتري السيارات المتعطلة والمصدومة في الطائف بأي حالة، ونسحبها من موقعك — راسلنا واتساب على 0562117196 بصور السيارة.",
  },
  {
    question: "كم تستغرق عملية البيع؟",
    answer:
      "بعد إرسال الصور والتقييم والاتفاق على السعر، تتم عملية الشراء والسحب غالبًا في نفس اليوم داخل الطائف.",
  },
  {
    question: "هل لازم أسقط اللوحات بنفسي؟",
    answer:
      "لا، نتولى إجراءات إسقاط اللوحات عبر أبشر بعد الشراء حتى تخرج السيارة من سجلك رسميًا.",
  },
  {
    question: "تشترون جميع أنواع السيارات؟",
    answer:
      "نعم، نشتري جميع الماركات والموديلات — المصدومة والمتعطلة والقديمة والسكراب — في الطائف وجدة ومكة.",
  },
];

export default function SellDamagedCarTaifArticle() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": "https://ba3hacash.com/blog/sell-damaged-car-taif#article",
        headline: "بيع سيارتك المصدومة في الطائف: الخطوات والسعر",
        description: metadata.description,
        datePublished: "2026-12-06T10:00:00+03:00",
        dateModified: "2026-12-06T10:00:00+03:00",
        author: {
          "@type": "Organization",
          name: "بيعها كاش لشراء السيارات المصدومة والتشليح",
          url: "https://ba3hacash.com",
        },
        publisher: {
          "@id": "https://ba3hacash.com/#autodealer",
        },
        mainEntityOfPage: "https://ba3hacash.com/blog/sell-damaged-car-taif",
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
            name: "بيع سيارتك المصدومة في الطائف: الخطوات والسعر",
            item: "https://ba3hacash.com/blog/sell-damaged-car-taif",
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
            بيع سيارتك المصدومة في الطائف
          </span>
        </nav>
      </div>

      <article className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
        <div className="rounded-3xl bg-white border border-slate-200/80 p-6 sm:p-10 lg:p-14 shadow-[0_12px_40px_rgba(15,23,42,0.06)]">
          <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm font-bold text-[#0284C7] mb-5">
            <span className="inline-flex items-center gap-2 rounded-full bg-sky-50 border border-sky-200 px-4 py-1.5">
              <BookOpen className="w-4 h-4" />
              <span>دليل بيع السيارات المصدومة في الطائف</span>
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
            بيع سيارتك المصدومة في الطائف: الخطوات والسعر
          </h1>

          <div className="mt-5 space-y-4 text-base sm:text-lg leading-relaxed text-slate-600 max-w-4xl">
            <p>
              عندك سيارة مصدومة أو متعطلة في الطائف وتبي تبيعها؟ نحن نشتري
              السيارات من ملاكها مباشرة وندفع قيمتها كاش، سواء كانت السيارة أمام
              البيت أو في ورشة أو في موقع حادث. إذا كنت تبحث عن{" "}
              <strong>سيارات مصدومة للبيع في الطائف</strong> فربما يكون قصدك
              الحقيقي أنك تريد بيع سيارتك المتضررة، لا شراء سيارة أخرى. لهذا
              نوفر لك طريقة واضحة تبدأ بتقييم السيارة وتنتهي باستلامها من موقعك.
              تعرّف على{" "}
              <Link
                href="/taif"
                className="text-[#0284C7] underline font-semibold"
              >
                بيع سيارتك المصدومة في الطائف
              </Link>{" "}
              وكيف تجهز المعلومات اللازمة قبل الاتفاق.
              للتشليح والسكراب، اطّلع على{" "}
              <Link
                href="/blog/tashleeh-taif"
                className="text-[#0284C7] underline font-semibold"
              >
                شراء سيارات تشليح في الطائف
              </Link>
              .
            </p>
            <p>
              لا تحتاج إلى إصلاح السيارة أو نقلها بنفسك إلى عدة معارض كي تعرف
                قيمتها. أرسل صورًا واضحة ومعلوماتها الأساسية، ونتحدث معك عن
                حالتها وموقعها ونوضح السعر المقترح قبل تحديد موعد السحب. خذ
                وقتك في مراجعة العرض، واسأل عن كل خطوة تشملها المعاملة قبل
                الموافقة؛ البيع يتم بعد اتفاق الطرفين على السعر والإجراءات.
            </p>
          </div>

          <div className="mt-10 space-y-10">
            <section className="border-t border-slate-100 pt-8">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4">
                مين يشتري سيارتك المصدومة في الطائف؟
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-700">
                نحن نشتري السيارات المصدومة والمتعطلة والمتضررة بالكامل، وكذلك
                السيارات القديمة أو التي لم تعد مناسبة للاستخدام، من أصحابها في
                الطائف. نستقبل مختلف الماركات والموديلات، ولا يشترط أن تكون
                السيارة قابلة للقيادة؛ نقدر حالتها كما هي ونرتب سحبها من الموقع
                بعد موافقتك على السعر. إذا كنت تقارن خيارات البيع، يمكنك
                الاطلاع على خدمة{" "}
                <Link
                  href="/taif"
                  className="text-[#0284C7] underline font-semibold"
                >
                  شراء سيارات مصدومة
                </Link>{" "}
                في الطائف والتواصل مباشرة لإرسال بيانات مركبتك.
              </p>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-700">
                نشتري السيارة بصرف النظر عن نوع الضرر، سواء كان الضرر في
                الهيكل بعد حادث، أو بسبب عطل ميكانيكي يمنعها من الحركة، أو
                تلفًا يجعل إصلاحها غير مناسب لك. اشرح لنا وضعها بوضوح وأرسل
                صورًا حديثة، فالمعلومات الدقيقة تساعد على تقييم أقرب إلى
                حالتها الفعلية وتجنب اختلاف التوقعات عند المعاينة.
              </p>
            </section>

            <section className="border-t border-slate-100 pt-8">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4">
                كيف يتم تحديد سعر سيارتك؟
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-700">
                لا يوجد سعر واحد ينطبق على كل السيارات؛ فمركبتان من الموديل
                نفسه قد تختلفان كثيرًا بحسب الضرر والقطع المتبقية. نراجع
                المعلومات والصور أولًا، وقد نحتاج إلى معاينة السيارة لتأكيد
                حالتها قبل تثبيت السعر النهائي. يعتمد التقييم عادةً على عدة
                عوامل:
              </p>
              <ul className="mt-4 list-disc space-y-4 pr-6 text-sm sm:text-base leading-relaxed text-slate-700">
                <li>
                  <strong>حالة السيارة:</strong> نأخذ في الحسبان إن كانت
                  مصدومة أو متعطلة أو تالفة بالكامل، ومكان الضرر ومداه. صور
                  الجهات المختلفة ومناطق الصدمة تساعد على تكوين صورة أوضح، مع
                  ذكر أي أضرار مخفية تعرفها.
                </li>
                <li>
                  <strong>الموديل وسنة الصنع:</strong> تساعد بيانات الصانع
                  والطراز وسنة السيارة على معرفة فئتها وتوفر قطعها. أرسل
                  المعلومات كما تظهر في الاستمارة إن أمكن، وأخبرنا إذا كانت
                  السيارة معدلة أو ينقصها جزء من تجهيزاتها.
                </li>
                <li>
                  <strong>حالة المحرك والقير:</strong> وضّح إن كان المحرك
                  يعمل، وإن كان ناقل الحركة سليمًا أو يحتاج إلى إصلاح. إذا
                  تعذر تشغيل السيارة، فلا تحاول قيادتها؛ اذكر ذلك لنرتب سحبها
                  بالطريقة المناسبة.
                </li>
                <li>
                  <strong>قيمة القطع الصالحة:</strong> الأجزاء التي ما زالت
                  قابلة للاستخدام، مثل بعض أجزاء الهيكل أو المقصورة أو
                  المكونات الميكانيكية، تدخل ضمن التقييم بحسب سلامتها
                  وإمكانية الاستفادة منها.
                </li>
                <li>
                  <strong>قيمة السكراب:</strong> إذا كان الضرر واسعًا أو لم
                  تعد هناك قطع صالحة كثيرة، تُراعى قيمة المواد القابلة
                  للاستفادة منها. كما يؤخذ موقع السيارة وظروف الوصول إليها
                  بعين الاعتبار عند تنسيق السحب.
                </li>
              </ul>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-700">
                بعد مراجعة الصور والبيانات نوضح لك التقييم والسعر المقترح،
                ويظل السعر النهائي مرتبطًا بحالة المركبة الفعلية والاتفاق
                الصريح بيننا. لا نعتمد رقمًا ثابتًا مسبقًا ولا نعد بسعر محدد
                قبل معرفة التفاصيل. أرسل صورًا من الخارج والداخل، وصورة
                للضرر إن وجد، واكتب الموديل والحي لتسهيل التقييم.
              </p>
            </section>

            <section className="border-t border-slate-100 pt-8">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4">
                خطوات بيع سيارتك المصدومة في الطائف
              </h2>
              <ol className="list-decimal space-y-4 pr-6 text-sm sm:text-base leading-relaxed text-slate-700">
                <li>
                  <strong>راسلنا واتساب:</strong> أرسل إلى 0562117196 صور
                  السيارة من أكثر من جهة، واذكر نوعها وموديلها وسنة صنعها
                  ووصفًا موجزًا للضرر. أرسل موقعها أو اسم الحي في الطائف أيضًا،
                  وبيّن إذا كانت تتحرك أو تحتاج إلى سطحة.
                </li>
                <li>
                  <strong>استلم التقييم والسعر:</strong> نراجع ما أرسلته
                  ونسألك عن أي تفاصيل ناقصة، ثم نوضح لك التقييم والسعر
                  المقترح. إذا احتجنا لمعاينة قبل تأكيد السعر، نرتب ذلك معك
                  ونشرح لك الأمر بدل إعطائك وعدًا غير مبني على حالة السيارة.
                </li>
                <li>
                  <strong>اتفق على التفاصيل:</strong> إذا ناسبك العرض، ننسق
                  موعدًا وموقعًا مناسبين لاستلام السيارة. تأكد من وضوح السعر
                  المتفق عليه وطريقة الدفع والإجراءات المطلوبة قبل حضور
                  السطحة، وأبلغنا مسبقًا بأي ظرف خاص للدخول إلى الموقع.
                </li>
                <li>
                  <strong>استلام السيارة والمبلغ:</strong> يصل فريق السحب إلى
                  موقعك في الموعد المتفق عليه. بعد تأكيد البيانات وإتمام
                  متطلبات البيع ونقل الملكية، تستلم المبلغ كاش بحسب ما تم
                  الاتفاق عليه، ثم تُسحب السيارة من موقعك دون أن تحتاج إلى
                  قيادتها أو نقلها بنفسك.
                </li>
                <li>
                  <strong>إسقاط اللوحات عند الحاجة:</strong> بعد الشراء
                  نستكمل الإجراءات النظامية المناسبة لحالة المركبة، ومنها
                  إسقاط اللوحات عبر أبشر عند الحاجة. يمكنك قراءة التفاصيل عن{" "}
                  <Link
                    href="/isqat-lohat"
                    className="text-[#0284C7] underline font-semibold"
                  >
                    إسقاط لوحات السيارات التالفة
                  </Link>{" "}
                  ومعرفة ما يرتبط بإخلاء المسؤولية وإتمام الإجراء.
                </li>
              </ol>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-700">
                جهّز بيانات المركبة والمستندات المطلوبة بحسب وضعها، ولا تسلّم
                السيارة أو مستنداتها قبل أن تتأكد من تفاصيل الاتفاق. إذا كان
                هناك أكثر من مالك أو كانت للسيارة حالة خاصة، اذكر ذلك عند
                التواصل حتى نوضح لك ما يلزم قبل موعد الاستلام.
              </p>
            </section>

            <section className="border-t border-slate-100 pt-8">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4">
                إسقاط اللوحات بعد البيع
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-700">
                بعد بيع السيارة، من المهم إكمال الإجراءات الرسمية المرتبطة
                بنقلها وإسقاط لوحاتها حتى لا تبقى مسؤوليتها على المالك السابق.
                نتولى متابعة إجراء الإسقاط عبر أبشر بحسب المتطلبات المنطبقة،
                ونوضح لك ما يلزم لإتمامه. اقرأ عن{" "}
                <Link
                  href="/isqat-lohat"
                  className="text-[#0284C7] underline font-semibold"
                >
                  إسقاط لوحات السيارة في الطائف
                </Link>{" "}
                لمعرفة مزيد من التفاصيل حول الخطوات النظامية.
              </p>
            </section>

            <section className="border-t border-slate-100 pt-8">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4">
                هل تشترون السيارات في مكة وجدة أيضًا؟
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-700">
                نعم، نقدم خدمة شراء السيارات المصدومة والمتعطلة في جدة ومكة
                أيضًا، مع تقييم السيارة والتنسيق على السحب من موقعها. للتفاصيل
                عن{" "}
                <Link
                  href="/jeddah"
                  className="text-[#0284C7] underline font-semibold"
                >
                  شراء سيارات مصدومة في جدة
                </Link>{" "}
                أو الخدمة{" "}
                <Link
                  href="/makkah"
                  className="text-[#0284C7] underline font-semibold"
                >
                  في مكة
                </Link>
                ، أرسل موقع السيارة وصورها لتحديد الخطوة المناسبة.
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
                جاهز تبيع سيارتك؟
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-300 leading-relaxed">
                أرسل صور سيارتك وموقعها عبر واتساب على {PHONE_DISPLAY} لنراجع
                حالتها ونتفق معك على الخطوات والسعر.
              </p>
              <Link
                href="/taif"
                className="mt-3 inline-block text-sm font-semibold text-sky-300 underline hover:text-white"
              >
                بيع سيارتك المصدومة في الطائف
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
