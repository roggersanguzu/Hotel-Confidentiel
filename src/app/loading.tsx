import Image from "next/image";

export default function Loading() {
  return <div className="app-loader" role="status" aria-label="Loading Hotel Le' Confidentiel">
    <div><Image src="/images/brand/logo.png" alt="" width={180} height={100} loading="eager" fetchPriority="high" /><span /><p>Preparing your experience</p></div>
  </div>;
}
