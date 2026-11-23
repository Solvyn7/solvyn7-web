import "server-only";
import { canSendEmail } from "./email";
import { siteOrigin } from "./seo";

export function newsletterEnabled() {
  return Boolean(
    siteOrigin() &&
    canSendEmail() &&
    process.env.MONGODB_URI &&
    process.env.FORM_RATE_LIMIT_SECRET,
  );
}
