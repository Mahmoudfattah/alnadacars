"use client";

import { useEffect } from "react";
import { appendWhatsAppSourceMarker } from "../../lib/whatsapp";

function isSiteWhatsAppLink(anchor: HTMLAnchorElement) {
  return (
    anchor.hostname === "wa.me" && anchor.pathname === "/966562117196"
  );
}

export default function WhatsAppLinkManager() {
  useEffect(() => {
    const updateAnchor = (anchor: HTMLAnchorElement) => {
      if (!isSiteWhatsAppLink(anchor)) return;

      const url = appendWhatsAppSourceMarker(
        anchor.href,
        window.location.pathname,
        document.title,
      );

      if (anchor.href !== url) anchor.href = url;
    };

    const updateAnchors = (node: ParentNode) => {
      if (node instanceof HTMLAnchorElement) updateAnchor(node);
      node
        .querySelectorAll<HTMLAnchorElement>('a[href*="wa.me/966562117196"]')
        .forEach(updateAnchor);
    };

    updateAnchors(document);

    const handleClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;

      const anchor = event.target.closest("a");
      if (anchor instanceof HTMLAnchorElement) updateAnchor(anchor);
    };

    document.addEventListener("click", handleClick, true);

    const observer = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        if (
          mutation.type === "attributes" &&
          mutation.target instanceof HTMLAnchorElement
        ) {
          updateAnchor(mutation.target);
        }

        mutation.addedNodes.forEach((node) => {
          if (node instanceof HTMLElement) updateAnchors(node);
        });
      }
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["href"],
      childList: true,
      subtree: true,
    });

    return () => {
      document.removeEventListener("click", handleClick, true);
      observer.disconnect();
    };
  }, []);

  return null;
}
