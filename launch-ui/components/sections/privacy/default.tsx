import type { Metadata } from "next";
import { Section } from "@/components/ui/section";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy explaining how AliAzad Networks collects, uses, and protects your personal information.",
};

const LAST_UPDATED = "December 29, 2026";

export default function PrivacyPolicyPage() {
  return (
    <Section className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-4xl px-4">
        <h1 className="mb-4 text-3xl font-semibold tracking-tight text-neutral-950 md:text-4xl">
          Privacy Policy
        </h1>
        <p className="mb-10 text-sm text-neutral-500">
          Last updated: {LAST_UPDATED}
        </p>

        <div className="space-y-10 text-sm leading-7 text-neutral-700 md:text-base">
          {/* 1 */}
          <section>
            <h2 className="mb-3 text-xl font-semibold text-neutral-950">
              1. Introduction
            </h2>
            <p>
              AliAzad Networks ("AliAzad Networks", "we", "us", or "our") is
              committed to protecting the privacy and security of your personal
              information. This Privacy Policy explains how we collect, use,
              disclose, and safeguard your information when you visit our
              website at www.aliazadnetworks.com (the "Website"), submit an
              enquiry, or engage our services. By accessing or using the
              Website, you consent to the practices described in this Privacy
              Policy. If you do not agree with this policy, please do not use
              the Website.
            </p>
          </section>

          {/* 2 */}
          <section>
            <h2 className="mb-3 text-xl font-semibold text-neutral-950">
              2. Information We Collect
            </h2>
            <p>
              We collect information that you voluntarily provide to us, as
              well as information automatically collected when you use the
              Website.
            </p>
            <h3 className="mt-4 mb-2 font-semibold text-neutral-900">
              2.1 Information You Provide
            </h3>
            <ul className="list-disc space-y-2 pl-6">
              <li>
                <strong>Contact details:</strong> name, business email address,
                company name, and phone number submitted through our contact
                forms.
              </li>
              <li>
                <strong>Enquiry details:</strong> service of interest,
                estimated budget, and the description of your business
                requirement.
              </li>
              <li>
                <strong>Communication data:</strong> information you provide
                when you contact us by email, phone, or through the Website.
              </li>
              <li>
                <strong>Client data:</strong> information provided in
                connection with an engagement, governed by the applicable
                Agreement.
              </li>
            </ul>
            <h3 className="mt-4 mb-2 font-semibold text-neutral-900">
              2.2 Information Collected Automatically
            </h3>
            <ul className="list-disc space-y-2 pl-6">
              <li>
                <strong>Device and usage data:</strong> IP address, browser
                type, operating system, referring URLs, pages viewed, and time
                spent on the Website.
              </li>
              <li>
                <strong>Cookies and similar technologies:</strong> small data
                files stored on your device to improve functionality and
                analyze usage, as described in Section 8.
              </li>
            </ul>
          </section>

          {/* 3 */}
          <section>
            <h2 className="mb-3 text-xl font-semibold text-neutral-950">
              3. How We Use Your Information
            </h2>
            <p>We use the information we collect for the following purposes:</p>
            <ul className="mt-2 list-disc space-y-2 pl-6">
              <li>
                To respond to your business enquiries and provide requested
                information about our services;
              </li>
              <li>
                To prepare proposals, statements of work, and deliver our
                services;
              </li>
              <li>
                To communicate with you regarding your enquiry, project, or
                account;
              </li>
              <li>
                To improve the Website, our services, and user experience;
              </li>
              <li>
                To comply with legal obligations and enforce our Terms and
                Conditions;
              </li>
              <li>
                To detect, prevent, and address fraud, security, or technical
                issues.
              </li>
            </ul>
          </section>

          {/* 4 */}
          <section>
            <h2 className="mb-3 text-xl font-semibold text-neutral-950">
              4. Legal Basis for Processing
            </h2>
            <p>
              Where required by applicable law, we process your personal
              information on the following legal bases: (a) your consent, when
              you submit an enquiry or subscribe to communications; (b)
              performance of a contract, when we provide services to you; (c)
              our legitimate interests in operating and improving our business;
              and (d) compliance with legal obligations. You may withdraw your
              consent at any time by contacting us, without affecting the
              lawfulness of processing based on consent before its withdrawal.
            </p>
          </section>

          {/* 5 */}
          <section>
            <h2 className="mb-3 text-xl font-semibold text-neutral-950">
              5. Sharing and Disclosure of Information
            </h2>
            <p>
              We do not sell, rent, or trade your personal information. We may
              share your information with:
            </p>
            <ul className="mt-2 list-disc space-y-2 pl-6">
              <li>
                <strong>Service providers:</strong> trusted third parties that
                help us operate the Website and deliver our services, such as
                hosting providers, email delivery providers, and analytics
                providers, bound by confidentiality obligations;
              </li>
              <li>
                <strong>Professional advisers:</strong> lawyers, auditors, and
                insurers, where necessary;
              </li>
              <li>
                <strong>Legal authorities:</strong> when required by law,
                regulation, or valid legal process;
              </li>
              <li>
                <strong>Business transfers:</strong> in connection with a
                merger, acquisition, or sale of assets, subject to appropriate
                safeguards.
              </li>
            </ul>
          </section>

          {/* 6 */}
          <section>
            <h2 className="mb-3 text-xl font-semibold text-neutral-950">
              6. Data Retention
            </h2>
            <p>
              We retain personal information only for as long as necessary to
              fulfill the purposes for which it was collected, including to
              satisfy legal, accounting, or reporting requirements. Enquiry
              data submitted through the Website is retained for a reasonable
              period to respond to your request and maintain business records.
              When information is no longer required, we securely delete or
              anonymize it.
            </p>
          </section>

          {/* 7 */}
          <section>
            <h2 className="mb-3 text-xl font-semibold text-neutral-950">
              7. Data Security
            </h2>
            <p>
              We implement appropriate technical and organizational measures to
              protect your personal information against unauthorized access,
              alteration, disclosure, or destruction. These measures include
              encryption in transit (HTTPS/TLS), access controls, and secure
              configuration of our systems. However, no method of transmission
              over the internet or electronic storage is completely secure, and
              we cannot guarantee absolute security. Please do not include
              passwords or confidential credentials in website forms.
            </p>
          </section>

          {/* 8 */}
          <section>
            <h2 className="mb-3 text-xl font-semibold text-neutral-950">
              8. Cookies and Tracking Technologies
            </h2>
            <p>
              We use cookies and similar technologies to enhance the
              functionality of the Website and to understand how visitors
              interact with it. You can control cookies through your browser
              settings; however, disabling cookies may affect certain features
              of the Website. Where required, we will obtain your consent
              before placing non-essential cookies. We do not use cookies to
              collect sensitive personal information.
            </p>
          </section>

          {/* 9 */}
          <section>
            <h2 className="mb-3 text-xl font-semibold text-neutral-950">
              9. Your Rights
            </h2>
            <p>
              Depending on your jurisdiction, you may have the right to: access
              the personal information we hold about you; request correction of
              inaccurate information; request deletion of your information;
              object to or restrict processing; request data portability; and
              withdraw consent. To exercise any of these rights, please contact
              us using the details in Section 13. We will respond within the
              time required by applicable law.
            </p>
          </section>

          {/* 10 */}
          <section>
            <h2 className="mb-3 text-xl font-semibold text-neutral-950">
              10. Children's Privacy
            </h2>
            <p>
              The Website and our services are intended for business users and
              are not directed to children under the age of 18. We do not
              knowingly collect personal information from children. If you
              believe we have inadvertently collected information from a child,
              please contact us and we will take appropriate steps to delete
              it.
            </p>
          </section>

          {/* 11 */}
          <section>
            <h2 className="mb-3 text-xl font-semibold text-neutral-950">
              11. International Data Transfers
            </h2>
            <p>
              We operate primarily in India, but our service providers may
              process data in other countries. Where personal information is
              transferred across borders, we take appropriate safeguards to
              ensure it remains protected in accordance with this Privacy
              Policy and applicable law. By using the Website, you acknowledge
              that your information may be transferred to and processed in
              countries other than your own.
            </p>
          </section>

          {/* 12 */}
          <section>
            <h2 className="mb-3 text-xl font-semibold text-neutral-950">
              12. Changes to This Privacy Policy
            </h2>
            <p>
              We may update this Privacy Policy from time to time to reflect
              changes in our practices or legal requirements. The "Last
              updated" date at the top of this page will indicate when the
              policy was last revised. We encourage you to review this page
              periodically. Your continued use of the Website after changes are
              posted constitutes your acceptance of the revised policy.
            </p>
          </section>

          {/* 13 */}
          <section>
            <h2 className="mb-3 text-xl font-semibold text-neutral-950">
              13. Contact Us
            </h2>
            <p>
              If you have any questions, concerns, or requests regarding this
              Privacy Policy or our handling of your personal information,
              please contact us at:
            </p>
            <ul className="mt-3 list-disc space-y-1 pl-6">
              <li>
                <strong>Email:</strong> connect@aliazadnetworks.com
              </li>
              <li>
                <strong>Website:</strong> www.aliazadnetworks.com
              </li>
              <li>
                <strong>Company:</strong> AliAzad Networks
              </li>
            </ul>
          </section>
        </div>
      </div>
    </Section>
  );
}