import Image from "next/image";

export function WorkupArtwork({
  sizes,
  oppositeTheme = false,
}: {
  sizes: string;
  oppositeTheme?: boolean;
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-border shadow-sm">
      <Image
        className={
          (oppositeTheme ? "workup-dark-theme" : "workup-light-theme") +
          " h-auto w-full"
        }
        src="/workup-case-study/workup-main-light.png"
        alt="Workup freelance lead inbox in light mode"
        width={1920}
        height={948}
        sizes={sizes}
      />
      <Image
        className={
          (oppositeTheme ? "workup-light-theme" : "workup-dark-theme") +
          " h-auto w-full"
        }
        src="/workup-case-study/workup-main-dark.png"
        alt="Workup freelance lead inbox in dark mode"
        width={1920}
        height={948}
        sizes={sizes}
      />
    </div>
  );
}

export function WorkupLogo() {
  return (
    <span aria-hidden="true" className="inline-block w-8 shrink-0">
      <Image
        className="workup-light-theme h-auto w-full"
        src="/workup-case-study/workup-white-nobg.png"
        alt=""
        width={201}
        height={215}
      />
      <Image
        className="workup-dark-theme h-auto w-full"
        src="/workup-case-study/workup-black-nobg.png"
        alt=""
        width={201}
        height={215}
      />
    </span>
  );
}
