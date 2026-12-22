import Link from "next/link";
import { getProfile } from "@/services/profile";

export function SiteFooter() {
  const personalProfile = getProfile();
  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <p className="footer-text">{personalProfile.name} · {personalProfile.degree}</p>
        <p className="footer-text"><Link href="/#inicio">Volver al inicio ↑</Link></p>
      </div>
    </footer>
  );
}