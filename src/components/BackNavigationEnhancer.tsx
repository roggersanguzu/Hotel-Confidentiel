"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export function BackNavigationEnhancer() {
  const router = useRouter();
  useEffect(() => {
    function handleBackLink(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const target = event.target as Element | null;
      const link = target?.closest("a");
      if (!link?.querySelector(".lucide-arrow-left")) return;
      const fallback = link.getAttribute("href");
      if (!fallback || fallback.startsWith("http") || fallback.startsWith("mailto:") || fallback.startsWith("tel:")) return;
      event.preventDefault();
      let internalPreviousPage = false;
      try {
        internalPreviousPage = Boolean(document.referrer) && new URL(document.referrer).origin === window.location.origin;
      } catch {
        internalPreviousPage = false;
      }
      if (internalPreviousPage && window.history.length > 1) router.back();
      else router.push(fallback);
    }
    document.addEventListener("click", handleBackLink);
    return () => document.removeEventListener("click", handleBackLink);
  }, [router]);
  return null;
}
