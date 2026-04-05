import { useTranslations } from "next-intl";
import { Header } from "@/components/layout/header";

export default function PrivacyPage() {
  const t = useTranslations("privacy");

  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto max-w-3xl px-4 py-12">
        <h1 className="text-3xl font-bold mb-2">{t("title")}</h1>
        <p className="text-sm text-muted-foreground mb-8">
          {t("lastUpdated", { date: "22 February 2026" })}
        </p>

        <div className="prose prose-sm max-w-none space-y-6">
          {/* 1. Introduction */}
          <section>
            <h2 className="text-xl font-semibold mb-3">1. Introduction</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Haru Korean (&quot;we&quot;, &quot;us&quot;, or &quot;our&quot;)
              is committed to protecting your personal data. Haru Korean is
              operated by a business entity registered in the Republic of Korea,
              providing services primarily to users in Malaysia.
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed mt-2">
              This Privacy Policy explains how we collect, use, store, and
              protect your personal data in accordance with:
            </p>
            <ul className="list-disc list-inside text-sm text-muted-foreground mt-2 space-y-1">
              <li><strong>Korean Personal Information Protection Act (PIPA, 개인정보보호법)</strong></li>
              <li><strong>Malaysian Personal Data Protection Act 2010 (PDPA, Act 709)</strong></li>
            </ul>
            <p className="text-sm text-muted-foreground leading-relaxed mt-2">
              By using the Platform, you consent to the collection and use of
              your personal data as described in this policy. If you do not
              agree, please discontinue use of the Platform.
            </p>
          </section>

          {/* 2. Data Controller */}
          <section>
            <h2 className="text-xl font-semibold mb-3">
              2. Data Controller
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              The entity responsible for processing your personal data is:
            </p>
            <div className="mt-2 rounded-lg border p-4 text-sm text-muted-foreground space-y-1">
              <div className="grid grid-cols-[140px_1fr] gap-x-2">
                <span className="font-medium text-foreground">Business Name</span>
                <span>Haru Korean</span>
              </div>
              <div className="grid grid-cols-[140px_1fr] gap-x-2">
                <span className="font-medium text-foreground">Representative</span>
                <span>[대표자명 - To be registered]</span>
              </div>
              <div className="grid grid-cols-[140px_1fr] gap-x-2">
                <span className="font-medium text-foreground">Address</span>
                <span>[사업장 소재지], Seoul, Republic of Korea</span>
              </div>
              <div className="grid grid-cols-[140px_1fr] gap-x-2">
                <span className="font-medium text-foreground">Privacy Officer</span>
                <span>privacy@harukorean.com</span>
              </div>
            </div>
          </section>

          {/* 3. Data We Collect */}
          <section>
            <h2 className="text-xl font-semibold mb-3">
              3. Personal Data We Collect
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              In compliance with PIPA Article 15 (Collection and Use of
              Personal Information) and PDPA Section 7 (General Principle), we
              collect the following categories of personal data:
            </p>

            <h3 className="text-base font-medium mt-4 mb-2">
              3.1 Information You Provide
            </h3>
            <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
              <li><strong>Account information:</strong> Name, email address, password (encrypted via bcrypt/Firebase Auth)</li>
              <li><strong>Profile preferences:</strong> Display name, preferred language, learning level, preferred content category</li>
              <li><strong>Payment information:</strong> Processed securely by PayPal; we do not store credit card numbers or bank account details</li>
            </ul>

            <h3 className="text-base font-medium mt-4 mb-2">
              3.2 Information Collected Automatically
            </h3>
            <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
              <li><strong>Learning data:</strong> Lesson progress, quiz answers, quiz scores, study streaks, completion history</li>
              <li><strong>Usage data:</strong> Pages visited, features used, time spent on the Platform</li>
              <li><strong>Technical data:</strong> IP address, browser type, device type, operating system</li>
            </ul>

            <h3 className="text-base font-medium mt-4 mb-2">
              3.3 Third-Party Authentication
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              If you sign in with Google, we receive your name, email address,
              and profile picture from Google. We do not access your Google
              password or other Google account data.
            </p>
          </section>

          {/* 4. Purpose of Data Collection */}
          <section>
            <h2 className="text-xl font-semibold mb-3">
              4. Purpose of Data Collection
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              In accordance with PIPA Article 15 and the PDPA General
              Principle, we process your personal data for the following
              purposes:
            </p>
            <ul className="list-disc list-inside text-sm text-muted-foreground mt-2 space-y-1">
              <li>To create and manage your user account</li>
              <li>To provide personalised daily Korean language lessons and quizzes</li>
              <li>To track your learning progress, streaks, and quiz performance</li>
              <li>To process subscription payments via PayPal</li>
              <li>To communicate service updates, trial expiry reminders, and billing notifications</li>
              <li>To improve the Platform and develop new features based on usage patterns</li>
              <li>To comply with legal obligations under Korean and Malaysian law</li>
            </ul>
            <p className="text-sm text-muted-foreground leading-relaxed mt-2">
              We do not use your personal data for purposes beyond those stated
              above without obtaining additional consent (PIPA Article 18).
            </p>
          </section>

          {/* 5. Data Processing & Storage */}
          <section>
            <h2 className="text-xl font-semibold mb-3">
              5. Data Processing &amp; Storage
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              In compliance with PIPA Article 29 (Duty to Ensure Safety) and
              PDPA Section 10 (Security Principle):
            </p>
            <ul className="list-disc list-inside text-sm text-muted-foreground mt-2 space-y-1">
              <li>
                Your data is stored securely on <strong>Google Firebase</strong>{" "}
                (Cloud Firestore) servers. Firebase complies with international
                security standards including SOC 2 and ISO 27001.
              </li>
              <li>
                Authentication is handled by <strong>Firebase Authentication</strong>{" "}
                with industry-standard encryption. Passwords are never stored in
                plain text.
              </li>
              <li>
                Payment processing is handled by <strong>PayPal</strong>, which
                is PCI DSS Level 1 compliant. We do not have access to your
                full payment card details.
              </li>
              <li>
                All data transmitted between your browser and our servers is
                encrypted using TLS/SSL (HTTPS).
              </li>
              <li>
                Access to personal data is restricted to authorised personnel
                only, in accordance with PIPA Article 29.
              </li>
            </ul>
          </section>

          {/* 6. Data Sharing & Disclosure */}
          <section>
            <h2 className="text-xl font-semibold mb-3">
              6. Data Sharing &amp; Disclosure
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              In accordance with PIPA Article 17 (Provision to Third Parties)
              and PDPA Section 9 (Disclosure Principle), we do not sell, rent,
              or trade your personal data. We share your data only with:
            </p>
            <ul className="list-disc list-inside text-sm text-muted-foreground mt-2 space-y-1">
              <li>
                <strong>Google Firebase (Google LLC, USA):</strong> For
                authentication, data storage, and hosting services
              </li>
              <li>
                <strong>PayPal (PayPal Holdings, Inc., USA):</strong> For
                payment processing (only transaction-related data is shared)
              </li>
              <li>
                <strong>Legal authorities:</strong> When required by Korean or
                Malaysian law, court order, or regulatory request
              </li>
            </ul>
            <p className="text-sm text-muted-foreground leading-relaxed mt-2">
              We require all third-party processors to maintain appropriate
              security measures and to process your data only for the purposes
              we specify (PIPA Article 26, Entrustment of Processing).
            </p>
          </section>

          {/* 7. Cross-Border Data Transfer */}
          <section>
            <h2 className="text-xl font-semibold mb-3">
              7. Cross-Border Data Transfer
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Your personal data may be transferred to and processed in
              countries outside of Korea and Malaysia (primarily the United
              States, where Google and PayPal are headquartered). In accordance
              with PIPA Article 17 and PDPA Section 129:
            </p>
            <ul className="list-disc list-inside text-sm text-muted-foreground mt-2 space-y-1">
              <li>We use service providers that comply with internationally recognised data protection standards</li>
              <li>Contractual obligations are in place requiring the protection of personal data</li>
              <li>All data is encrypted in transit and at rest</li>
              <li>We inform you of the transfer recipients, their countries, and the purpose of the transfer (as listed in Section 6)</li>
            </ul>
          </section>

          {/* 8. Data Retention */}
          <section>
            <h2 className="text-xl font-semibold mb-3">8. Data Retention</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              In compliance with PIPA Article 21 (Destruction of Personal
              Information) and PDPA Section 11 (Retention Principle):
            </p>
            <ul className="list-disc list-inside text-sm text-muted-foreground mt-2 space-y-1">
              <li>
                <strong>Active accounts:</strong> Your data is retained for as
                long as your account remains active.
              </li>
              <li>
                <strong>Deleted accounts:</strong> Upon account deletion
                request, your personal data will be permanently destroyed within
                30 days, except where retention is required by law.
              </li>
              <li>
                <strong>Payment/transaction records:</strong> Retained for 5
                years as required by the Korean Act on Consumer Protection in
                Electronic Commerce (전자상거래법 시행령 제6조) and Malaysian
                tax regulations.
              </li>
              <li>
                <strong>Contract/subscription records:</strong> Retained for 5
                years (전자상거래법 시행령 제6조).
              </li>
              <li>
                <strong>Login/access logs:</strong> Retained for 3 months as
                required by the Korean Communications Secrets Protection Act
                (통신비밀보호법).
              </li>
              <li>
                <strong>Inactive accounts:</strong> Accounts with no login
                activity for 12 months will be handled in accordance with PIPA
                Article 39-6 (separate storage or destruction), with prior
                notice given 30 days before action.
              </li>
            </ul>
          </section>

          {/* 9. Your Rights */}
          <section>
            <h2 className="text-xl font-semibold mb-3">
              9. Your Rights
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Under both Korean and Malaysian data protection laws, you have
              the following rights:
            </p>

            <h3 className="text-base font-medium mt-4 mb-2">
              Under Korean PIPA (개인정보보호법)
            </h3>
            <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
              <li><strong>Right of Access (Article 35):</strong> Request access to your personal data</li>
              <li><strong>Right of Correction/Deletion (Article 36):</strong> Request correction or deletion of inaccurate data</li>
              <li><strong>Right to Suspend Processing (Article 37):</strong> Request suspension of data processing</li>
              <li><strong>Right to Withdraw Consent:</strong> Withdraw consent at any time; this must be as easy as giving consent</li>
              <li><strong>Right to Portability:</strong> Request your data in a portable format</li>
            </ul>

            <h3 className="text-base font-medium mt-4 mb-2">
              Under Malaysian PDPA (Act 709)
            </h3>
            <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
              <li><strong>Right of Access (Section 12):</strong> Request access to your personal data</li>
              <li><strong>Right of Correction (Section 12):</strong> Request correction of inaccurate data</li>
              <li><strong>Right to Withdraw Consent:</strong> Withdraw consent for data processing</li>
              <li><strong>Right to Complain:</strong> Lodge a complaint with the JPDP</li>
            </ul>

            <p className="text-sm text-muted-foreground leading-relaxed mt-3">
              To exercise any of these rights, please contact our Privacy
              Officer at{" "}
              <span className="text-primary">privacy@harukorean.com</span>. We
              will respond within 10 days (PIPA) or 21 days (PDPA).
            </p>
          </section>

          {/* 10. Cookies & Tracking */}
          <section>
            <h2 className="text-xl font-semibold mb-3">
              10. Cookies &amp; Tracking
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              The Platform uses essential cookies for authentication and session
              management. These cookies are strictly necessary for the Service
              to function and cannot be disabled.
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed mt-2">
              We do not use advertising cookies or third-party tracking cookies.
              We do not sell data to advertisers. We do not use behavioural
              advertising or profiling.
            </p>
          </section>

          {/* 11. Children's Privacy */}
          <section>
            <h2 className="text-xl font-semibold mb-3">
              11. Children&apos;s Privacy
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              In accordance with PIPA Article 22 (Collection of Personal
              Information of Children), we do not knowingly collect personal
              data from children under 14 years of age without verifiable
              parental consent. Users aged 14-17 must have parental or guardian
              consent to use the Service. If we become aware that we have
              collected data from a child under 14 without proper consent, we
              will take steps to delete such data promptly.
            </p>
          </section>

          {/* 12. Data Breach Notification */}
          <section>
            <h2 className="text-xl font-semibold mb-3">
              12. Data Breach Notification
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              In the event of a personal data breach:
            </p>
            <ul className="list-disc list-inside text-sm text-muted-foreground mt-2 space-y-1">
              <li>
                <strong>Korean law (PIPA Article 34):</strong> We will notify
                affected users and the Personal Information Protection
                Commission (PIPC, 개인정보보호위원회) without delay
              </li>
              <li>
                <strong>Malaysian law:</strong> We will notify affected users
                and the JPDP within 72 hours of becoming aware of the breach
              </li>
              <li>We will take immediate steps to contain and remediate the breach</li>
              <li>We will provide information about what data was affected and recommended protective steps</li>
            </ul>
          </section>

          {/* 13. Automated Decision-Making */}
          <section>
            <h2 className="text-xl font-semibold mb-3">
              13. Automated Decision-Making
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              We do not use automated decision-making or profiling that produces
              legal effects or similarly significant effects on you. Learning
              content recommendations are based on your selected preferences
              (level, category) and are not automated profiling.
            </p>
          </section>

          {/* 14. Changes to Privacy Policy */}
          <section>
            <h2 className="text-xl font-semibold mb-3">
              14. Changes to This Privacy Policy
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              We may update this Privacy Policy from time to time. In
              accordance with PIPA Article 30, material changes will be
              communicated via email or a prominent notice on the Platform at
              least 7 days before they take effect (30 days for changes that
              are disadvantageous to users). The &quot;Last updated&quot; date
              will be revised accordingly.
            </p>
          </section>

          {/* 15. Supervisory Authorities */}
          <section>
            <h2 className="text-xl font-semibold mb-3">
              15. Supervisory Authorities
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              If you have concerns about our data practices, you may contact:
            </p>

            <div className="mt-3 space-y-3">
              <div className="rounded-lg border p-4 text-sm text-muted-foreground">
                <p className="font-medium text-foreground mb-1">
                  Korea - Personal Information Protection Commission (PIPC)
                </p>
                <p>개인정보보호위원회</p>
                <p>Privacy hotline: 118 (within Korea)</p>
                <p>Website: www.pipc.go.kr</p>
              </div>

              <div className="rounded-lg border p-4 text-sm text-muted-foreground">
                <p className="font-medium text-foreground mb-1">
                  Korea - Personal Information Dispute Mediation Committee
                </p>
                <p>개인정보분쟁조정위원회</p>
                <p>Tel: +82-2-2100-2499</p>
                <p>Website: www.kopico.go.kr</p>
              </div>

              <div className="rounded-lg border p-4 text-sm text-muted-foreground">
                <p className="font-medium text-foreground mb-1">
                  Malaysia - Department of Personal Data Protection (JPDP)
                </p>
                <p>Jabatan Perlindungan Data Peribadi</p>
                <p>Aras 6, Kompleks Kementerian Komunikasi dan Digital</p>
                <p>Lot 4G9, Persiaran Perdana, Presint 4</p>
                <p>62100 Putrajaya, Malaysia</p>
                <p>Tel: +603-8000 8000</p>
                <p>Website: www.pdp.gov.my</p>
              </div>
            </div>
          </section>

          {/* 16. Contact */}
          <section>
            <h2 className="text-xl font-semibold mb-3">
              16. Contact Information
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              If you have any questions or concerns about this Privacy Policy:
            </p>
            <div className="mt-2 rounded-lg border p-4 text-sm text-muted-foreground">
              <p className="font-medium text-foreground">
                Haru Korean - Privacy Officer (개인정보보호 책임자)
              </p>
              <p>Name: [개인정보보호 책임자명 - To be registered]</p>
              <p>Email: privacy@harukorean.com</p>
              <p>General: support@harukorean.com</p>
              <p>Address: Seoul, Republic of Korea</p>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
