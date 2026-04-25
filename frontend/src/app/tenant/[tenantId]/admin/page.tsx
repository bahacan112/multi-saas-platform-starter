import { logtoClient } from '@/lib/logto/logto';
import Link from 'next/link';
import { redirect } from 'next/navigation';

export default async function TenantAdminPage({ params }: { params: Promise<{ tenantId: string }> }) {
  const { tenantId } = await params;
  const { isAuthenticated } = await logtoClient.getLogtoContext();
  if (!isAuthenticated) {
    redirect('/api/logto/sign-in');
  }

  return (
    <div className="min-h-screen bg-white p-8 border-t-4 border-blue-600">
      <header className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-zinc-900 capitalize">{tenantId} Yönetimi</h1>
          <p className="text-zinc-500">Tenant-spesifik ayarlar ve erişim denetimi (RBAC).</p>
        </div>
        <Link href={`/tenant/${tenantId}`} className="text-blue-600 hover:underline font-medium text-sm">
          &larr; Tenant Anasayfasına Dön
        </Link>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-zinc-50 p-6 rounded-xl border border-zinc-200">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">Tenant Kullanıcıları</h2>
            <button className="text-sm bg-blue-600 text-white px-3 py-1.5 rounded hover:bg-blue-700 transition">Davet Et</button>
          </div>
          <table className="w-full text-sm text-left text-zinc-600">
            <thead className="text-xs text-zinc-700 uppercase bg-zinc-100">
              <tr>
                <th className="px-4 py-3 rounded-tl-lg">Kullanıcı</th>
                <th className="px-4 py-3">Rol</th>
                <th className="px-4 py-3 rounded-tr-lg text-right">İşlem</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-zinc-100">
                <td className="px-4 py-3 font-medium text-zinc-900">ekrem@example.com</td>
                <td className="px-4 py-3"><span className="bg-blue-100 text-blue-800 text-xs px-2 py-0.5 rounded">Admin</span></td>
                <td className="px-4 py-3 text-right"><button className="text-blue-600 hover:underline">Düzenle</button></td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-zinc-900">user@example.com</td>
                <td className="px-4 py-3"><span className="bg-zinc-200 text-zinc-800 text-xs px-2 py-0.5 rounded">Editor</span></td>
                <td className="px-4 py-3 text-right"><button className="text-blue-600 hover:underline">Düzenle</button></td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="bg-zinc-50 p-6 rounded-xl border border-zinc-200">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">İzole Veritabanı Durumu</h2>
          </div>
          <div className="space-y-4">
            <div className="flex justify-between p-3 bg-white border border-zinc-100 rounded">
              <span className="text-zinc-600">Kullanılan Şema</span>
              <span className="font-mono text-sm bg-zinc-100 px-2 py-1 rounded">tenant_{tenantId}</span>
            </div>
            <div className="flex justify-between p-3 bg-white border border-zinc-100 rounded">
              <span className="text-zinc-600">Toplam Kayıt</span>
              <span className="font-medium text-sm">142 satır</span>
            </div>
          </div>
          <p className="mt-4 text-xs text-zinc-500">Bu veriler sadece bu tenant&apos;a aittir ve fiziksel olarak diğerlerinden izole edilmiştir.</p>
        </div>
      </div>
    </div>
  );
}
