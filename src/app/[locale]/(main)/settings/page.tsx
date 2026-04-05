"use client";

import { useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { useAuth } from "@/hooks/use-auth";
import { updateUserProfile } from "@/lib/firebase/firestore";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { toast } from "sonner";
import { signOut } from "@/lib/firebase/auth";
import { LogOut, Save, User, Globe, GraduationCap, FolderOpen } from "lucide-react";
import type { Locale, UserLevel, Category } from "@/types";

export default function SettingsPage() {
  const t = useTranslations("settings");
  const ct = useTranslations("common");
  const locale = useLocale();
  const router = useRouter();
  const { user, profile, refreshProfile } = useAuth();

  const [displayName, setDisplayName] = useState(
    profile?.displayName || ""
  );
  const [level, setLevel] = useState<UserLevel>(
    profile?.currentLevel || "beginner"
  );
  const [category, setCategory] = useState<Category>(
    profile?.preferredCategory || "daily"
  );
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    if (!user) return;
    setSaving(true);
    try {
      await updateUserProfile(user.uid, {
        displayName,
        currentLevel: level,
        preferredCategory: category,
      });
      await refreshProfile();
      toast.success(t("saved"));
    } catch {
      toast.error(ct("error"));
    } finally {
      setSaving(false);
    }
  };

  const handleLanguageChange = (newLocale: string) => {
    if (user) {
      updateUserProfile(user.uid, {
        preferredLanguage: newLocale as Locale,
      });
    }
    router.replace("/settings", { locale: newLocale as Locale });
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold">{t("title")}</h1>

      {/* Profile */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <User className="h-5 w-5 text-muted-foreground" />
            <CardTitle className="text-base">{t("profile")}</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label className="text-sm text-muted-foreground">Email</Label>
            <Input value={profile?.email || ""} disabled className="bg-muted" />
          </div>
          <div className="space-y-2">
            <Label className="text-sm text-muted-foreground">{t("displayName")}</Label>
            <Input
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
            />
          </div>
        </CardContent>
      </Card>

      {/* Language */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Globe className="h-5 w-5 text-muted-foreground" />
            <div>
              <CardTitle className="text-base">{t("language")}</CardTitle>
              <CardDescription className="text-xs mt-0.5">{t("languageDesc")}</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Select value={locale} onValueChange={handleLanguageChange}>
            <SelectTrigger className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="en">{t("languageEn")}</SelectItem>
              <SelectItem value="ms">{t("languageMs")}</SelectItem>
              <SelectItem value="zh-CN">{t("languageZh")}</SelectItem>
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {/* Level */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <GraduationCap className="h-5 w-5 text-muted-foreground" />
            <div>
              <CardTitle className="text-base">{t("level")}</CardTitle>
              <CardDescription className="text-xs mt-0.5">{t("levelDesc")}</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Select
            value={level}
            onValueChange={(v) => setLevel(v as UserLevel)}
          >
            <SelectTrigger className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="beginner">{t("beginner")}</SelectItem>
              <SelectItem value="intermediate">{t("intermediate")}</SelectItem>
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {/* Category */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <FolderOpen className="h-5 w-5 text-muted-foreground" />
            <div>
              <CardTitle className="text-base">{t("category")}</CardTitle>
              <CardDescription className="text-xs mt-0.5">{t("categoryDesc")}</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Select
            value={category}
            onValueChange={(v) => setCategory(v as Category)}
          >
            <SelectTrigger className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="daily">{t("daily")}</SelectItem>
              <SelectItem value="travel">{t("travel")}</SelectItem>
              <SelectItem value="business">{t("business")}</SelectItem>
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {/* Save button */}
      <Button onClick={handleSave} disabled={saving} className="w-full">
        <Save className="mr-2 h-4 w-4" />
        {ct("save")}
      </Button>

      {/* Account / Logout */}
      <Separator />

      <Card className="border-destructive/20">
        <CardHeader>
          <CardTitle className="text-base">{t("dangerZone")}</CardTitle>
          <CardDescription className="text-xs">{t("dangerZoneDesc")}</CardDescription>
        </CardHeader>
        <CardContent>
          <Button
            variant="outline"
            className="w-full"
            onClick={() => {
              signOut();
              router.replace("/");
            }}
          >
            <LogOut className="mr-2 h-4 w-4" />
            {ct("logout")}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
