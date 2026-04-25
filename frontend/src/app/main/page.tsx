import Link from 'next/link';
import { logtoClient } from '@/lib/logto/logto';

export default async function MainPage() {
  const { isAuthenticated } = await logtoClient.getLogtoContext();

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-zinc-950 text-white">
      <div className="z-10 max-w-5xl w-full items-center justify-between font-mono text-sm">
        <h1 className="text-4xl font-bold mb-8 text-center text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
          Antigravity SaaS Platform
        </h1>
        <div className="flex flex-col gap-4 text-center items-center">
          <p className="text-zinc-400 max-w-md">
            This is the global landing page. From here, users can navigate to their specific tenant subdomains or super admins can access the central management console.
          </p>
          <div className="mt-8 flex gap-4">
            {isAuthenticated ? (
              <>
                <Link href="/admin" className="px-6 py-3 rounded-md bg-emerald-600 hover:bg-emerald-700 transition-colors font-medium">
                  Yönetim Paneline Git
                </Link>
                {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
                <a href="/api/logto/sign-out" className="px-6 py-3 rounded-md border border-zinc-700 hover:border-zinc-500 transition-colors font-medium">
                  Çıkış Yap
                </a>
              </>
            ) : (
              // eslint-disable-next-line @next/next/no-html-link-for-pages
              <a href="/api/logto/sign-in" className="px-6 py-3 rounded-md bg-blue-600 hover:bg-blue-700 transition-colors font-medium">
                Super Admin Girişi (Logto)
              </a>
            )}
            <Link href="http://tenant1.localhost:3000" className="px-6 py-3 rounded-md border border-zinc-700 hover:border-zinc-500 transition-colors font-medium">
              Tenant 1 (Test) Git
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
