"use client";

import { MouseEvent, ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

export function BackLink({ fallback, children, className }: { fallback: string; children: ReactNode; className?: string }) {
  const router = useRouter();
  function goBack(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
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
  return <Link href={fallback} className={className} onClick={goBack}><ArrowLeft />{children}</Link>;
}
