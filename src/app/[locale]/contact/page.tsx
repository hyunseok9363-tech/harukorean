import { useTranslations } from "next-intl";
import { Header } from "@/components/layout/header";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Mail, Clock, MessageSquare, MapPin, Building2, Shield } from "lucide-react";

export default function ContactPage() {
  const t = useTranslations("contact");

  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto max-w-3xl px-4 py-12">
        <h1 className="text-3xl font-bold mb-2">{t("title")}</h1>
        <p className="text-muted-foreground mb-8">{t("subtitle")}</p>

        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-blue-100 p-2.5">
                  <Mail className="h-5 w-5 text-blue-600" />
                </div>
                <CardTitle className="text-base">Email</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-2">
                For general enquiries, feedback, or support:
              </p>
              <a
                href="mailto:support@harukorean.com"
                className="text-primary font-medium hover:underline"
              >
                support@harukorean.com
              </a>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-green-100 p-2.5">
                  <MessageSquare className="h-5 w-5 text-green-600" />
                </div>
                <CardTitle className="text-base">Customer Support</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-2">
                For billing, subscription, or account issues:
              </p>
              <a
                href="mailto:billing@harukorean.com"
                className="text-primary font-medium hover:underline"
              >
                billing@harukorean.com
              </a>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-orange-100 p-2.5">
                  <Clock className="h-5 w-5 text-orange-600" />
                </div>
                <CardTitle className="text-base">Business Hours</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Monday - Friday: 10:00 AM - 7:00 PM (KST/MYT)
              </p>
              <p className="text-sm text-muted-foreground">
                Saturday: 10:00 AM - 2:00 PM (KST)
              </p>
              <p className="text-sm text-muted-foreground">
                Sunday &amp; Public Holidays: Closed
              </p>
              <p className="text-xs text-muted-foreground mt-2">
                KST (UTC+9) / MYT (UTC+8). We typically respond within 1-2
                business days.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-purple-100 p-2.5">
                  <MapPin className="h-5 w-5 text-purple-600" />
                </div>
                <CardTitle className="text-base">Address</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Haru Korean
              </p>
              <p className="text-sm text-muted-foreground">
                Seoul, Republic of Korea
              </p>
              <p className="text-xs text-muted-foreground mt-2">
                Service region: Malaysia
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Business Registration (Korean e-commerce law requirement) */}
        <Card className="mt-6">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-slate-100 p-2.5">
                <Building2 className="h-5 w-5 text-slate-600" />
              </div>
              <CardTitle className="text-base">
                Business Information
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-sm text-muted-foreground space-y-1.5">
              <div className="grid grid-cols-[120px_1fr] gap-x-2">
                <span className="font-medium text-foreground">Business Name</span>
                <span>Haru Korean</span>
              </div>
              <div className="grid grid-cols-[120px_1fr] gap-x-2">
                <span className="font-medium text-foreground">Representative</span>
                <span>[To be registered]</span>
              </div>
              <div className="grid grid-cols-[120px_1fr] gap-x-2">
                <span className="font-medium text-foreground">Business Reg.</span>
                <span>[사업자등록번호 - To be registered]</span>
              </div>
              <div className="grid grid-cols-[120px_1fr] gap-x-2">
                <span className="font-medium text-foreground">E-commerce Reg.</span>
                <span>[통신판매업신고번호 - To be registered]</span>
              </div>
              <div className="grid grid-cols-[120px_1fr] gap-x-2">
                <span className="font-medium text-foreground">Address</span>
                <span>[사업장 소재지 - To be registered]</span>
              </div>
              <div className="grid grid-cols-[120px_1fr] gap-x-2">
                <span className="font-medium text-foreground">Email</span>
                <span>support@harukorean.com</span>
              </div>
            </div>
            <p className="text-xs text-muted-foreground mt-3 border-t pt-3">
              Required under the Korean Act on Consumer Protection in
              Electronic Commerce (전자상거래 등에서의 소비자보호에 관한 법률)
              and the Malaysian Electronic Commerce Act 2006.
            </p>
          </CardContent>
        </Card>

        {/* Data Protection */}
        <Card className="mt-6">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-teal-100 p-2.5">
                <Shield className="h-5 w-5 text-teal-600" />
              </div>
              <CardTitle className="text-base">
                Data Protection Enquiries
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-2">
              In accordance with the Korean Personal Information Protection Act
              (PIPA) and the Malaysian Personal Data Protection Act 2010 (PDPA),
              if you have any questions or concerns about how we handle your
              personal data, please contact our Data Protection Officer:
            </p>
            <a
              href="mailto:privacy@harukorean.com"
              className="text-primary font-medium hover:underline"
            >
              privacy@harukorean.com
            </a>
            <p className="text-xs text-muted-foreground mt-3">
              You have the right to request access to, correction of, or
              deletion of your personal data at any time under both Korean and
              Malaysian data protection laws.
            </p>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
