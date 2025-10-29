'use client';

import Link from 'next/link';
import { ShoppingCart, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useCartStore } from '@/stores/cart';
import { useSessionStore } from '@/stores/session';

export default function AppHeader() {
  const cartItems = useCartStore((state) => state.items);
  const userRole = useSessionStore((state) => state.userRole);

  const totalItems = cartItems.reduce((sum, item) => sum + item.qty, 0);

  return (
    <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2">
          <div className="text-2xl font-bold text-primary">🎋</div>
          <span className="text-xl font-bold">Bamboo Marketplace</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          <Link href="/discover" className="text-sm font-medium hover:text-primary transition-colors">
            Discover
          </Link>
          {userRole === 'SELLER' && (
            <Link href="/seller" className="text-sm font-medium hover:text-primary transition-colors">
              Dashboard
            </Link>
          )}
          {userRole === 'ADMIN' && (
            <Link href="/admin" className="text-sm font-medium hover:text-primary transition-colors">
              Admin
            </Link>
          )}
        </nav>

        <div className="flex items-center gap-3">
          <Link href="/cart">
            <Button variant="ghost" size="icon" className="relative" data-testid="button-cart">
              <ShoppingCart className="h-5 w-5" />
              {totalItems > 0 && (
                <Badge 
                  variant="destructive" 
                  className="absolute -right-2 -top-2 h-5 min-w-5 p-0 flex items-center justify-center text-xs"
                >
                  {totalItems}
                </Badge>
              )}
            </Button>
          </Link>
          
          <Link href="/auth/switch">
            <Button variant="outline" size="sm" data-testid="button-user">
              <User className="mr-2 h-4 w-4" />
              {userRole}
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
