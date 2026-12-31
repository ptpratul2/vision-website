import type { Metadata } from 'next';
import Link from 'next/link';
import { LegalPageShell } from '../../components/LegalPageShell';

export const metadata: Metadata = {
  title: 'Documentation | Vision HRMS',
  description:
    'Getting started with Vision HRMS — admin setup, Frappe HR backend, mobile app connection, and guides for employees and managers.',
};

const toc = [
  { id: 'overview', label: 'Overview' },
  { id: 'admin-getting-started', label: 'Admin getting started' },
  { id: 'backend-install', label: 'Backend on Frappe / ERPNext' },
  { id: 'connect-mobile', label: 'Connect the mobile app' },
  { id: 'employee-guide', label: 'Employee guide' },
  { id: 'manager-guide', label: 'Manager guide' },
  { id: 'faq', label: 'FAQ' },
  { id: 'support', label: 'Get support' },
] as const;

export default function DocsPage() {
  return (
    <LegalPageShell>
      <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mb-2">
        Vision Documentation
      </h1>
      <p className="text-slate-500 font-medium mb-8">
        Getting started guides based on Vision&apos;s published features and registration flows.
      </p>

      <nav
        aria-label="Table of contents"
        className="mb-10 p-5 rounded-2xl bg-cyan-50/80 border border-cyan-100 not-prose"
      >
        <p className="text-sm font-bold text-slate-800 mb-3">On this page</p>
        <ul className="text-sm space-y-2">
          {toc.map((item) => (
            <li key={item.id}>
              <a href={`#${item.id}`} className="text-cyan-700 hover:text-cyan-900 hover:underline">
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="prose prose-slate prose-cyan max-w-none">
        <h2 id="overview" className="text-2xl font-bold text-slate-800 scroll-mt-28">
          Overview
        </h2>
        <p>
          <strong>Vision</strong> is Octavision&apos;s enterprise mobile companion for HR and workforce management. It
          connects employees and managers to your organization&apos;s HR data: attendance with optional face and GPS
          validation, leave and comp-off workflows, shifts and holidays, payroll and salary slips, and expense claims on
          supported plans.
        </p>
        <p>
          Vision is designed for <strong>authorized personnel only</strong> — access is controlled by your employer.
          The mobile app is available on Android (8.0+) and iOS (14.0+); employees join by entering your company&apos;s{' '}
          <strong>company code</strong> after your workspace is provisioned.
        </p>
        <p>
          Plan tiers (Essential, Professional, Enterprise) determine which modules are active. See{' '}
          <Link href="/#pricing" className="text-cyan-600 hover:underline">
            pricing on the homepage
          </Link>{' '}
          for included seats, per-seat overage rates, and feature summaries.
        </p>

        <h2 id="admin-getting-started" className="text-2xl font-bold text-slate-800 mt-10 scroll-mt-28">
          Admin getting started
        </h2>
        <h3 className="text-xl font-bold text-slate-800 mt-6 mb-3">1. Subscribe or start a pilot</h3>
        <p>
          Register at{' '}
          <Link href="/get-started" className="text-cyan-600 hover:underline">
            Get started
          </Link>
          . Choose monthly or annual billing (annual is <strong>20% off</strong> the year, with <strong>no setup fee</strong>
          ), or start the <strong>14-day pilot</strong> for 10 employees with no card. Face check-in is included in the
          pilot when offered on the Professional tier as shown at registration.
        </p>
        <p>
          After payment or pilot activation, you receive a <strong>company code</strong>. Employees type this code in the
          Vision app. Octavision finishes provisioning your company site before daily HR work begins there, as described
          in the registration flow.
        </p>
        <h3 className="text-xl font-bold text-slate-800 mt-6 mb-3">2. Company setup</h3>
        <p>In your Frappe / ERPNext HR workspace (see below), configure:</p>
        <ul className="list-disc pl-5 space-y-2 mb-6">
          <li>Company legal name, branches, and HR settings</li>
          <li>Employee records with corporate email, employee ID, and reporting structure</li>
          <li>Role-based access so employees, shift leads, and HR managers see permitted views only</li>
        </ul>
        <h3 className="text-xl font-bold text-slate-800 mt-6 mb-3">3. Shifts and holidays</h3>
        <p>
          Define shift types and assignments so attendance and shift-request modules stay accurate. Maintain the holiday
          list so employees see official corporate and regional holidays in the app.
        </p>
        <h3 className="text-xl font-bold text-slate-800 mt-6 mb-3">4. Leave policies</h3>
        <p>
          Configure leave types, balances, and approval workflows. Vision surfaces remaining balances, applications, and
          manager approvals in the mobile leave module; comp-off requests tie to weekend or extra-duty work per your
          policy.
        </p>
        <h3 className="text-xl font-bold text-slate-800 mt-6 mb-3">5. Face and geofence (Professional+)</h3>
        <p>
          Where your plan includes face check-in and GPS geofencing, enroll employees for face templates and set
          geofence boundaries for premises or authorized client sites. The app validates location at punch time and
          includes anti-spoof checks as described on the{' '}
          <Link href="/#security" className="text-cyan-600 hover:underline">
            Security &amp; Geo
          </Link>{' '}
          section of our site.
        </p>

        <h2 id="backend-install" className="text-2xl font-bold text-slate-800 mt-10 scroll-mt-28">
          Installing the backend on Frappe / ERPNext + Frappe HR
        </h2>
        <p>
          Vision&apos;s server-side HR data lives on a <strong>Frappe Framework</strong> site with{' '}
          <strong>ERPNext</strong> and <strong>Frappe HR</strong> (HRMS) modules. Octavision-hosted subscriptions
          receive a managed workspace; self-hosted or marketplace deployments install the Vision HRMS Frappe app on your
          own bench.
        </p>
        <p>Typical self-hosted steps at a high level:</p>
        <ol className="list-decimal pl-5 space-y-2 mb-6">
          <li>Run a supported Frappe bench with ERPNext and HRMS installed per Frappe documentation.</li>
          <li>Install the Vision HRMS backend app from the Frappe Cloud Marketplace listing (or your provided package).</li>
          <li>Run migrations, set site URL and SSL, and create HR users with appropriate roles.</li>
          <li>Enable modules that match your Vision plan (attendance, leave, payroll, expenses on Enterprise).</li>
          <li>Generate or note the <strong>company code</strong> and API settings used by the mobile app to sync data.</li>
        </ol>
        <p className="italic bg-slate-50 text-slate-700 p-4 rounded-xl border border-slate-200">
          Exact install commands follow the marketplace app README for your version. Contact{' '}
          <Link href="/support" className="text-cyan-600 hover:underline">
            support
          </Link>{' '}
          if you need help matching your bench version to the published app.
        </p>

        <h2 id="connect-mobile" className="text-2xl font-bold text-slate-800 mt-10 scroll-mt-28">
          Connect the mobile app
        </h2>
        <ol className="list-decimal pl-5 space-y-2 mb-6">
          <li>
            Install Vision from the{' '}
            <a
              href="https://play.google.com/store/apps/details?id=in.octavision.vision"
              className="text-cyan-600 hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              Google Play Store
            </a>{' '}
            or from the{' '}
            <a
              href="https://apps.apple.com/in/app/vision-hrms/id6843890818"
              className="text-cyan-600 hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              Apple App Store
            </a>.
          </li>
          <li>Open the app and enter your <strong>company code</strong> exactly as shown after registration or in the Account portal.</li>
          <li>Sign in with credentials issued by your HR administrator.</li>
          <li>Grant camera and location permissions when prompted if your organization uses face or GPS attendance.</li>
          <li>Complete face enrollment if required before your first geofenced check-in.</li>
        </ol>

        <h2 id="employee-guide" className="text-2xl font-bold text-slate-800 mt-10 scroll-mt-28">
          Employee guide
        </h2>
        <h3 className="text-xl font-bold text-slate-800 mt-6 mb-3">Attendance</h3>
        <p>
          Check in and out from the home screen when inside an authorized geofence. View daily work hours and punch logs
          in the Attendance module. If a punch is missing, submit an <strong>Attendance Req</strong> to regularize logs
          for manager review.
        </p>
        <h3 className="text-xl font-bold text-slate-800 mt-6 mb-3">Leave and comp-off</h3>
        <p>
          Apply for leave from the Leave module and track approval status. Request <strong>comp-off</strong> credit when
          your policy allows compensatory leave for weekend or extra duty. Browse the holiday calendar for upcoming
          national and corporate holidays.
        </p>
        <h3 className="text-xl font-bold text-slate-800 mt-6 mb-3">Shifts</h3>
        <p>Use <strong>Shift Req</strong> to view schedules and request shift swaps with colleagues where enabled.</p>
        <h3 className="text-xl font-bold text-slate-800 mt-6 mb-3">Payroll</h3>
        <p>
          Open the Payroll module for monthly payslips and related tax documents your company publishes. Figures come
          from your employer&apos;s payroll run in ERPNext.
        </p>
        <h3 className="text-xl font-bold text-slate-800 mt-6 mb-3">Expenses</h3>
        <p>
          On plans that include expenses, submit bills from <strong>Expense Claim</strong>, including camera capture for
          receipts. Approval follows your company workflow.
        </p>
        <h3 className="text-xl font-bold text-slate-800 mt-6 mb-3">Helpdesk</h3>
        <p>
          Enterprise customers can raise <strong>Helpdesk</strong> tickets from the app for IT and HR support queries
          configured by your administrator.
        </p>

        <h2 id="manager-guide" className="text-2xl font-bold text-slate-800 mt-10 scroll-mt-28">
          Manager guide
        </h2>
        <p>
          Managers and shift leads see team-scoped data according to role-based access. At a high level you can:
        </p>
        <ul className="list-disc pl-5 space-y-2 mb-6">
          <li>Approve or reject leave, comp-off, attendance regularization, shift requests, and expense claims routed to you</li>
          <li>Review team attendance and punch patterns for your direct reports</li>
          <li>Coordinate with HR on geofence, shift, and policy changes that affect your team</li>
        </ul>
        <p>
          Detailed approval screens follow the same modules employees use, with additional actions when you have manager
          permissions in Frappe HR.
        </p>

        <h2 id="faq" className="text-2xl font-bold text-slate-800 mt-10 scroll-mt-28">
          FAQ
        </h2>
        <h3 className="text-lg font-bold text-slate-800 mt-4 mb-2">Does Vision store photos of my face?</h3>
        <p>
          No photographs are stored. The app converts a live camera frame into a numerical face template for check-in
          verification. See the{' '}
          <Link href="/privacy" className="text-cyan-600 hover:underline">
            Privacy Policy
          </Link>{' '}
          for full biometric governance.
        </p>
        <h3 className="text-lg font-bold text-slate-800 mt-4 mb-2">Why was my check-in rejected?</h3>
        <p>
          Common causes include being outside the geofence, failed face match, or disabled permissions for camera or
          location. Mock-location detection may also block punches.
        </p>
        <h3 className="text-lg font-bold text-slate-800 mt-4 mb-2">How do I change our plan or seat count?</h3>
        <p>
          Use the{' '}
          <Link href="/account" className="text-cyan-600 hover:underline">
            Account
          </Link>{' '}
          page with your company code and admin email. Your company code stays the same after plan changes.
        </p>
        <h3 className="text-lg font-bold text-slate-800 mt-4 mb-2">Is there a free trial?</h3>
        <p>
          Yes — a <strong>14-day pilot</strong> for 10 employees with no card is offered as shown on{' '}
          <Link href="/get-started" className="text-cyan-600 hover:underline">
            Get started
          </Link>
          .
        </p>

        <h2 id="support" className="text-2xl font-bold text-slate-800 mt-10 scroll-mt-28">
          Get support
        </h2>
        <p>
          For technical issues, billing questions, or provisioning help, visit{' '}
          <Link href="/support" className="text-cyan-600 hover:underline">
            Vision Support
          </Link>{' '}
          or email{' '}
          <a href="mailto:info@octavision.in" className="text-cyan-600 hover:underline">
            info@octavision.in
          </a>
          .
        </p>
      </div>
    </LegalPageShell>
  );
}