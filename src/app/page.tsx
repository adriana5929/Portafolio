import type { Metadata } from "next";
import { PortfolioHome } from "@/features/home/PortfolioHome";
import { pageMetadata } from "@/server/seo";
import { getProfile } from "@/services/profile";

export function generateMetadata(): Metadata {
  const profile = getProfile();
  return pageMetadata(`${profile.name} | Portafolio`, profile.about || profile.degree, "/");
}

export default function HomePage() {
  return <PortfolioHome />;
}