import { logtoClient } from '@/lib/logto/logto';
import { redirect } from 'next/navigation';
import { NextRequest } from 'next/server';

export async function GET(request: NextRequest) {
  const host = request.headers.get('host') || 'localhost:3000';
  const protocol = request.headers.get('x-forwarded-proto') || 'http';
  
  // URL objesinden path ve search parametrelerini (code, state) alıyoruz
  const urlObj = new URL(request.url);
  const fullUrl = `${protocol}://${host}${urlObj.pathname}${urlObj.search}`;

  await logtoClient.handleSignInCallback(fullUrl);
  redirect('/');
}
