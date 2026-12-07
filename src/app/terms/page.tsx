import type { Metadata } from 'next';
import Link from 'next/link';
import { LegalPageShell } from '../../components/LegalPageShell';

export const metadata: Metadata = {
  title: 'Terms of Service | Vision HRMS',
  description:
    'Terms of Service for Vision HRMS by Octavision Software Solutions Private Limited — subscriptions, acceptable use, and service terms.',
};

const EFFECTIVE_DATE = 'December 7, 2026';

export default function TermsOfServicePage() {
  return (
    <LegalPageShell>
      <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mb-2">
        Terms of Service
      </h1>
      <p className="text-slate-500 font-medium mb-10">Effective Date: {EFFECTIVE_DATE}</p>

      <div className="prose prose-slate prose-cyan max-w-none">
        <p>
          These Terms of Service (&quot;Terms&quot;) govern your access to and use of <strong>Vision</strong>, the
          mobile HRMS application and related hosted services provided by{' '}
          <strong>Octavision Software Solutions Private Limited</strong> (&quot;Octavision,&quot; &quot;we,&quot;
          &quot;us,&quot; or &quot;our&quot;). By registering for Vision, using the mobile app, or accessing a
          company workspace provisioned through our service, you agree to these Terms on behalf of yourself and, where
          applicable, the organization you represent.
        </p>

        <h3 className="text-xl font-bold text-slate-800 mt-8 mb-3">1. Acceptance</h3>
        <p>
          If you do not agree to these Terms, do not use Vision. Employers that subscribe on behalf of their workforce
          represent that they have authority to bind their organization and to procure any employee consents required
          for HR processing described in our{' '}
          <Link href="/privacy" className="text-cyan-600 hover:underline">
            Privacy Policy
          </Link>
          .
        </p>

        <h3 className="text-xl font-bold text-slate-800 mt-8 mb-3">2. The Service</h3>
        <p>
          Vision is an enterprise HR and workforce management solution consisting of (a) a mobile companion app for
          employees and managers on iOS and Android, and (b) a Frappe / ERPNext-based backend (with Frappe HR
          capabilities) that powers attendance, leave, payroll, and related HR workflows for your organization.
        </p>
        <p>Depending on your plan and configuration, Vision may include:</p>
        <ul className="list-disc pl-5 space-y-2 mb-6">
          <li>
            Attendance with face verification and GPS geofencing, including attendance regularization requests
          </li>
          <li>Leave applications, comp-off requests, shift schedules, shift swap requests, and holiday calendars</li>
          <li>Payroll visibility, salary slips, and expense claim submission</li>
          <li>Manager and HR tooling for approvals, team attendance visibility, and role-based access</li>
          <li>Enterprise-tier features such as expenses, helpdesk, and enhanced support response targets where stated on our pricing pages</li>
        </ul>
        <p>
          Feature availability depends on your subscription plan. Public pricing on{' '}
          <Link href="/#pricing" className="text-cyan-600 hover:underline">
            our website
          </Link>{' '}
          describes plan inclusions at a high level; your order and workspace configuration are authoritative for your
          deployment.
        </p>

        <h3 className="text-xl font-bold text-slate-800 mt-8 mb-3">3. Accounts and Customer Responsibilities</h3>
        <p>
          Vision is provisioned for authorized personnel of subscribing employers. Each company receives a unique{' '}
          <strong>company code</strong> used in the mobile app to connect to the correct workspace.
        </p>
        <ul className="list-disc pl-5 space-y-2 mb-6">
          <li>
            <strong>Employer obligations:</strong> You are responsible for employee data you or your administrators
            load into Vision, for informing employees about workplace monitoring features (such as face check-in and
            GPS validation) where required by law, and for obtaining valid consent or another lawful basis for
            processing. See our{' '}
            <Link href="/privacy" className="text-cyan-600 hover:underline">
              Privacy Policy
            </Link>{' '}
            for how Octavision processes data as a service provider.
          </li>
          <li>
            <strong>Accurate registration:</strong> Subscription registrants must provide accurate company and
            billing contact details.
          </li>
          <li>
            <strong>Credentials:</strong> You must safeguard admin access, company codes, and verification codes sent
            to registered emails. Notify us promptly of suspected unauthorized access at{' '}
            <a href="mailto:info@octavision.in" className="text-cyan-600 hover:underline">
              info@octavision.in
            </a>
            .
          </li>
          <li>
            <strong>Employee use:</strong> End users may only access Vision as permitted by their employer. The app is
            not intended for children under 13.
          </li>
        </ul>

        <h3 className="text-xl font-bold text-slate-800 mt-8 mb-3">4. Subscriptions and Billing</h3>
        <p>
          Paid plans are offered on a <strong>monthly</strong> or <strong>annual</strong> basis. As stated on our
          website, <strong>annual billing is 20% off</strong> the equivalent year of monthly fees, paid upfront. There
          is <strong>no setup fee</strong>.
        </p>
        <p>
          We also offer a <strong>14-day pilot</strong> for up to 10 employees with no card required, as described on
          our pricing and registration flows. Pilot terms (duration, seat count, and included plan tier) match what is
          shown at checkout.
        </p>
        <p>
          Fees, included seats, and per-seat overage rates are those displayed on our website and confirmation emails
          at the time of purchase (Essential, Professional, and Enterprise tiers). Payments are processed through our
          third-party payment provider. Subscriptions renew according to the billing cycle you select unless cancelled
          as described below.
        </p>
        <p className="italic text-slate-500">
          Unless explicitly stated on our website or in a signed order form, we do not guarantee refunds for partial
          billing periods. Contact us to discuss account changes or cancellation.
        </p>

        <h3 className="text-xl font-bold text-slate-800 mt-8 mb-3">5. Acceptable Use</h3>
        <p>You agree not to:</p>
        <ul className="list-disc pl-5 space-y-2 mb-6">
          <li>Use Vision in violation of applicable law or employment regulations</li>
          <li>Attempt to bypass security, geofencing, face verification, or role-based access controls</li>
          <li>Upload malware, scrape or overload our systems, or interfere with other customers&apos; workspaces</li>
          <li>Reverse engineer the mobile app except where permitted by law</li>
          <li>Resell or sublicense the hosted service without our written consent</li>
        </ul>
        <p>
          We may suspend access for conduct that threatens platform integrity or other users, after notice where
          practicable.
        </p>

        <h3 className="text-xl font-bold text-slate-800 mt-8 mb-3">6. Intellectual Property and Licence</h3>
        <p>
          The <strong>Vision brand</strong>, website content, mobile application binaries, and the{' '}
          <strong>hosted multi-tenant service</strong> operated by Octavision are our proprietary property or that of
          our licensors. Subject to these Terms and your active subscription, we grant your organization a limited,
          non-exclusive, non-transferable right to use Vision for internal HR operations.
        </p>
        <p>
          The <strong>Frappe-based backend application</strong> used in self-hosted or marketplace deployments is
          provided under the <strong>MIT License</strong> where applicable to that open-source software; use of
          open-source components remains subject to their respective licences. Open-source rights do not grant rights
          to Octavision&apos;s trademarks, hosted infrastructure, or the Vision mobile client.
        </p>

        <h3 className="text-xl font-bold text-slate-800 mt-8 mb-3">7. Availability and Support</h3>
        <p>
          We operate Vision with commercially reasonable efforts toward availability and security. Scheduled
          maintenance or factors outside our control (including third-party cloud or payment outages) may cause
          intermittent interruptions.
        </p>
        <p>
          Support is available via{' '}
          <Link href="/support" className="text-cyan-600 hover:underline">
            /support
          </Link>{' '}
          and the contact details below. Our public pricing notes a <strong>4-hour SLA</strong> for the{' '}
          <strong>Enterprise</strong> plan only; other plans do not include a published response-time guarantee unless
          agreed in writing.
        </p>

        <h3 className="text-xl font-bold text-slate-800 mt-8 mb-3">8. Termination and Data Export</h3>
        <p>
          You may stop using Vision by cancelling your subscription through your account workflows or by contacting
          us. We may terminate or suspend service for material breach, non-payment, or legal necessity.
        </p>
        <p>
          Upon termination, access to the mobile app and hosted workspace will end after any notice period we
          communicate. Employers should export payroll, attendance, and HR records they need through Frappe / ERPNext
          export tools or by requesting assistance during a reasonable wind-down window. We delete or anonymize hosted
          data according to our retention practices and your instructions where required by law.
        </p>

        <h3 className="text-xl font-bold text-slate-800 mt-8 mb-3">9. Disclaimers</h3>
        <p>
          Vision is provided <strong>&quot;as is&quot;</strong> and <strong>&quot;as available.&quot;</strong> To the
          fullest extent permitted by law, we disclaim warranties of merchantability, fitness for a particular purpose,
          and non-infringement. We do not warrant that payroll calculations, attendance adjudication, or manager
          approvals will meet every statutory requirement in your jurisdiction; employers remain responsible for HR
          compliance and final decisions.
        </p>

        <h3 className="text-xl font-bold text-slate-800 mt-8 mb-3">10. Limitation of Liability</h3>
        <p>
          To the maximum extent permitted by applicable law, Octavision and its directors, employees, and suppliers will
          not be liable for indirect, incidental, special, consequential, or punitive damages, or for loss of profits,
          data, or goodwill arising from use of Vision.
        </p>
        <p>
          Our aggregate liability for claims relating to Vision in any twelve-month period is limited to the fees you
          paid to Octavision for the service in that period, except where liability cannot be limited under Indian law.
        </p>

        <h3 className="text-xl font-bold text-slate-800 mt-8 mb-3">11. Governing Law and Jurisdiction</h3>
        <p>
          These Terms are governed by the laws of <strong>India</strong>. Subject to applicable mandatory consumer
          protections, courts at <strong>Ballia, Uttar Pradesh, India</strong> shall have exclusive jurisdiction over
          disputes arising from these Terms or Vision.
        </p>

        <h3 className="text-xl font-bold text-slate-800 mt-8 mb-3">12. Changes</h3>
        <p>
          We may update these Terms to reflect product, pricing, or legal changes. We will post the revised Terms on
          this page with an updated effective date. Continued use after changes become effective constitutes acceptance
          of the revised Terms.
        </p>

        <h3 className="text-xl font-bold text-slate-800 mt-8 mb-3">13. Contact</h3>
        <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 my-6">
          <p className="font-bold text-slate-900 mb-1">Octavision Software Solutions Private Limited</p>
          <p className="text-sm text-slate-600 mb-3">
            166 K Kundail Dhala Kundail Niyamat Ali Sonadeeh Marg Belthara Road, Ballia, Uttar Pradesh 221715, India
          </p>
          <p>
            Email:{' '}
            <a href="mailto:info@octavision.in" className="text-cyan-600 hover:underline">
              info@octavision.in
            </a>
          </p>
          <p>
            Phone / WhatsApp:{' '}
            <a href="tel:+918527848873" className="text-cyan-600 hover:underline">
              +91 8527848873
            </a>
          </p>
        </div>
      </div>
    </LegalPageShell>
  );
}