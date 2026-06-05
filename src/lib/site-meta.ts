import { OG_IMAGE_URL, SITE_NAME, SITE_NAME_EN } from "./brand";

const appUrl = import.meta.env.VITE_APP_URL ?? "http://localhost:8080";

export function absoluteUrl(path: string): string {
  const base = appUrl.replace(/\/$/, "");
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

export const defaultMeta = {
  title: `${SITE_NAME} | ${SITE_NAME_EN} — كوبونات وبطاقات ولاء داخل Wallet`,
  description:
    "نظام ذكي لإنشاء كوبونات وبطاقات الولاء والعضويات الرقمية داخل Apple Wallet وGoogle Wallet للمتاجر والعيادات والمطاعم في العراق ودول الخليج.",
  ogImage: absoluteUrl(OG_IMAGE_URL),
  twitterSite: "@WalaaPass",
};
