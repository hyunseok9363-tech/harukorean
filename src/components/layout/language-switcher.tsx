"use client";

import { useLocale, useTranslations } from "next-intl";
import { useRouter, usePathname } from "@/i18n/navigation";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const languages = [
  { value: "en", label: "EN", fullLabel: "English" },
  { value: "ms", label: "MS", fullLabel: "Bahasa Melayu" },
  { value: "zh-CN", label: "中文", fullLabel: "中文 (简体)" },
] as const;

export function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const currentLang = languages.find((l) => l.value === locale);

  return (
    <Select
      value={locale}
      onValueChange={(value) => {
        router.replace(pathname, { locale: value as "en" | "ms" | "zh-CN" });
      }}
    >
      <SelectTrigger className="w-auto gap-1.5 text-sm">
        <SelectValue>{currentLang?.label}</SelectValue>
      </SelectTrigger>
      <SelectContent>
        {languages.map((lang) => (
          <SelectItem key={lang.value} value={lang.value}>
            {lang.fullLabel}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
