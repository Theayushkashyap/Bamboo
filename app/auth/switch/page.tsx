'use client';

import { useRouter } from 'next/navigation';
import AppHeader from '@/components/AppHeader';
import AppFooter from '@/components/AppFooter';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { User, UserCog, Shield } from 'lucide-react';
import { useSessionStore } from '@/stores/session';

export default function UserSwitch() {
  const router = useRouter();
  const { userRole, setUserRole } = useSessionStore();

  const roles = [
    {
      value: 'BUYER',
      label: 'Buyer',
      description: 'Browse and purchase bamboo products',
      icon: User,
    },
    {
      value: 'SELLER',
      label: 'Seller',
      description: 'Manage inventory and process orders',
      icon: UserCog,
    },
    {
      value: 'ADMIN',
      label: 'Admin',
      description: 'Platform management and oversight',
      icon: Shield,
    },
  ] as const;

  const handleRoleChange = (role: 'BUYER' | 'SELLER' | 'ADMIN') => {
    setUserRole(role);
    router.push('/');
  };

  return (
    <div className="flex min-h-screen flex-col">
      <AppHeader />

      <main className="flex-1 flex items-center justify-center py-12">
        <div className="mx-auto max-w-4xl px-4 md:px-6 w-full">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold">Switch User Role</h1>
            <p className="text-muted-foreground mt-2">
              This is a demo feature. Select a role to experience different views.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {roles.map((role) => {
              const Icon = role.icon;
              const isActive = userRole === role.value;

              return (
                <Card
                  key={role.value}
                  className={`p-6 text-center cursor-pointer transition-all ${
                    isActive ? 'ring-2 ring-primary' : 'hover-elevate'
                  }`}
                  onClick={() => handleRoleChange(role.value)}
                  data-testid={`card-role-${role.value.toLowerCase()}`}
                >
                  <div className={`mx-auto flex h-16 w-16 items-center justify-center rounded-full ${
                    isActive ? 'bg-primary text-primary-foreground' : 'bg-primary/10 text-primary'
                  }`}>
                    <Icon className="h-8 w-8" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold">{role.label}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {role.description}
                  </p>
                  {isActive && (
                    <div className="mt-4">
                      <Button disabled size="sm">
                        Current Role
                      </Button>
                    </div>
                  )}
                  {!isActive && (
                    <div className="mt-4">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleRoleChange(role.value)}
                      >
                        Switch to {role.label}
                      </Button>
                    </div>
                  )}
                </Card>
              );
            })}
          </div>
        </div>
      </main>

      <AppFooter />
    </div>
  );
}
