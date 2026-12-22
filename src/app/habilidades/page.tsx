import { ProfileModule } from "@/features/profile/ProfileModule";
import { pageMetadata } from "@/server/seo";
export const metadata = pageMetadata("Habilidades", "Habilidades, intereses y objetivos profesionales.", "/habilidades");
export default function Page() { return <ProfileModule section="skills" />; }