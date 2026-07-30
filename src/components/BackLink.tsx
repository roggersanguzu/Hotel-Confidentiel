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
    const previousPath = sessionStorage.getItem("hlc-previous-path");
    const internalPreviousPage = Boolean(previousPath && previousPath !== window.location.pathname);
    if (internalPreviousPage && window.history.length > 1) router.back();
    else router.replace(fallback);
  }
  return <Link href={fallback} className={className} onClick={goBack}><ArrowLeft />{children}</Link>;
}
