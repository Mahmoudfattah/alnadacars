const WHATSAPP_NUMBER = "966562117196";

const PAGE_LABELS: Record<string, string> = {
  "/": "الرئيسية",
  "/jeddah": "جدة",
  "/makkah": "مكة",
  "/taif": "الطائف",
  "/isqat-lohat": "إسقاط اللوحات",
  "/scrap-car-brands": "ماركات السيارات",
  "/broken-engine-cars": "السيارات المتعطلة",
  "/blog": "المدونة",
  "/blog/sell-scrap-old-cars": "دليل سيارات السكراب",
  "/blog/sell-broken-car-from-home": "دليل البيع من المنزل",
  "/blog/sell-damaged-car-taif": "دليل سيارات الطائف",
  "/blog/sell-damaged-car-makkah": "دليل سيارات مكة",
  "/blog/scrap-car-brands-value": "دليل ماركات السكراب",
  "/blog/buy-damaged-cars": "دليل شراء السيارات المصدومة",
  "/blog/tashleeh-taif": "دليل شراء تشليح الطائف",
  "/blog/tashleeh-makkah": "دليل شراء تشليح مكة",
  "/blog/tashleeh-jeddah": "دليل شراء تشليح جدة",
  "/blog/buy-broken-cars": "دليل شراء السيارات المتعطلة",
  "/blog/buy-scrap-cars": "دليل شراء السيارات السكراب",
};

function getPageLabel(pathname: string, pageTitle = "") {
  const normalizedPath = pathname.replace(/\/+$/, "") || "/";
  const knownLabel = PAGE_LABELS[normalizedPath];

  if (knownLabel) return knownLabel;

  const titleLabel = pageTitle
    .split("|")[0]
    .split("—")[0]
    .trim()
    .slice(0, 32);

  return titleLabel || "الصفحة";
}

export function appendWhatsAppSourceMarker(
  href: string,
  pathname: string,
  pageTitle = "",
) {
  const url = new URL(href);
  if (url.hostname !== "wa.me" || url.pathname !== `/${WHATSAPP_NUMBER}`) {
    return href;
  }

  const message =
    url.searchParams.get("text") ||
    "السلام عليكم، عندي سيارة أبغى أبيعها. النوع والموديل: ... الحالة: ... المدينة: ...";
  const messageWithoutMarker = message
    .replace(/\s*\[المصدر:\s*[^\]]+\]\s*$/u, "")
    .trimEnd();

  url.searchParams.set(
    "text",
    `${messageWithoutMarker} [المصدر: ${getPageLabel(pathname, pageTitle)}]`,
  );
  return url.toString();
}

export function getPrefilledWhatsAppUrl(
  pathname: string,
  options: {
    pageTitle?: string;
    carModel?: string;
    condition?: string;
    city?: string;
    additionalDetails?: string;
  } = {},
) {
  const pageLabel = getPageLabel(pathname, options.pageTitle);
  const message =
    `السلام عليكم، عندي سيارة أبغى أبيعها. النوع والموديل: ${options.carModel || "..."} الحالة: ${options.condition || "..."} المدينة: ${options.city || "..."} [المصدر: ${pageLabel}]` +
    (options.additionalDetails ? `\n\n${options.additionalDetails}` : "");

  return `https://wa.me/${WHATSAPP_NUMBER}?${new URLSearchParams({ text: message })}`;
}
