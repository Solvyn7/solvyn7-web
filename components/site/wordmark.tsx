import Image from "next/image";
import Link from "next/link";
import darkWordmark from "../../sample/solvyn7-dark.jpeg";
import lightWordmark from "../../sample/solvyn7-light.jpeg";

const imageClass =
  "absolute top-1/2 left-1/2 w-31 max-w-none -translate-x-1/2 -translate-y-1/2 sm:w-36";

export function Wordmark() {
  return (
    <Link
      href="/"
      aria-label="SOLVYN7 home"
      className="inline-flex min-h-11 w-fit shrink-0 items-center rounded-control"
    >
      <span
        aria-hidden="true"
        className="relative block h-8 w-24 overflow-hidden sm:w-30"
      >
        <Image
          src={lightWordmark}
          alt=""
          sizes="(min-width: 640px) 144px, 124px"
          className={`site-wordmark-light ${imageClass}`}
        />
        <Image
          src={darkWordmark}
          alt=""
          sizes="(min-width: 640px) 144px, 124px"
          className={`site-wordmark-dark ${imageClass}`}
        />
      </span>
    </Link>
  );
}
