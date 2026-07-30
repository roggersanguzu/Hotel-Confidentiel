import { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export function BackLink({ fallback, children, className }: { fallback: string; children: ReactNode; className?: string }) {
  return <Link href={fallback} className={className}><ArrowLeft />{children}</Link>;
}
