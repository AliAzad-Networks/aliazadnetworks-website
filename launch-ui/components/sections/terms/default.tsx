import type { Metadata } from "next";
import { Section } from "@/components/ui/section";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description:
    "Terms and Conditions governing the use of AliAzad Networks' website and services.",
};

const LAST_UPDATED = "December 29, 2026";

export default function TermsAndConditionsPage() {
  return (
    <Section className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-4xl px-4">
        <h1 className="mb-4 text-3xl font-semibold tracking-tight text-neutral-950 md:text-4xl">
          Terms and Conditions
        </h1>
        <p className="mb-10 text-sm text-neutral-500">
          Last updated: {LAST_UPDATED}
        </p>

        <div className="space-y-10 text-sm leading-7 text-neutral-700 md:text-base">
          {/* 1 */}
          <section>
            <h2 className="mb-3 text-xl font-semibold text-neutral-950">
              1. Introduction and Acceptance of Terms
            </h2>
            <p>
              These Terms and Conditions ("Terms") govern your access to and use
              of the website, products, and services provided by AliAzad
              Networks ("AliAzad Networks", "we", "us", or "our"), including
              all content, functionality, and services offered on or through
              www.aliazadnetworks.com (the "Website"). By accessing, browsing,
              or using the Website, you acknowledge that you have read,
              understood, and agree to be bound by these Terms and our Privacy
              Policy. If you do not agree to these Terms, you must not access
              or use the Website. These Terms apply to all visitors, clients,
              partners, and any other users of the Website.
            </p>
          </section>

          {/* 2 */}
          <section>
            <h2 className="mb-3 text-xl font-semibold text-neutral-950">
              2. Definitions
            </h2>
            <ul className="list-disc space-y-2 pl-6">
              <li>
                <strong>"Services"</strong> means all IT consulting, software
                development, AI-driven process automation, digital
                transformation, managed services, and related professional
                services provided by AliAzad Networks.
              </li>
              <li>
                <strong>"Client"</strong> means any individual or entity that
                engages AliAzad Networks for Services under a separate written
                agreement, statement of work, or proposal.
              </li>
              <li>
                <strong>"User"</strong> means any person accessing or using the
                Website, whether or not they are a Client.
              </li>
              <li>
                <strong>"Content"</strong> means all text, graphics, logos,
                images, software, code, and other materials on the Website.
              </li>
            </ul>
          </section>

          {/* 3 */}
          <section>
            <h2 className="mb-3 text-xl font-semibold text-neutral-950">
              3. Eligibility and Authorized Use
            </h2>
            <p>
              You represent and warrant that you are at least 18 years of age
              and have the legal capacity to enter into these Terms on behalf of
              yourself or the organization you represent. If you are accessing
              the Website on behalf of a company or other legal entity, you
              represent that you have the authority to bind that entity to
              these Terms. You agree to use the Website only for lawful
              purposes and in accordance with all applicable local, national,
              and international laws and regulations.
            </p>
          </section>

          {/* 4 */}
          <section>
            <h2 className="mb-3 text-xl font-semibold text-neutral-950">
              4. Services and Engagement
            </h2>
            <p>
              The Services described on the Website are for informational
              purposes and do not constitute a binding offer. Any engagement of
              AliAzad Networks shall be governed by a separate written
              agreement, statement of work, or proposal signed by both parties
              (each, an "Agreement"). In the event of any conflict between
              these Terms and an Agreement, the Agreement shall prevail with
              respect to the Services covered by it. AliAzad Networks reserves
              the right to modify, suspend, or discontinue any Service at any
              time without prior notice, except as otherwise provided in an
              Agreement.
            </p>
          </section>

          {/* 5 */}
          <section>
            <h2 className="mb-3 text-xl font-semibold text-neutral-950">
              5. Intellectual Property Rights
            </h2>
            <p>
              All Content on the Website, including but not limited to text,
              graphics, logos, trademarks, service marks, software, source
              code, and the compilation thereof, is the exclusive property of
              AliAzad Networks or its licensors and is protected by applicable
              copyright, trademark, and other intellectual property laws. You
              are granted a limited, non-exclusive, non-transferable,
              revocable license to access and view the Website for your
              internal business purposes only. You may not reproduce,
              distribute, modify, create derivative works from, publicly
              display, or commercially exploit any Content without the prior
              written consent of AliAzad Networks. Ownership of any
              deliverables created under an Agreement shall be governed by that
              Agreement.
            </p>
          </section>

          {/* 6 */}
          <section>
            <h2 className="mb-3 text-xl font-semibold text-neutral-950">
              6. Acceptable Use Policy
            </h2>
            <p>You agree not to, and not to permit any third party to:</p>
            <ul className="mt-2 list-disc space-y-2 pl-6">
              <li>
                Use the Website in any manner that violates any applicable law
                or regulation;
              </li>
              <li>
                Attempt to gain unauthorized access to any portion of the
                Website, server, or database;
              </li>
              <li>
                Introduce viruses, malware, or any other harmful code or
                material;
              </li>
              <li>
                Interfere with or disrupt the integrity or performance of the
                Website;
              </li>
              <li>
                Use automated means, including bots, scrapers, or crawlers, to
                access the Website without our express permission;
              </li>
              <li>
                Impersonate any person or entity or misrepresent your
                affiliation with any person or entity.
              </li>
            </ul>
          </section>

          {/* 7 */}
          <section>
            <h2 className="mb-3 text-xl font-semibold text-neutral-950">
              7. Confidentiality
            </h2>
            <p>
              Any non-public information disclosed by a Client to AliAzad
              Networks in connection with the Services shall be treated as
              confidential and used solely for the purpose of performing the
              Services. AliAzad Networks shall not disclose such information to
              any third party except as required by law or with the Client's
              prior written consent. This obligation shall survive the
              termination of any Agreement. Information submitted through the
              Website's contact forms shall be handled in accordance with our
              Privacy Policy.
            </p>
          </section>

          {/* 8 */}
          <section>
            <h2 className="mb-3 text-xl font-semibold text-neutral-950">
              8. Fees, Payment, and Taxes
            </h2>
            <p>
              Fees for Services shall be set forth in the applicable Agreement.
              Unless otherwise stated, all fees are exclusive of applicable
              taxes, levies, and duties. Invoices shall be payable within the
              period specified in the Agreement. Late payments may be subject to
              interest charges as permitted by applicable law. AliAzad Networks
              reserves the right to suspend Services for non-payment. All fees
              are non-refundable unless otherwise expressly provided in the
              Agreement.
            </p>
          </section>

          {/* 9 */}
          <section>
            <h2 className="mb-3 text-xl font-semibold text-neutral-950">
              9. Third-Party Services and Links
            </h2>
            <p>
              The Website may contain links to third-party websites or rely on
              third-party platforms, tools, or services (including cloud
              providers, payment gateways, and analytics providers). AliAzad
              Networks does not control and is not responsible for the content,
              privacy policies, or practices of any third party. Your use of
              third-party services is subject to their respective terms and
              conditions. AliAzad Networks shall not be liable for any loss or
              damage arising from your use of any third-party service.
            </p>
          </section>

          {/* 10 */}
          <section>
            <h2 className="mb-3 text-xl font-semibold text-neutral-950">
              10. Disclaimer of Warranties
            </h2>
            <p>
              The Website and all Content are provided on an "as is" and "as
              available" basis without warranties of any kind, either express
              or implied, including but not limited to implied warranties of
              merchantability, fitness for a particular purpose, and
              non-infringement. AliAzad Networks does not warrant that the
              Website will be uninterrupted, error-free, secure, or free of
              viruses or other harmful components. Any warranties regarding
              Services shall be expressly set forth in the applicable
              Agreement.
            </p>
          </section>

          {/* 11 */}
          <section>
            <h2 className="mb-3 text-xl font-semibold text-neutral-950">
              11. Limitation of Liability
            </h2>
            <p>
              To the maximum extent permitted by applicable law, AliAzad
              Networks, its directors, employees, partners, and affiliates
              shall not be liable for any indirect, incidental, special,
              consequential, or punitive damages, including loss of profits,
              data, or business opportunities, arising out of or in connection
              with your use of the Website or the Services, even if advised of
              the possibility of such damages. AliAzad Networks' total
              aggregate liability arising out of or relating to these Terms or
              the Services shall not exceed the total fees paid by you to
              AliAzad Networks in the twelve (12) months preceding the event
              giving rise to the claim.
            </p>
          </section>

          {/* 12 */}
          <section>
            <h2 className="mb-3 text-xl font-semibold text-neutral-950">
              12. Indemnification
            </h2>
            <p>
              You agree to indemnify, defend, and hold harmless AliAzad
              Networks, its officers, directors, employees, and agents from and
              against any and all claims, liabilities, damages, losses, and
              expenses (including reasonable attorneys' fees) arising out of or
              in any way connected with your access to or use of the Website,
              your violation of these Terms, or your infringement of any
              third-party rights.
            </p>
          </section>

          {/* 13 */}
          <section>
            <h2 className="mb-3 text-xl font-semibold text-neutral-950">
              13. Data Protection and Privacy
            </h2>
            <p>
              AliAzad Networks is committed to protecting your personal data.
              Our collection, use, and disclosure of personal information is
              governed by our Privacy Policy, which is incorporated into these
              Terms by reference. By using the Website, you consent to the
              processing of your information as described in the Privacy
              Policy. Where required, we implement appropriate technical and
              organizational measures to safeguard personal data in accordance
              with applicable data protection laws.
            </p>
          </section>

          {/* 14 */}
          <section>
            <h2 className="mb-3 text-xl font-semibold text-neutral-950">
              14. Term and Termination
            </h2>
            <p>
              These Terms shall remain in effect for as long as you access or
              use the Website. AliAzad Networks may suspend or terminate your
              access to the Website at any time, without notice, for any reason,
              including but not limited to a breach of these Terms. Upon
              termination, all provisions that by their nature should survive
              termination, including intellectual property, confidentiality,
              disclaimers, indemnity, and limitations of liability, shall
              survive.
            </p>
          </section>

          {/* 15 */}
          <section>
            <h2 className="mb-3 text-xl font-semibold text-neutral-950">
              15. Force Majeure
            </h2>
            <p>
              AliAzad Networks shall not be liable for any failure or delay in
              performance caused by events beyond its reasonable control,
              including but not limited to acts of God, natural disasters, war,
              terrorism, civil unrest, labor disputes, power outages, internet
              or telecommunications failures, or governmental actions.
            </p>
          </section>

          {/* 16 */}
          <section>
            <h2 className="mb-3 text-xl font-semibold text-neutral-950">
              16. Governing Law and Dispute Resolution
            </h2>
            <p>
              These Terms shall be governed by and construed in accordance with
              the laws of India, without regard to its conflict of law
              principles. Any dispute arising out of or in connection with
              these Terms shall first be attempted to be resolved through
              good-faith negotiation. If unresolved, the dispute shall be
              subject to the exclusive jurisdiction of the courts located in
              India. AliAzad Networks and the Client agree to cooperate in good
              faith to resolve any disputes.
            </p>
          </section>

          {/* 17 */}
          <section>
            <h2 className="mb-3 text-xl font-semibold text-neutral-950">
              17. Modifications to Terms
            </h2>
            <p>
              AliAzad Networks reserves the right to update or modify these
              Terms at any time without prior notice. Any changes will be
              effective upon posting to the Website, and the "Last updated" date
              will be revised accordingly. Your continued use of the Website
              following the posting of revised Terms constitutes your
              acceptance of the changes. We encourage you to review this page
              periodically.
            </p>
          </section>

          {/* 18 */}
          <section>
            <h2 className="mb-3 text-xl font-semibold text-neutral-950">
              18. Severability and Waiver
            </h2>
            <p>
              If any provision of these Terms is found to be invalid or
              unenforceable, the remaining provisions shall remain in full
              force and effect. The failure of AliAzad Networks to exercise any
              right or enforce any provision shall not constitute a waiver of
              that right or provision.
            </p>
          </section>

          {/* 19 */}
          <section>
            <h2 className="mb-3 text-xl font-semibold text-neutral-950">
              19. Entire Agreement
            </h2>
            <p>
              These Terms, together with any Agreement and our Privacy Policy,
              constitute the entire agreement between you and AliAzad Networks
              with respect to the Website and Services, and supersede all prior
              or contemporaneous communications and proposals, whether oral or
              written.
            </p>
          </section>

          {/* 20 */}
          <section>
            <h2 className="mb-3 text-xl font-semibold text-neutral-950">
              20. Contact Information
            </h2>
            <p>
              If you have any questions or concerns about these Terms, please
              contact us at:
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