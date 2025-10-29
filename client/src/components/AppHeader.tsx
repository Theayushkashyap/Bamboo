import { Link } from 'wouter';
import { ShoppingCart, MapPin, Search, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useCartStore } from '@/stores/cart';
import { useSessionStore } from '@/stores/session';
import { formatDistance } from '@/lib/utils/format';

export default function AppHeader() {
  const cartItems = useCartStore((state) => state.items);
  const currentUser = useSessionStore((state) => state.currentUser);
  const cartItemCount = cartItems.reduce((sum, item) => sum + item.qty, 0);

  return (
    <header className="sticky top-0 z-50 border-b bg-card">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 md:px-6">
        <div className="flex items-center gap-4">
          <Button
            size="icon"
            variant="ghost"
            className="md:hidden"
            data-testid="button-menu"
          >
            <Menu className="h-5 w-5" />
          </Button>
          <Link href="/">
            <a className="flex items-center gap-2" data-testid="link-home">
              <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
                <span className="text-sm font-bold">B</span>
              </div>
              <span className="hidden text-lg font-semibold md:inline">
                Bamboo Marketplace
              </span>
            </a>
          </Link>
        </div>

        <div className="hidden flex-1 max-w-xl md:block">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search bamboo products..."
              className="pl-10"
              data-testid="input-search"
            />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            className="hidden gap-1.5 md:flex"
            data-testid="button-location"
          >
            <MapPin className="h-4 w-4" />
            <span className="text-sm">Bangalore • {formatDistance(50)}</span>
          </Button>

          <Link href="/cart">
            <a data-testid="link-cart">
              <Button variant="ghost" size="icon" className="relative">
                <ShoppingCart className="h-5 w-5" />
                {cartItemCount > 0 && (
                  <Badge
                    variant="destructive"
                    className="absolute -right-1 -top-1 h-5 min-w-5 rounded-full px-1 text-xs"
                    data-testid="badge-cart-count"
                  >
                    {cartItemCount}
                  </Badge>
                )}
              </Button>
            </a>
          </Link>

          <Link href="/auth/switch">
            <a data-testid="link-user">
              <Button variant="ghost" size="sm" className="gap-2">
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-medium">
                  {currentUser.name.charAt(0)}
                </div>
                <span className="hidden md:inline">{currentUser.name}</span>
              </Button>
            </a>
          </Link>
        </div>
      </div>
    </header>
  );
}
