import { ProfileModule } from "@/features/profile/ProfileModule";
import { pageMetadata } from "@/server/seo";
export const metadata = pageMetadata("Sobre mí", "Perfil personal y académico.", "/sobre-mi");
export default function Page() { return <ProfileModule section="about" />; }