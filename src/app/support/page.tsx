import type { Metadata } from 'next';
import Link from 'next/link';
import { LegalPageShell } from '../../components/LegalPageShell';

export const metadata: Metadata = {
  title: 'Support | Vision HRMS',
  description:
    'Contact Octavision support for Vision HRMS — email, phone, and tips for faster help with attendance, leave, payroll, and workspace issues.',
};

export default function SupportPage() {
  return (
    <LegalPageShell>
      <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mb-2">
        Vision Support
      </h1>
      <p className="text-slate-500 font-medium mb-10">
        We help employers and administrators get the most from Vision HRMS.
      </p>

      <div className="prose prose-slate prose-cyan max-w-none">
        <h3 className="text-xl font-bold text-slate-800 mt-0 mb-3">How to reach us</h3>
        <div className="grid gap-4 sm:grid-cols-2 not-prose mb-8">
          <a
            href="mailto:info@octavision.in"
            className="block p-5 rounded-2xl border border-slate-200 bg-slate-50 hover:border-cyan-200 hover:bg-cyan-50/50 transition-colors"
          >
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 mb-1">Email</p>
            <p className="font-bold text-slate-900">info@octavision.in</p>
          </a>
          <a
            href="tel:+918527848873"
            className="block p-5 rounded-2xl border border-slate-200 bg-slate-50 hover:border-emerald-200 hover:bg-emerald-50/50 transition-colors"
          >
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 mb-1">Phone / WhatsApp</p>
            <p className="font-bold text-slate-900">+91 8527848873</p>
          </a>
        </div>

        <h3 className="text-xl font-bold text-slate-800 mt-8 mb-3">Response expectations</h3>
        <p>
          Our public pricing describes a <strong>4-hour SLA</strong> for customers on the <strong>Enterprise</strong>{' '}
          plan. Other plans receive commercially reasonable support by email and phone; we do not publish fixed
          response-time guarantees for Essential or Professional tiers on this site.
        </p>

        <h3 className="text-xl font-bold text-slate-800 mt-8 mb-3">What to include in your message</h3>
        <p>Faster resolution usually starts with clear context. When you contact us, please include:</p>
        <ul className="list-disc pl-5 space-y-2 mb-6">
          <li>
            Your <strong>company code</strong> (the code employees enter in the Vision app) and registered admin email
          </li>
          <li>Plan name (Essential, Professional, or Enterprise) and whether you are on monthly, annual, or pilot billing</li>
          <li>A short description of the issue, when it started, and whether it affects one user or many</li>
          <li>For mobile issues: device model, OS version (Android 8.0+ or iOS 14.0+), and app version if known</li>
          <li>For attendance or GPS issues: whether face check-in or geofencing is enabled, and any error text shown in the app</li>
          <li>Screenshots or screen recordings when safe to share (avoid attaching unrelated personal data)</li>
        </ul>
        <p className="italic text-slate-500">
          For payroll figures, leave balances, or approval decisions, your HR administrator or manager is often the
          first point of contact; Octavision assists with platform configuration and technical problems.
        </p>

        <h3 className="text-xl font-bold text-slate-800 mt-8 mb-3">Self-service resources</h3>
        <ul className="list-disc pl-5 space-y-2 mb-6">
          <li>
            <Link href="/docs" className="text-cyan-600 hover:underline">
              Documentation
            </Link>{' '}
            — setup guides for admins, employees, and managers
          </li>
          <li>
            <Link href="/privacy" className="text-cyan-600 hover:underline">
              Privacy Policy
            </Link>{' '}
            — how workplace data is processed
          </li>
          <li>
            <Link href="/terms" className="text-cyan-600 hover:underline">
              Terms of Service
            </Link>{' '}
            — subscription and acceptable use terms
          </li>
        </ul>

        <h3 className="text-xl font-bold text-slate-800 mt-8 mb-3">Contact form</h3>
        <p>
          You can also reach us through the homepage contact form at{' '}
          <Link href="/#contact" className="text-cyan-600 hover:underline">
            vision.octavision.in/#contact
          </Link>
          . Include the same details listed above so we can route your request quickly.
        </p>
      </div>
    </LegalPageShell>
  );
}