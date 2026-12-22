import { ProfileModule } from "@/features/profile/ProfileModule";
import { pageMetadata } from "@/server/seo";
export const metadata = pageMetadata("Formación", "Formación y trayectoria académica.", "/formacion");
export default function Page() { return <ProfileModule section="education" />; }