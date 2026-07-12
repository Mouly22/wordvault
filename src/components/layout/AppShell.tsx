'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import {
  Home,
  BookOpen,
  RotateCcw,
  ClipboardCheck,
  CalendarDays,
  PanelLeftClose,
  PanelLeftOpen,
  LogOut,
  User,
} from 'lucide-react';
import { useAuth } from '@/lib/auth-context';
import { ThemeToggle } from '@/components/ui/ThemeToggle';

const navItems = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/words', label: 'Words', icon: BookOpen },
  { href: '/review', label: 'Review', icon: RotateCcw },
  { href: '/exam', label: 'Exam', icon: ClipboardCheck },
  { href: '/schedule', label: 'Schedule', icon: CalendarDays },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const { user, loading, signOut } = useAuth();

  // Don't show shell on login page
  if (pathname === '/login') {
    return <>{children}</>;
  }

  // Show loading while checking auth
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="w-8 h-8 border-2 border-gold-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen">
      {/* Desktop Sidebar */}
      <aside
        className={`hidden md:flex flex-col border-r border-card-border bg-card fixed inset-y-0 left-0 z-30 transition-all duration-300 ${
          collapsed ? 'w-[68px]' : 'w-60'
        }`}
      >
        {/* Logo + collapse toggle */}
        <div className={`flex items-center py-6 ${collapsed ? 'justify-center px-2' : 'justify-between px-6'}`}>
          <div
            className={`flex items-center gap-3 ${collapsed ? 'cursor-pointer' : ''}`}
            onClick={() => collapsed && setCollapsed(false)}
          >
            <div className={`w-9 h-9 rounded-lg overflow-hidden flex-shrink-0 ${collapsed ? 'hover:ring-2 hover:ring-gold-500/30 transition-shadow' : ''}`}>
              <img src="/icons/icon-192.png" alt="WordVault" className="w-full h-full" />
            </div>
            {!collapsed && (
              <span className="text-lg font-bold tracking-tight text-foreground">
                WordVault
              </span>
            )}
          </div>
          {!collapsed && (
            <button
              onClick={() => setCollapsed(true)}
              className="text-muted-foreground hover:text-foreground transition-colors"
              title="Collapse sidebar"
            >
              <PanelLeftClose className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Nav Links */}
        <nav className={`flex-1 py-4 space-y-1 ${collapsed ? 'px-2' : 'px-3'}`}>
          {navItems.map(({ href, label, icon: Icon }) => {
            const isActive =
              href === '/' ? pathname === '/' : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                title={collapsed ? label : undefined}
                className={`flex items-center gap-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  collapsed ? 'justify-center px-2' : 'px-3'
                } ${
                  isActive
                    ? 'bg-gold-500/12 text-gold-500'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                }`}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                {!collapsed && label}
              </Link>
            );
          })}
        </nav>

        {/* Theme toggle */}
        <div className={`py-2 ${collapsed ? 'px-2' : 'px-3'}`}>
          <ThemeToggle collapsed={collapsed} />
        </div>

        {/* User + Sign out */}
        {user && (
          <div className={`border-t border-card-border py-4 ${collapsed ? 'px-2' : 'px-3'}`}>
            {!collapsed && (
              <div className="flex items-center gap-2 px-3 mb-2">
                <div className="w-7 h-7 rounded-full bg-gold-500/20 flex items-center justify-center flex-shrink-0">
                  <User className="w-3.5 h-3.5 text-gold-500" />
                </div>
                <span className="text-xs text-muted-foreground truncate">
                  {user.email}
                </span>
              </div>
            )}
            <button
              onClick={signOut}
              title="Sign out"
              className={`flex items-center gap-3 py-2.5 rounded-xl text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors w-full ${
                collapsed ? 'justify-center px-2' : 'px-3'
              }`}
            >
              <LogOut className="w-5 h-5 flex-shrink-0" />
              {!collapsed && 'Sign out'}
            </button>
          </div>
        )}

        {/* Expand button — only when collapsed */}
        {collapsed && (
          <div className="py-4 px-2">
            <button
              onClick={() => setCollapsed(false)}
              className="flex items-center justify-center py-2.5 px-2 rounded-xl text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors w-full"
              title="Expand sidebar"
            >
              <PanelLeftOpen className="w-5 h-5" />
            </button>
          </div>
        )}
      </aside>

      {/* Main content */}
      <main
        className={`flex-1 pb-nav md:pb-0 transition-all duration-300 ${
          collapsed ? 'md:ml-[68px]' : 'md:ml-60'
        }`}
      >
        {/* Mobile Header */}
        <header className="md:hidden sticky top-0 z-20 bg-background/80 backdrop-blur-lg border-b border-card-border">
          <div className="flex items-center justify-between px-4 py-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg overflow-hidden">
                <img src="/icons/icon-192.png" alt="WordVault" className="w-full h-full" />
              </div>
              <span className="text-base font-bold tracking-tight">
                WordVault
              </span>
            </div>
            <ThemeToggle />
          </div>
        </header>

        {children}
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-background/90 backdrop-blur-lg border-t border-card-border">
        <div className="flex items-center justify-around px-2 pb-[env(safe-area-inset-bottom,0px)]">
          {navItems.map(({ href, label, icon: Icon }) => {
            const isActive =
              href === '/' ? pathname === '/' : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className={`flex flex-col items-center gap-1 py-2 px-3 text-xs font-medium transition-colors ${
                  isActive
                    ? 'text-gold-500'
                    : 'text-muted-foreground'
                }`}
              >
                <Icon className="w-5 h-5" />
                {label}
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
