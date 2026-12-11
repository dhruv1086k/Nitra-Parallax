"use client";
/* Hides itself if the file is missing so the warm gradient behind it still looks good. */
export default function SafeImg({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} className={className} onError={(e) => (e.currentTarget.style.opacity = "0")} />;
}
