import { ContactPage } from "@/features/contact/ContactPage";
import { pageMetadata } from "@/server/seo";
export const metadata = pageMetadata("Contacto", "Canales de contacto del portafolio.", "/contacto");
export default function Page() { return <ContactPage />; }