'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useState } from 'react';

// Zod Schema for validation
const settingsSchema = z.object({
  tenantName: z.string().min(3, { message: 'Tenant adı en az 3 karakter olmalıdır.' }),
  supportEmail: z.string().email({ message: 'Geçerli bir e-posta adresi giriniz.' }),
});

type SettingsFormValues = z.infer<typeof settingsSchema>;

export function SettingsForm({ initialData }: { initialData: { tenantName: string; supportEmail: string } }) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SettingsFormValues>({
    // @ts-expect-error Zod version mismatch with hookform resolvers
    resolver: zodResolver(settingsSchema),
    defaultValues: initialData,
  });

  const onSubmit = async (data: SettingsFormValues) => {
    setIsSubmitting(true);
    setSuccessMsg('');
    
    // Simüle edilmiş API isteği
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    console.log('Saved settings:', data);
    setSuccessMsg('Ayarlar başarıyla güncellendi.');
    setIsSubmitting(false);
  };

  return (
    <Card className="w-full max-w-2xl">
      <CardHeader>
        <CardTitle>Genel Ayarlar</CardTitle>
        <CardDescription>
          Tenant profilinizi ve iletişim bilgilerinizi buradan yönetin.
        </CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit(onSubmit)}>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="tenantName">Kurum/Firma Adı</Label>
            <Input id="tenantName" {...register('tenantName')} />
            {errors.tenantName && (
              <p className="text-sm text-red-500 font-medium">{errors.tenantName.message}</p>
            )}
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="supportEmail">Destek E-posta Adresi</Label>
            <Input id="supportEmail" type="email" {...register('supportEmail')} />
            {errors.supportEmail && (
              <p className="text-sm text-red-500 font-medium">{errors.supportEmail.message}</p>
            )}
          </div>
          
          {successMsg && (
            <div className="p-3 bg-green-50 text-green-700 text-sm font-medium rounded-md">
              {successMsg}
            </div>
          )}
        </CardContent>
        <CardFooter className="flex justify-end border-t pt-6">
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Kaydediliyor...' : 'Değişiklikleri Kaydet'}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
