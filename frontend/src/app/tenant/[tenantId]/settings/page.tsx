import { SettingsForm } from '@/components/settings-form';

export default async function SettingsPage({ params }: { params: Promise<{ tenantId: string }> }) {
  const { tenantId } = await params;
  
  // Gerçek uygulamada DB'den çekilecek
  const mockData = {
    tenantName: tenantId.toUpperCase() + ' Corp',
    supportEmail: `support@${tenantId}.com`,
  };

  return (
    <div className="space-y-6 max-w-5xl">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Ayarlar</h1>
        <p className="text-muted-foreground mt-2">
          Tenant yapılandırmanızı ve profil tercihlerinizi yönetin.
        </p>
      </div>

      <div className="mt-8">
        <SettingsForm initialData={mockData} />
      </div>
    </div>
  );
}
