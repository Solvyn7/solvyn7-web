import { socialChannels, type StudioSettings } from "./studio-settings";

const socialLabels = {
  linkedin: "LinkedIn",
  github: "GitHub",
  x: "X",
  youtube: "YouTube",
  discord: "Discord",
};

const defaultSocials: NonNullable<StudioSettings["socialUrls"]> = {
  linkedin: "https://www.linkedin.com/company/solvyn7",
  github: "https://github.com/Solvyn7",
  x: "https://x.com/solvyn7labs",
  youtube: "https://youtube.com/@solvyn7-123?si=ycz9IgxKiGLd9FqA",
  discord: "https://discord.gg/uJxSgYCC7",
};

export function publicHttpsUrl(value?: string) {
  if (!value) return undefined;
  try {
    const url = new URL(value);
    if (url.protocol === "https:" && !url.username && !url.password)
      return url.href;
  } catch {
    return undefined;
  }
}

export function studioSocialLinks(settings: StudioSettings) {
  const configured = settings.socialUrls;
  return socialChannels.flatMap((channel) => {
    const href =
      publicHttpsUrl(configured?.[channel]) ??
      publicHttpsUrl(defaultSocials[channel]);
    return href ? [{ channel, href, label: socialLabels[channel] }] : [];
  });
}

export function googleCalendarBooking(value?: string, embed = false) {
  const href = publicHttpsUrl(value);
  if (!href) return undefined;
  const url = new URL(href);
  if (url.port) return undefined;

  if (
    !embed &&
    url.hostname === "calendar.app.google" &&
    /^\/[\w-]+\/?$/.test(url.pathname)
  )
    return href;
  if (
    url.hostname === "calendar.google.com" &&
    /^\/calendar\/(?:u\/\d+\/)?appointments\/schedules\/[\w-]+\/?$/.test(
      url.pathname,
    )
  )
    return href;
}
