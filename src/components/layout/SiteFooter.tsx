import Link from "next/link";
import { getProfile } from "@/services/profile";
import { getLocale } from "@/server/locale";
import { dictionary } from "@/i18n/locale";

export async function SiteFooter() {
  const t = dictionary(await getLocale());
  const profile = getProfile();
  return <footer className="site-footer"><div className="shell footer-inner">
    <p className="footer-text">© {new Date().getFullYear()} {profile.name}</p>
    <Link className="footer-text" href="/contacto">{"// "}{t.contact}</Link>
  </div></footer>;
}