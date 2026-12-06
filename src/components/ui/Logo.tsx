import Image from "next/image";
import Link from "next/link";
import type { MouseEventHandler } from "react";

export function Logo({
  light = false,
  className = "h-11 w-auto",
  onClick,
}: {
  light?: boolean;
  className?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
}) {
  return (
    <Link href="/" onClick={onClick} aria-label="inTuition by Shubham Shyam, home" className="relative z-10 inline-flex shrink-0">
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
