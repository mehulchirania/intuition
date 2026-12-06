import Image from "next/image";
import Link from "next/link";

export function Logo({ light = false, className = "h-11 w-auto" }: { light?: boolean; className?: string }) {
  return (
    <Link href="/" aria-label="inTuition by Shubham Shyam, home" className="inline-flex shrink-0">
      <Image
        src={light ? "/images/brand/logo-white.png" : "/images/brand/logo.png"}
        alt="inTuition by Shubham Shyam"
        width={862}
        height={558}
        priority
        className={className}
      />
    </Link>
  );
}
