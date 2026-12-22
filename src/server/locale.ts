import { cookies } from "next/headers";
import { cache } from "react";
import type { Locale } from "@/i18n/locale";

export const getLocale = cache(async (): Promise<Locale> =>
  (await cookies()).get("portfolio-locale")?.value === "en" ? "en" : "es");