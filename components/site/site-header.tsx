import {
  DesktopNavigation,
  MobileNavigation,
  StartProjectLink,
} from "./navigation";
import { ThemeSwitch } from "./theme-switch";
import { Wordmark } from "./wordmark";

export function SiteHeader() {
  return (
    <header className="relative border-b border-border">
      <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-2 px-gutter">
        <Wordmark />
        <DesktopNavigation />
        <div className="flex shrink-0 items-center gap-2">
          <ThemeSwitch />
          <div className="hidden lg:block">
            <StartProjectLink />
          </div>
          <MobileNavigation />
        </div>
      </div>
    </header>
  );
}
