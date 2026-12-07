import React from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

const footerLinks = [
  { href: '/docs', label: 'Documentation' },
  { href: '/support', label: 'Support' },
  { href: '/terms', label: 'Terms of Service' },
  { href: '/privacy', label: 'Privacy Policy' },
] as const;

export function LegalPageShell({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-cyan-200">
      <nav className="sticky top-0 z-40 bg-white/80 backdrop-blur-xl border-b border-slate-200/80 px-4 sm:px-8 py-4 transition-all">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-1">
            <div className="w-8 h-8 flex items-center justify-center relative">
              <img src="/vision-logo.png" alt="Vision Logo" className="w-full h-full object-contain" />
            </div>
            <div className="z-10 ml-2 mt-1">
              <span className="text-lg font-extrabold tracking-tight text-slate-800 leading-none">
                Vision
              </span>
            </div>
          </Link>

          <Link
            href="/"
            className="flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-cyan-600 transition-colors bg-slate-100 hover:bg-cyan-50 px-4 py-2 rounded-full"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
        </div>
      </nav>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-12 md:py-20">
        <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-sm border border-slate-200/60">
          {children}
        </div>
      </main>

      <footer className="border-t border-slate-200 bg-slate-100 py-8 px-4 text-center text-slate-500 text-sm">
        <div className="max-w-4xl mx-auto flex flex-col gap-4">
          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-cyan-600 transition-colors">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-1 opacity-75">
              <div className="w-5 h-5 flex items-center justify-center relative">
                <img src="/vision-logo.png" alt="Vision Logo" className="w-full h-full object-contain grayscale" />
              </div>
              <span className="font-bold leading-none ml-1">Vision</span>
            </div>
            <div>© Octavision. All rights reserved.</div>
          </div>
        </div>
      </footer>
    </div>
  );
}