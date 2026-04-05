"use client";

import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  BookOpen,
  HelpCircle,
  BarChart3,
  Settings,
  CreditCard,
} from "lucide-react";

export function Sidebar() {
  const t = useTranslations("common");
  const pathname = usePathname();

  const links = [
    {
      href: "/dashboard",
      label: t("dashboard"),
      icon: LayoutDashboard,
    },
    { href: "/lesson", label: t("lesson"), icon: BookOpen },
    { href: "/quiz", label: t("quiz"), icon: HelpCircle },
    { href: "/progress", label: t("progress"), icon: BarChart3 },
    {
      href: "/subscription",
      label: t("subscription"),
      icon: CreditCard,
    },
    { href: "/settings", label: t("settings"), icon: Settings },
  ];

  return (
    <aside className="hidden md:flex w-64 flex-col border-r bg-card p-4">
      <nav className="flex flex-col gap-1 mt-4">
        {links.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
              )}
            >
              <link.icon className="h-4 w-4" />
              {link.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
