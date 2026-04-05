import { useTranslations } from "next-intl";
import { Header } from "@/components/layout/header";

export default function TermsPage() {
  const t = useTranslations("terms");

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
              Welcome to Haru Korean (&quot;Service&quot;, &quot;we&quot;,
              &quot;us&quot;, or &quot;our&quot;). These Terms of Service
              (&quot;Terms&quot;) govern your use of the Haru Korean website
              and services located at harukorean.com (the &quot;Platform&quot;).
              By accessing or using our Service, you agree to be bound by these
              Terms. If you do not agree, please do not use the Service.
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed mt-2">
              Haru Korean is operated by a business entity registered in the
              Republic of Korea, providing services primarily to users in
              Malaysia. These Terms are governed by the applicable laws of both
              jurisdictions, including:
            </p>
            <ul className="list-disc list-inside text-sm text-muted-foreground mt-2 space-y-1">
              <li>Korean Act on Consumer Protection in Electronic Commerce (전자상거래 등에서의 소비자보호에 관한 법률)</li>
              <li>Korean Act on the Regulation of Terms and Conditions (약관의 규제에 관한 법률)</li>
              <li>Malaysian Consumer Protection Act 1999</li>
              <li>Malaysian Electronic Commerce Act 2006</li>
              <li>Malaysian Communications and Multimedia Act 1998</li>
            </ul>
          </section>

          {/* 2. Business Information */}
          <section>
            <h2 className="text-xl font-semibold mb-3">
              2. Business Information
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              In compliance with the Korean Act on Consumer Protection in
              Electronic Commerce (Article 13), we disclose the following:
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
                <span className="font-medium text-foreground">Business Reg. No.</span>
                <span>[사업자등록번호 - To be registered]</span>
              </div>
              <div className="grid grid-cols-[140px_1fr] gap-x-2">
                <span className="font-medium text-foreground">E-commerce Reg.</span>
                <span>[통신판매업신고번호 - To be registered]</span>
              </div>
              <div className="grid grid-cols-[140px_1fr] gap-x-2">
                <span className="font-medium text-foreground">Address</span>
                <span>[사업장 소재지], Seoul, Republic of Korea</span>
              </div>
              <div className="grid grid-cols-[140px_1fr] gap-x-2">
                <span className="font-medium text-foreground">Contact</span>
                <span>support@harukorean.com</span>
              </div>
              <div className="grid grid-cols-[140px_1fr] gap-x-2">
                <span className="font-medium text-foreground">Service Region</span>
                <span>Malaysia</span>
              </div>
            </div>
          </section>

          {/* 3. Eligibility */}
          <section>
            <h2 className="text-xl font-semibold mb-3">3. Eligibility</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              You must be at least 18 years of age to create an account and use
              our Service. If you are between 14 and 17 years of age, you may
              use the Service only with the consent and supervision of a parent
              or legal guardian, in accordance with Korean youth protection laws
              and Malaysian requirements. By using the Service, you represent
              and warrant that you meet these eligibility requirements.
            </p>
          </section>

          {/* 4. Account Registration */}
          <section>
            <h2 className="text-xl font-semibold mb-3">
              4. Account Registration
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              To access certain features, you must register for an account by
              providing accurate and complete information. You are responsible
              for maintaining the confidentiality of your login credentials and
              for all activities that occur under your account. You agree to
              notify us immediately at{" "}
              <span className="text-primary">support@harukorean.com</span> of
              any unauthorised use of your account.
            </p>
          </section>

          {/* 5. Service Description */}
          <section>
            <h2 className="text-xl font-semibold mb-3">
              5. Service Description
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Haru Korean provides a daily Korean language learning platform
              that delivers:
            </p>
            <ul className="list-disc list-inside text-sm text-muted-foreground mt-2 space-y-1">
              <li>10 new Korean sentences per day with pronunciation, meaning, and contextual explanations</li>
              <li>3 interactive quizzes per day to reinforce learning</li>
              <li>Progress tracking including streaks, scores, and study history</li>
              <li>Multi-language support (English, Bahasa Melayu, Chinese Simplified)</li>
            </ul>
            <p className="text-sm text-muted-foreground leading-relaxed mt-2">
              We reserve the right to modify, suspend, or discontinue any
              feature of the Service at any time with reasonable notice.
            </p>
          </section>

          {/* 6. Free Trial */}
          <section>
            <h2 className="text-xl font-semibold mb-3">6. Free Trial</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              New users are entitled to a 5-day free trial with full access to
              all features. The free trial begins on the date of account
              registration. No payment information is required to start the
              free trial. Upon expiry of the free trial, access to learning
              content will be restricted until a paid subscription is activated.
              The free trial is limited to one per user.
            </p>
          </section>

          {/* 7. Subscription & Payment */}
          <section>
            <h2 className="text-xl font-semibold mb-3">
              7. Subscription &amp; Payment
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              <strong>7.1 Pricing:</strong> The subscription fee is RM 20.00
              (Malaysian Ringgit) per month, inclusive of any applicable taxes.
              The exact amount in your local currency may vary depending on
              exchange rates applied by PayPal.
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed mt-2">
              <strong>7.2 Payment Method:</strong> Payments are processed
              securely through PayPal. By subscribing, you agree to PayPal&apos;s
              terms of service and privacy policy. We do not directly collect
              or store your payment card information.
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed mt-2">
              <strong>7.3 Auto-Renewal:</strong> Subscriptions automatically
              renew each month unless cancelled before the end of the current
              billing period. You will be notified via email at least 7 days
              before each renewal.
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed mt-2">
              <strong>7.4 Cancellation:</strong> You may cancel your
              subscription at any time through the Subscription page in your
              account settings or by contacting{" "}
              <span className="text-primary">billing@harukorean.com</span>.
              Cancellation takes effect at the end of the current billing
              period. You will continue to have access until the paid period
              expires.
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed mt-2">
              <strong>7.5 Withdrawal &amp; Refunds:</strong>
            </p>
            <ul className="list-disc list-inside text-sm text-muted-foreground mt-1 space-y-1">
              <li>
                <strong>Korean law (전자상거래법 제17조):</strong> You may
                withdraw your subscription within 7 days of the initial
                purchase if you have not used the paid service (i.e., completed
                0 daily lessons during that period). This right of withdrawal
                (청약철회) is guaranteed by Korean consumer protection law.
              </li>
              <li>
                <strong>Malaysian law (Consumer Protection Act 1999):</strong>{" "}
                You may request a full refund within 14 days of your first paid
                subscription if you are not satisfied with the Service, provided
                you have not completed more than 7 daily lessons during that
                period.
              </li>
              <li>
                Refund requests should be sent to{" "}
                <span className="text-primary">billing@harukorean.com</span>.
                Refunds will be processed within 14 business days via the
                original payment method.
              </li>
            </ul>
            <p className="text-sm text-muted-foreground leading-relaxed mt-2">
              <strong>7.6 Price Changes:</strong> We reserve the right to
              change subscription prices with at least 30 days&apos; prior notice.
              Existing subscribers will be notified via email before any price
              change takes effect. The new price will apply from the next
              billing cycle after the notice period.
            </p>
          </section>

          {/* 8. Intellectual Property */}
          <section>
            <h2 className="text-xl font-semibold mb-3">
              8. Intellectual Property
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              All content on the Platform, including but not limited to Korean
              sentences, translations, quizzes, explanations, graphics, logos,
              and software, is the property of Haru Korean or its licensors and
              is protected under Korean, Malaysian, and international copyright,
              trademark, and intellectual property laws (including the Korean
              Copyright Act 저작권법).
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed mt-2">
              You may not reproduce, distribute, modify, create derivative
              works of, publicly display, or commercially exploit any content
              from the Platform without our prior written consent.
            </p>
          </section>

          {/* 9. User Conduct */}
          <section>
            <h2 className="text-xl font-semibold mb-3">9. User Conduct</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              You agree not to:
            </p>
            <ul className="list-disc list-inside text-sm text-muted-foreground mt-2 space-y-1">
              <li>Use the Service for any unlawful purpose</li>
              <li>Share your account credentials with others</li>
              <li>Attempt to gain unauthorised access to the Platform or its systems</li>
              <li>Use automated tools (bots, scrapers) to access the Service</li>
              <li>Reverse engineer, decompile, or disassemble any part of the Platform</li>
              <li>Circumvent any access restrictions or subscription requirements</li>
            </ul>
          </section>

          {/* 10. Limitation of Liability */}
          <section>
            <h2 className="text-xl font-semibold mb-3">
              10. Limitation of Liability
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              To the maximum extent permitted by applicable Korean and Malaysian
              law:
            </p>
            <ul className="list-disc list-inside text-sm text-muted-foreground mt-2 space-y-1">
              <li>
                The Service is provided &quot;as is&quot; and &quot;as
                available&quot; without warranties of any kind, whether express
                or implied.
              </li>
              <li>
                We do not warrant that the Service will be uninterrupted,
                error-free, or free of harmful components.
              </li>
              <li>
                We shall not be liable for any indirect, incidental, special,
                consequential, or punitive damages arising from your use of the
                Service.
              </li>
              <li>
                Our total liability to you for any claim arising from the
                Service shall not exceed the amount paid by you in the 3 months
                preceding the claim.
              </li>
            </ul>
            <p className="text-sm text-muted-foreground leading-relaxed mt-2">
              Nothing in these Terms excludes or limits liability for fraud,
              wilful misconduct, death, or personal injury caused by negligence,
              or any other liability that cannot be excluded under Korean or
              Malaysian law. Unfair limitation clauses may be void under the
              Korean Act on the Regulation of Terms and Conditions (약관규제법).
            </p>
          </section>

          {/* 11. Disclaimers */}
          <section>
            <h2 className="text-xl font-semibold mb-3">11. Disclaimers</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Haru Korean is a supplementary language learning tool and does not
              guarantee fluency or proficiency in the Korean language. Learning
              outcomes depend on individual effort, consistency, and prior
              knowledge. The Service is not a substitute for formal language
              education or certified language courses.
            </p>
          </section>

          {/* 12. Termination */}
          <section>
            <h2 className="text-xl font-semibold mb-3">12. Termination</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              We may suspend or terminate your account at our discretion if you
              violate these Terms, engage in fraudulent activity, or misuse the
              Service. We will provide notice and an opportunity to remedy the
              violation where practicable, unless the violation is severe. Upon
              termination, your right to use the Service ceases immediately.
              Data associated with your account will be handled in accordance
              with our Privacy Policy and applicable data protection laws.
            </p>
          </section>

          {/* 13. Modifications to Terms */}
          <section>
            <h2 className="text-xl font-semibold mb-3">
              13. Modifications to Terms
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              We reserve the right to update these Terms at any time. Material
              changes will be communicated via email or a prominent notice on
              the Platform at least 14 days before they take effect. Your
              continued use of the Service after such changes constitutes
              acceptance of the updated Terms. If you do not agree with the
              changes, you may cancel your subscription before the effective
              date.
            </p>
          </section>

          {/* 14. Governing Law & Dispute Resolution */}
          <section>
            <h2 className="text-xl font-semibold mb-3">
              14. Governing Law &amp; Dispute Resolution
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              These Terms shall be governed by the laws of the Republic of
              Korea as the country of the service operator, with the following
              considerations for Malaysian users:
            </p>
            <ul className="list-disc list-inside text-sm text-muted-foreground mt-2 space-y-1">
              <li>
                <strong>Korean jurisdiction:</strong> Disputes may be submitted
                to the Seoul Central District Court or the Korea Consumer Agency
                (한국소비자원) for mediation.
              </li>
              <li>
                <strong>Malaysian users:</strong> Malaysian consumer protection
                rights under the Consumer Protection Act 1999 shall not be
                diminished by these Terms. Malaysian consumers may file
                complaints with the Tribunal for Consumer Claims Malaysia (TTPM)
                for disputes involving amounts up to RM 50,000.
              </li>
              <li>
                <strong>Online dispute resolution:</strong> Before taking legal
                action, both parties agree to attempt amicable resolution via
                email within 30 days.
              </li>
            </ul>
          </section>

          {/* 15. Severability */}
          <section>
            <h2 className="text-xl font-semibold mb-3">15. Severability</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              If any provision of these Terms is found to be invalid or
              unenforceable by a court of competent jurisdiction, the remaining
              provisions shall continue in full force and effect.
            </p>
          </section>

          {/* 16. Contact */}
          <section>
            <h2 className="text-xl font-semibold mb-3">
              16. Contact Information
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              If you have any questions about these Terms, please contact us at:
            </p>
            <div className="mt-2 rounded-lg border p-4 text-sm text-muted-foreground">
              <p className="font-medium text-foreground">Haru Korean</p>
              <p>Email: support@harukorean.com</p>
              <p>Billing: billing@harukorean.com</p>
              <p>Address: Seoul, Republic of Korea</p>
              <p className="mt-2 text-xs">
                Business Registration No: [사업자등록번호 - To be registered]
              </p>
              <p className="text-xs">
                E-commerce Registration No: [통신판매업신고번호 - To be registered]
              </p>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
