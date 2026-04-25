import { logtoClient } from '@/lib/logto/logto';
import Link from 'next/link';
import { redirect } from 'next/navigation';

export default async function SuperAdminPage() {
  const { isAuthenticated } = await logtoClient.getLogtoContext();
  if (!isAuthenticated) {
    redirect('/api/logto/sign-in');
  }
  
  // Burada Logto tarafında kullanıcının Super Admin olup olmadığı kontrol edilebilir
  // Örnek: if (!claims.roles?.includes('SuperAdmin')) return <Unauthorized />

  return (
    <div className="min-h-screen bg-zinc-50 p-8">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-zinc-900">Süper Admin Paneli</h1>
        <p className="text-zinc-500">Global sistem yönetimi ve Tenant orkestrasyonu.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-xl border border-zinc-200 shadow-sm">
          <h2 className="text-xl font-semibold mb-4">Tenant Listesi</h2>
          <ul className="space-y-3">
            <li className="flex justify-between items-center p-3 bg-zinc-50 rounded-lg border border-zinc-100">
              <div>
                <p className="font-medium">Acme Corp</p>
                <p className="text-xs text-zinc-500">tenant_acme | 12 Users</p>
              </div>
              <Link href="http://acme.localhost:3000/admin" className="text-blue-600 hover:underline text-sm font-medium">Yönet</Link>
            </li>
            <li className="flex justify-between items-center p-3 bg-zinc-50 rounded-lg border border-zinc-100">
              <div>
                <p className="font-medium">Omega Inc</p>
                <p className="text-xs text-zinc-500">tenant_omega | 5 Users</p>
              </div>
              <Link href="http://omega.localhost:3000/admin" className="text-blue-600 hover:underline text-sm font-medium">Yönet</Link>
            </li>
          </ul>
          <button className="mt-4 w-full py-2 bg-zinc-900 text-white rounded-md text-sm font-medium hover:bg-zinc-800 transition-colors">
            + Yeni Tenant Oluştur
          </button>
        </div>

        <div className="bg-white p-6 rounded-xl border border-zinc-200 shadow-sm">
          <h2 className="text-xl font-semibold mb-4">Global Roller (RBAC)</h2>
          <p className="text-sm text-zinc-600 mb-4">Sistem genelinde geçerli olan ana rol şablonları.</p>
          <div className="space-y-3">
            <div className="p-3 border border-zinc-200 rounded-lg flex justify-between">
              <span>Admin</span>
              <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">Aktif</span>
            </div>
            <div className="p-3 border border-zinc-200 rounded-lg flex justify-between">
              <span>Editor</span>
              <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">Aktif</span>
            </div>
            <div className="p-3 border border-zinc-200 rounded-lg flex justify-between">
              <span>Viewer</span>
              <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">Aktif</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
