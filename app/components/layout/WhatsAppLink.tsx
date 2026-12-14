"use client";

import type { AnchorHTMLAttributes } from "react";
import { usePathname } from "next/navigation";
import { appendWhatsAppSourceMarker } from "../../lib/whatsapp";

type WhatsAppLinkProps = Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  "href"
> & {
  href: string;
};

export default function WhatsAppLink({
  href,
  ...props
}: WhatsAppLinkProps) {
  const pathname = usePathname() || "/";

  return (
    <a
      {...props}
      href={appendWhatsAppSourceMarker(href, pathname)}
    />
  );
}
