import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export function pageMetadata(title: string, description: string, pathname: string): Metadata {
  const url = new URL(pathname, siteConfig.url).toString();
  return {
    title, description, alternates: { canonical: url },
    openGraph: { title, description, url, type: "website", siteName: siteConfig.name },
  };
}