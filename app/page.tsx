import type { Metadata } from "next";
import { cookies } from "next/headers";
import QRCode from "qrcode";
import { HomeLanding } from "@/components/home/HomeLanding";
import { homeCopy, homeLanguageCookie, parseHomeLanguage } from "@/lib/i18n/home";
import { appUrl, demoShopSlug } from "@/lib/marketing";

async function getLanguage() {
  const store = await cookies();
  return parseHomeLanguage(store.get(homeLanguageCookie)?.value);
}

export async function generateMetadata(): Promise<Metadata> {
  const { meta } = homeCopy[await getLanguage()];
  return {
    title: meta.title,
    description: meta.description,
    openGraph: { title: meta.title, description: meta.description, type: "website", siteName: "DigiDukan" },
  };
}

export default async function HomePage() {
  const lang = await getLanguage();
  const qrSvg = await QRCode.toString(`${appUrl}/s/${demoShopSlug}`, {
    type: "svg",
    margin: 0,
    errorCorrectionLevel: "M",
    color: { dark: "#0b1b3a", light: "#ffffff" },
  });
  return <HomeLanding copy={homeCopy[lang]} lang={lang} qrSvg={qrSvg} />;
}
