import { logtoClient } from '@/lib/logto/logto';
import { redirect } from 'next/navigation';
import { NextRequest } from 'next/server';

export async function GET(request: NextRequest) {
  const host = request.headers.get('host') || 'localhost:3000';
  const protocol = request.headers.get('x-forwarded-proto') || 'http';
  const postSignOutUrl = `${protocol}://${host}/`;

  const url = await logtoClient.handleSignOut(postSignOutUrl);
  redirect(url);
}
