"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";

export function BackNavigationEnhancer() {
  const router = useRouter();
  const pathname = usePathname();
  useEffect(() => {
    const current = sessionStorage.getItem("hlc-current-path");
    if (current && current !== pathname) sessionStorage.setItem("hlc-previous-path", current);
    sessionStorage.setItem("hlc-current-path", pathname);
  }, [pathname]);
  useEffect(() => {
    function handleBackLink(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const target = event.target as Element | null;
      const link = target?.closest("a");
      if (!link?.querySelector(".lucide-arrow-left")) return;
      const fallback = link.getAttribute("href");
      if (!fallback || fallback.startsWith("http") || fallback.startsWith("mailto:") || fallback.startsWith("tel:")) return;
      event.preventDefault();
      const previousPath = sessionStorage.getItem("hlc-previous-path");
      const internalPreviousPage = Boolean(previousPath && previousPath !== window.location.pathname);
      if (internalPreviousPage && window.history.length > 1) router.back();
      else router.replace(fallback);
    }
    document.addEventListener("click", handleBackLink);
    return () => document.removeEventListener("click", handleBackLink);
  }, [router]);
  return null;
}
