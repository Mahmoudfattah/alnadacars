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
    encodeURIComponent("السلام عليكم، أرغب في تقييم وبيع سيارتي السكراب"),
  "/blog/scrap-car-brands-value",
);

export const metadata: Metadata = {
  title:
    "أكثر ماركات السيارات السكراب طلبًا في السعودية — قيمتها وكيف تبيعها | 0562117196",
  description:
    "تويوتا، هيونداي، نيسان، كيا… أي ماركة سكراب بتجيب أعلى سعر؟ دليل مبسط لقيمة سيارتك الخردة حسب الماركة والموديل مع شراء فوري كاش وسحب مجاني من موقعك في جدة ومكة والطائف. واتساب: 0562117196",
  alternates: {
    canonical: "https://ba3hacash.com/blog/scrap-car-brands-value",
  },
  openGraph: {
    title:
      "أكثر ماركات السيارات السكراب طلبًا في السعودية — قيمتها وكيف تبيعها | 0562117196",
    description:
      "تويوتا، هيونداي، نيسان، كيا… أي ماركة سكراب بتجيب أعلى سعر؟ دليل مبسط لقيمة سيارتك الخردة حسب الماركة والموديل مع شراء فوري كاش وسحب مجاني من موقعك في جدة ومكة والطائف. واتساب: 0562117196",
    url: "https://ba3hacash.com/blog/scrap-car-brands-value",
    siteName: "بيعها كاش لشراء السيارات المصدومة والتشليح",
    locale: "ar_SA",
    type: "article",
  },
};

const FAQS = [
  {
    question: "سيارتي سكراب من ماركة نادرة، تشترونها؟",
    answer:
      "نعم، نشتري السيارات السكراب من جميع الماركات في جدة ومكة والطائف — أرسل صورها وبياناتها واتساب على 0562117196 وهنقيمها لك.",
  },
  {
    question: "هل قيمة السكراب بتختلف من ماركة للتانية؟",
    answer:
      "أيوه، لأن الطلب على قطع الغيار بيختلف من ماركة للتانية، وده غير حالة المحرك والقير والقطع الصالحة — كلها عوامل بتدخل في التقييم.",
  },
  {
    question: "تشترون سكراب باستمارة منتهية؟",
    answer:
      "نعم، نشتري السيارات السكراب سواء كانت الاستمارة سارية أو منتهية، ونتولى إجراءات إسقاط اللوحات عبر أبشر عند الحاجة.",
  },
  {
    question: "السحب من موقعي مجاني؟",
    answer:
      "نعم، السحب من موقعك مجاني في جدة ومكة والطائف بعد الاتفاق على السعر.",
  },
];

export default function ScrapCarBrandsValueArticle() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": "https://ba3hacash.com/blog/scrap-car-brands-value#article",
        headline: "أكثر ماركات السيارات السكراب طلبًا في السعودية وقيمتها",
        description: metadata.description,
        datePublished: "2026-12-08T10:00:00+03:00",
        dateModified: "2026-12-08T10:00:00+03:00",
        author: {
          "@type": "Organization",
          name: "بيعها كاش لشراء السيارات المصدومة والتشليح",
          url: "https://ba3hacash.com",
        },
        publisher: {
          "@id": "https://ba3hacash.com/#autodealer",
        },
        mainEntityOfPage: "https://ba3hacash.com/blog/scrap-car-brands-value",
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
            name: "أكثر ماركات السيارات السكراب طلبًا في السعودية",
            item: "https://ba3hacash.com/blog/scrap-car-brands-value",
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
            ماركات السيارات السكراب وقيمتها
          </span>
        </nav>
      </div>

      <article className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
        <div className="rounded-3xl bg-white border border-slate-200/80 p-6 sm:p-10 lg:p-14 shadow-[0_12px_40px_rgba(15,23,42,0.06)]">
          <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm font-bold text-[#0284C7] mb-5">
            <span className="inline-flex items-center gap-2 rounded-full bg-sky-50 border border-sky-200 px-4 py-1.5">
              <BookOpen className="w-4 h-4" />
              <span>دليل قيمة السيارات السكراب</span>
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
            أكثر ماركات السيارات السكراب طلبًا في السعودية وقيمتها
          </h1>

          <div className="mt-5 space-y-4 text-base sm:text-lg leading-relaxed text-slate-600 max-w-4xl">
            <p>
              مو كل سيارات السكراب قيمتها واحدة؛ الماركة والموديل يفرقون لأن
              الطلب على قطع الغيار وتوفرها يختلف من سيارة لثانية. تويوتا
              وهيونداي ونيسان وكيا من الأسماء المنتشرة في طرقنا، لكن هذا لا
              يعني أن كل سيارة منها لها سعر ثابت. إذا عندك سيارة قديمة أو
              متضررة وتفكر تبيعها، معرفة العوامل التي تؤثر على قيمتها تساعدك
              تفهم التقييم وتتخذ قرارك على بينة.
            </p>
            <p>
              في هذا الدليل نوضح بصورة عامة كيف تؤثر الماركة والموديل وحالة
              القطع على قيمة السيارة السكراب، وما المعلومات التي تساعد عند
              طلب التقييم. لا يمكن تحديد سعر نهائي من اسم الماركة وحده؛
              التقييم يتغير بحسب حالة المركبة الفعلية والقطع الموجودة فيها،
              لذلك الأفضل إرسال الصور والبيانات قبل الاتفاق.
            </p>
          </div>

          <div className="mt-10 space-y-10">
            <section className="border-t border-slate-100 pt-8">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4">
                ليه الماركة بتفرق في سعر السكراب؟
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-700">
                قيمة السيارة السكراب ترتبط جزئيًا بمدى حاجة الناس لقطعها. إذا
                كانت الماركة منتشرة وكان موديلها مستخدمًا بكثرة، فقد يكون
                الطلب على بعض قطع الغيار أكبر، كما قد يسهل العثور على من
                يحتاجها. توفر القطع البديلة وتوافقها مع موديلات مختلفة يؤثران
                أيضًا؛ فبعض أجزاء المحرك أو القير قد تناسب أكثر من فئة أو سنة
                ضمن الطراز نفسه، بينما تكون قطع أخرى خاصة بموديل محدود.
              </p>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-700">
                لكن انتشار الماركة لا يكفي وحده للحكم على السيارة. سنة
                الصنع، وحالة القطع، واكتمال المركبة، ومدى الضرر كلها تغير
                الصورة. كما أن السيارة النادرة قد تكون لها قطع مطلوبة، أو قد
                يكون العثور على مشترٍ لبعض مكوناتها أصعب؛ لهذا يعتمد التقييم
                على السيارة المعروضة نفسها وليس على السمعة العامة للعلامة
                التجارية.
              </p>
            </section>

            <section className="border-t border-slate-100 pt-8">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4">
                تويوتا — الأكثر طلبًا
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-700">
                انتشار سيارات تويوتا في السعودية يجعل كثيرًا من موديلاتها
                معروفة لدى أصحاب الورش والباحثين عن قطع الغيار. لذلك قد يكون
                لبعض القطع السليمة طلب جيد، خصوصًا إذا كانت السيارة مكتملة
                نسبيًا وكانت أجزاؤها قابلة للفحص والاستفادة. وتختلف احتياجات
                السوق من موديل إلى آخر، لذا لا يعني انتشار الماركة أن كل سيارة
                منها ستُقيّم بالطريقة نفسها.
              </p>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-700">
                إذا كانت عندك تويوتا متوقفة أو متضررة، أرسل الموديل وسنة
                الصنع وصورًا واضحة للمحرك والهيكل والداخلية. نراجع حالة
                السيارة والقطع المتبقية ونوضح لك العرض المقترح قبل ترتيب
                السحب. اقرأ عن خدمة{" "}
                <Link
                  href="/scrap-car-brands"
                  className="text-[#0284C7] underline font-semibold"
                >
                  شراء سيارات سكراب
                </Link>{" "}
                ومعرفة أنواع المركبات التي يمكن تقييمها.
              </p>
            </section>

            <section className="border-t border-slate-100 pt-8">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4">
                هيونداي وكيا
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-700">
                هيونداي وكيا لهما حضور واسع في فئات السيدان والسيارات
                الرياضية متعددة الاستخدامات، وتتنوع موديلاتهما بين سنوات
                وفئات مختلفة. هذا الانتشار قد يدعم الطلب على بعض القطع
                المستخدمة، لكن حالة السيارة وموديلها المحدد يظلان عاملين
                أساسيين في التقييم. القطعة السليمة التي تناسب طرازًا شائعًا
                قد تكون أسهل للاستفادة من قطعة متضررة أو نادرة.
              </p>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-700">
                عند طلب تقييم سيارة من إحدى هاتين الماركتين، اذكر الفئة
                والموديل بدقة، ووضح إن كان المحرك والقير يعملان. وإذا كانت
                السيارة تعرضت لحادث، صور موضع الضرر وأي أجزاء ناقصة؛ هذه
                التفاصيل تساعد على تقدير القطع المتاحة بدل الاكتفاء باسم
                الماركة فقط.
              </p>
            </section>

            <section className="border-t border-slate-100 pt-8">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4">
                نيسان
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-700">
                تشتهر نيسان بوجود سيارات سيدان وبيك أب وسيارات دفع رباعي
                مستخدمة في المملكة، وقد تبقى بعض قطع الموديلات القديمة مطلوبة
                لدى أصحاب سيارات مشابهة. حالة القطعة وتوافقها مع سنة ومواصفات
                المركبة مهمة؛ فلا يكفي أن تكون السيارة من الماركة نفسها حتى
                تكون جميع القطع مناسبة أو قابلة للاستخدام.
              </p>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-700">
                أرسل اسم الطراز وسنة الصنع، وأشر إن كانت المركبة دفعًا رباعيًا
                أو بيك أب أو سيدان، ثم وضح حالتها العامة. الصور التي تبين
                المحرك والقير والهيكل تساعد على فهم ما يمكن تقييمه، حتى لو
                كانت السيارة لا تعمل أو تعرضت لضرر كبير.
              </p>
            </section>

            <section className="border-t border-slate-100 pt-8">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4">
                ماركات تانية بتتباع سكراب كويس
              </h2>
              <ul className="list-disc space-y-3 pr-6 text-sm sm:text-base leading-relaxed text-slate-700">
                <li>
                  <strong>هوندا:</strong> قد يهم الباحثين عن قطعها توفر القطع
                  السليمة لبعض الطرازات المنتشرة، ويعتمد الأمر على الموديل
                  وحالة المكونات.
                </li>
                <li>
                  <strong>فورد:</strong> تتنوع سياراتها بين السيدان والـSUV
                  والبيك أب، وقد تختلف فرص الاستفادة من قطعها بحسب الفئة
                  وسنة الصنع.
                </li>
                <li>
                  <strong>شيفروليه:</strong> بعض قطع سياراتها مطلوبة لأصحاب
                  الطرازات المشابهة، ويؤثر اكتمال المركبة وسلامة الأجزاء في
                  تقييمها.
                </li>
                <li>
                  <strong>ميتسوبيشي:</strong> يشمل التقييم سياراتها من فئات
                  متعددة، مع النظر إلى موديلها وحالة المحرك والقير والقطع
                  المتوفرة.
                </li>
              </ul>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-700">
                هذه أمثلة عامة وليست ترتيبًا ثابتًا لقيمة الماركات؛ كل سيارة
                تُقيّم حسب مواصفاتها وحالتها الفعلية.
              </p>
            </section>

            <section className="border-t border-slate-100 pt-8">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4">
                إيه غير الماركة بيحدد القيمة؟
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-700">
                عند تقدير قيمة سيارة السكراب ننظر إلى مجموعة عوامل معًا،
                وليس إلى العلامة التجارية وحدها. من المفيد توضيح سنة الصنع
                والموديل، وهل المحرك وناقل الحركة يعملان أو يحتاجان إلى
                إصلاح. نراجع كذلك القطع القابلة للاستخدام، ومدى اكتمال
                السيارة، والأضرار التي تعرضت لها أو الأجزاء غير الموجودة.
              </p>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-700">
                موقع السيارة وسهولة وصول السطحة إليها يدخلان في تنسيق عملية
                الاستلام، خصوصًا إذا كانت في موقف داخلي أو مكان يصعب الوصول
                إليه. صور السيارة من الخارج والداخل، وصورة واضحة للمحرك
                والضرر إن أمكن، تساعد على تقديم تقييم أولي أدق. لا يوجد سعر
                ثابت ينطبق على كل السيارات، ويُحدد العرض بعد مراجعة التفاصيل
                ومعاينة المركبة عند الحاجة والاتفاق بين الطرفين.
                لبيع السيارة مباشرة، يمكنك الاطلاع على{" "}
                <Link
                  href="/blog/buy-scrap-cars"
                  className="text-[#0284C7] underline font-semibold"
                >
                  شراء سيارات سكراب
                </Link>
                .
              </p>
            </section>

            <section className="border-t border-slate-100 pt-8">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4">
                خطوات بيع سيارتك السكراب معنا
              </h2>
              <ol className="list-decimal space-y-4 pr-6 text-sm sm:text-base leading-relaxed text-slate-700">
                <li>
                  <strong>أرسل الصور والبيانات:</strong> راسلنا واتساب على
                  0562117196 وأرسل صور السيارة من عدة جهات. اكتب الماركة
                  والموديل وسنة الصنع، واذكر حالة المحرك والقير والقطع
                  الناقصة وموقع السيارة.
                </li>
                <li>
                  <strong>استلم التقييم والسعر المقترح:</strong> نراجع
                  المعلومات والصور، وقد نسألك عن تفاصيل إضافية حتى نفهم حالة
                  المركبة. بعدها نوضح لك العرض المقترح، وإذا كانت المعاينة
                  مطلوبة قبل تثبيت السعر نتفق معك على ذلك.
                </li>
                <li>
                  <strong>اتفق على التفاصيل وموعد السحب:</strong> راجع
                  السعر وطريقة الدفع والإجراءات المطلوبة. إذا وافقت على
                  العرض، ننسق معك موعدًا ومكانًا مناسبين لاستلام السيارة
                  ونوضح ما يلزم لتسهيل وصول السطحة.
                </li>
                <li>
                  <strong>السحب والدفع:</strong> نرتب سحب السيارة من موقعك
                  في جدة أو مكة أو الطائف، ويكون الدفع كاش عند الاتفاق
                  وإتمام البيع بحسب التفاصيل التي تم توضيحها مسبقًا.
                </li>
                <li>
                  <strong>إسقاط اللوحات عند الحاجة:</strong> نكمل إجراءات
                  إسقاط اللوحات عبر أبشر بحسب حالة السيارة ومتطلبات المعاملة.
                  يمكنك قراءة المزيد عن{" "}
                  <Link
                    href="/isqat-lohat"
                    className="text-[#0284C7] underline font-semibold"
                  >
                    إسقاط لوحات السيارات التالفة
                  </Link>{" "}
                  والخطوات النظامية المرتبطة بها.
                </li>
              </ol>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-700">
                جهز بيانات المركبة والمستندات اللازمة بحسب وضعها، واطلب
                توضيح أي نقطة غير واضحة قبل موعد السحب. معرفة ما سيحدث في
                كل خطوة تساعدك على إتمام البيع بهدوء، والتأكد من اتفاقك على
                السعر وطريقة الدفع قبل تسليم السيارة.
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
                عندك سيارة سكراب؟
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-300 leading-relaxed">
                أرسل صور سيارتك ومعلوماتها على واتساب {PHONE_DISPLAY} لنراجع
                حالتها ونوضح لك التقييم والخطوات المناسبة.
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
              <span>أرسل صور سيارتك واتساب: {PHONE_DISPLAY}</span>
            </a>
          </section>
        </div>
      </article>
    </main>
  );
}
