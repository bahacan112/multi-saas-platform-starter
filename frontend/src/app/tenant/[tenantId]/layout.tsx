import { logtoClient } from '@/lib/logto/logto';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { LayoutDashboard, Settings, Users, Database, LogOut, Menu } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

export default async function TenantLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ tenantId: string }>;
}) {
  const { tenantId } = await params;
  const { isAuthenticated, claims } = await logtoClient.getLogtoContext();

  if (!isAuthenticated) {
    redirect('/api/logto/sign-in');
  }

  const navItems = [
    { name: 'Dashboard', href: `/tenant/${tenantId}`, icon: LayoutDashboard },
    { name: 'Users', href: `/tenant/${tenantId}/users`, icon: Users },
    { name: 'Database', href: `/tenant/${tenantId}/database`, icon: Database },
    { name: 'Settings', href: `/tenant/${tenantId}/settings`, icon: Settings },
  ];

  return (
    <div className="flex min-h-screen w-full bg-zinc-50/50">
      {/* Desktop Sidebar */}
      <aside className="hidden border-r border-zinc-200 bg-white md:block w-64 flex-shrink-0">
        <div className="flex h-16 items-center border-b border-zinc-200 px-6">
          <Link href={`/tenant/${tenantId}`} className="flex items-center gap-2 font-bold tracking-tight">
            <div className="size-6 bg-blue-600 rounded-md" />
            <span className="capitalize">{tenantId}</span>
          </Link>
        </div>
        <nav className="flex flex-col gap-1 p-4">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 transition-colors"
            >
              <item.icon className="size-4" />
              {item.name}
            </Link>
          ))}
        </nav>
      </aside>

      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Header */}
        <header className="flex h-16 items-center justify-between border-b border-zinc-200 bg-white px-4 md:px-6">
          <div className="flex items-center gap-4 md:hidden">
            <Sheet>
              <SheetTrigger className="md:hidden p-2">
                  <Menu className="size-5" />
                  <span className="sr-only">Menüyü Aç</span>
              </SheetTrigger>
              <SheetContent side="left" className="w-64 p-0">
                <div className="flex h-16 items-center border-b border-zinc-200 px-6">
                  <span className="font-bold tracking-tight capitalize">{tenantId}</span>
                </div>
                <nav className="flex flex-col gap-1 p-4">
                  {navItems.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900"
                    >
                      <item.icon className="size-4" />
                      {item.name}
                    </Link>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
            <span className="font-bold capitalize">{tenantId}</span>
          </div>

          {/* Desktop header space */}
          <div className="hidden md:block" />

          {/* User Profile Dropdown */}
          <div className="flex items-center gap-4">
            <DropdownMenu>
              <DropdownMenuTrigger className="relative h-8 w-8 rounded-full outline-none border-none">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={claims?.picture || ''} alt={claims?.name || 'User'} />
                    <AvatarFallback className="bg-blue-100 text-blue-700">
                      {(claims?.name || claims?.email || 'U').charAt(0).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end">
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">{claims?.name || 'Tenant User'}</p>
                    <p className="text-xs leading-none text-zinc-500">{claims?.email}</p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <Link href={`/tenant/${tenantId}/settings`} className="flex w-full cursor-pointer items-center">
                    <Settings className="mr-2 size-4" />
                    <span>Ayarlar</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <a href="/api/logto/sign-out" className="flex w-full cursor-pointer items-center text-red-600 focus:text-red-600">
                    <LogOut className="mr-2 size-4" />
                    <span>Çıkış Yap</span>
                  </a>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
