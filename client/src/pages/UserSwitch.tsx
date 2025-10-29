import { useLocation } from 'wouter';
import AppHeader from '@/components/AppHeader';
import AppFooter from '@/components/AppFooter';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { User, Store, Shield } from 'lucide-react';
import { useSessionStore } from '@/stores/session';
import { mockUsers } from '@/lib/mock-data';

export default function UserSwitch() {
  const [, setLocation] = useLocation();
  const setCurrentUser = useSessionStore((state) => state.setCurrentUser);

  const handleSwitchUser = (role: 'BUYER' | 'SELLER' | 'ADMIN') => {
    const user = mockUsers.find((u) => u.role === role);
    if (user) {
      setCurrentUser(user);
      if (role === 'BUYER') {
        setLocation('/');
      } else if (role === 'SELLER') {
        setLocation('/seller');
      } else {
        setLocation('/admin');
      }
    }
  };

  return (
    <div className="flex min-h-screen flex-col">
      <AppHeader />

      <main className="flex-1">
        <div className="border-b bg-card px-4 py-6 md:px-6">
          <div className="mx-auto max-w-7xl">
            <h1 className="text-2xl font-bold">Switch User Role</h1>
            <p className="text-sm text-muted-foreground">
              Select a role to explore the marketplace
            </p>
          </div>
        </div>

        <div className="mx-auto max-w-4xl px-4 py-12 md:px-6">
          <div className="grid gap-6 md:grid-cols-3">
            <Card className="p-6 text-center hover-elevate">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                <User className="h-8 w-8" />
              </div>
              <h3 className="text-lg font-semibold">Buyer</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Browse products, place orders, and track deliveries
              </p>
              <Button
                className="mt-6 w-full"
                onClick={() => handleSwitchUser('BUYER')}
                data-testid="button-switch-buyer"
              >
                Switch to Buyer
              </Button>
            </Card>

            <Card className="p-6 text-center hover-elevate">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-600">
                <Store className="h-8 w-8" />
              </div>
              <h3 className="text-lg font-semibold">Seller</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Manage products, process orders, and track sales
              </p>
              <Button
                className="mt-6 w-full"
                onClick={() => handleSwitchUser('SELLER')}
                data-testid="button-switch-seller"
              >
                Switch to Seller
              </Button>
            </Card>

            <Card className="p-6 text-center hover-elevate">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-purple-100 text-purple-600">
                <Shield className="h-8 w-8" />
              </div>
              <h3 className="text-lg font-semibold">Admin</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                View analytics, manage users, and process payouts
              </p>
              <Button
                className="mt-6 w-full"
                onClick={() => handleSwitchUser('ADMIN')}
                data-testid="button-switch-admin"
              >
                Switch to Admin
              </Button>
            </Card>
          </div>
        </div>
      </main>

      <AppFooter />
    </div>
  );
}
