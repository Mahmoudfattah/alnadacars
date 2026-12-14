"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, Phone, MessageCircle } from "lucide-react";
import WhatsAppLink from "./WhatsAppLink";

const NAV_LINKS = [
  { label: "من نحن", href: "/#about" },
  { label: "كيف تعمل الخدمة", href: "/#how-it-works" },
  { label: "إسقاط اللوحات", href: "/isqat-lohat" },
  { label: "المدونة", href: "/blog" },
  { label: "الأسئلة الشائعة", href: "/#faq" },
];

const MOBILE_EXTRA_LINKS = [
  { label: "فرع جدة", href: "/jeddah" },
  { label: "فرع مكة المكرمة", href: "/makkah" },
  { label: "فرع الطائف", href: "/taif" },
  { label: "شراء سيارات سكراب وقديمة", href: "/blog/sell-scrap-old-cars" },
  {
    label: "بيع السيارة من أمام المنزل",
    href: "/blog/sell-broken-car-from-home",
  },
];

const PHONE_DISPLAY = "0562117196";
const PHONE_TEL = "+966562117196";
const WHATSAPP_URL =
  "https://wa.me/966562117196?text=" +
  encodeURIComponent(
    "السلام عليكم، أرغب في تقييم وبيع سيارتي المصدومة أو التشليح",
  );

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-2 sm:px-4" dir="rtl">
      <div className="relative mx-auto mt-1.5 max-w-7xl">
        <div className="nav-glass pointer-events-none absolute inset-0 -z-10 rounded-[14px] bg-white/90 backdrop-blur-md" />
        <div className="nav-border pointer-events-none absolute inset-0 -z-10 rounded-[14px] border border-(--color-border) shadow-xs" />

        <div className="mx-auto flex items-center justify-between px-4 py-2.5 md:grid md:grid-cols-[1fr_auto_1fr] md:px-6 md:py-3 min-[940px]:px-10">
          {/* Logo */}
          <div className="flex justify-start">
            <Link
              href="/"
              onClick={() => setIsOpen(false)}
              aria-label="بيعها كاش - الصفحة الرئيسية"
              className="logo flex shrink-0 items-center gap-2"
            >
              <Image
                src="/logocut.webp"
                alt="بيعها كاش - شراء السيارات المصدومة والتشليح في جدة ومكة والطائف"
                width={100}
                height={100}
                priority
                className="h-12 w-12 object-contain md:h-14 md:w-14 min-[940px]:h-16 min-[940px]:w-16"
              />
              <span className="hidden font-bold text-(--color-cta) sm:block md:text-sm min-[940px]:text-base">
                بيعها كاش — شراء السيارات المصدومة
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav
            aria-label="التنقل الرئيسي"
            className="hidden items-center justify-center gap-4 md:flex min-[940px]:gap-6"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="nav whitespace-nowrap text-sm font-medium text-(--color-ink) transition-colors hover:text-(--color-primary) min-[940px]:text-[15px]"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden justify-end md:flex">
            <WhatsAppLink
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn inline-flex shrink-0 items-center gap-2 rounded-(--radius-pill) bg-(--color-cta) px-4 py-2 text-xs font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-(--color-cta-hover) hover:shadow-md min-[940px]:px-6 min-[940px]:py-2.5 min-[940px]:text-sm"
            >
              تواصل معنا
            </WhatsAppLink>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label={isOpen ? "إغلاق القائمة" : "فتح القائمة"}
            aria-expanded={isOpen}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-(--color-ink) transition-colors hover:bg-slate-50 md:hidden cursor-pointer"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {isOpen && (
          <div className="border-t border-slate-200/80 bg-white/95 px-4 pb-5 pt-3 rounded-b-[14px] shadow-xl md:hidden">
            <nav aria-label="قائمة الجوال" className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="rounded-xl px-3 py-2.5 text-sm font-bold text-slate-800 hover:bg-sky-50 hover:text-[#0284C7] transition-colors"
                >
                  {link.label}
                </Link>
              ))}

              <div className="my-2 border-t border-slate-100 pt-2">
                <p className="px-3 pb-1.5 text-[11px] font-bold text-slate-400">
                  الفروع والمقالات
                </p>
                <div className="grid grid-cols-1 gap-1">
                  {MOBILE_EXTRA_LINKS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className="rounded-xl px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50 hover:text-[#0284C7] transition-colors"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            </nav>

            {/* Direct Mobile CTAs */}
            <div className="mt-3 grid grid-cols-2 gap-2.5 border-t border-slate-100 pt-3">
              <a
                href={`tel:${PHONE_TEL}`}
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center gap-2 rounded-xl bg-slate-900 py-2.5 text-xs font-bold text-white"
              >
                <Phone size={15} className="text-sky-400" />
                <span dir="ltr">{PHONE_DISPLAY}</span>
              </a>
              <WhatsAppLink
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center gap-2 rounded-xl bg-[#16a34a] py-2.5 text-xs font-bold text-white"
              >
                <MessageCircle size={15} />
                <span>واتساب فوري</span>
              </WhatsAppLink>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
