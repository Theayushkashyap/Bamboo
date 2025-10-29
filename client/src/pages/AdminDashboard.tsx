import AppHeader from '@/components/AppHeader';
import AppFooter from '@/components/AppFooter';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { TrendingUp, Users, Package, DollarSign } from 'lucide-react';
import { mockOrders, mockUsers, mockPayouts, mockProducts } from '@/lib/mock-data';
import { formatCurrency, formatDate } from '@/lib/utils/format';

export default function AdminDashboard() {
  const totalGMV = mockOrders
    .filter((o) => o.paymentStatus === 'PAID')
    .reduce((sum, o) => sum + o.total, 0);

  const avgOrderValue = mockOrders.length > 0 ? totalGMV / mockOrders.length : 0;

  const ordersByStatus = {
    PLACED: mockOrders.filter((o) => o.fulfillmentStatus === 'PLACED').length,
    CONFIRMED: mockOrders.filter((o) => o.fulfillmentStatus === 'CONFIRMED').length,
    SHIPPED: mockOrders.filter((o) => o.fulfillmentStatus === 'SHIPPED').length,
    DELIVERED: mockOrders.filter((o) => o.fulfillmentStatus === 'DELIVERED').length,
  };

  return (
    <div className="flex min-h-screen flex-col">
      <AppHeader />

      <main className="flex-1">
        <div className="border-b bg-card px-4 py-6 md:px-6">
          <div className="mx-auto max-w-7xl">
            <h1 className="text-2xl font-bold">Admin Dashboard</h1>
            <p className="text-sm text-muted-foreground">Platform overview and management</p>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-4 py-8 md:px-6">
          <div className="mb-8 grid gap-4 md:grid-cols-4">
            <Card className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total GMV</p>
                  <p className="mt-2 text-2xl font-bold" data-testid="text-gmv">
                    {formatCurrency(totalGMV)}
                  </p>
                  <p className="mt-1 text-xs text-green-600">+12.5% from last month</p>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <TrendingUp className="h-6 w-6" />
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Avg. Order Value</p>
                  <p className="mt-2 text-2xl font-bold" data-testid="text-aov">
                    {formatCurrency(avgOrderValue)}
                  </p>
                  <p className="mt-1 text-xs text-green-600">+8.2% from last month</p>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                  <DollarSign className="h-6 w-6" />
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Users</p>
                  <p className="mt-2 text-2xl font-bold">{mockUsers.length}</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {mockUsers.filter((u) => u.role === 'BUYER').length} buyers,{' '}
                    {mockUsers.filter((u) => u.role === 'SELLER').length} sellers
                  </p>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-green-600">
                  <Users className="h-6 w-6" />
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Products</p>
                  <p className="mt-2 text-2xl font-bold">{mockProducts.length}</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {mockProducts.filter((p) => p.active).length} active
                  </p>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-100 text-orange-600">
                  <Package className="h-6 w-6" />
                </div>
              </div>
            </Card>
          </div>

          <div className="mb-8 grid gap-6 md:grid-cols-2">
            <Card className="p-6">
              <h2 className="text-lg font-semibold mb-4">Orders by Status</h2>
              <div className="space-y-3">
                {Object.entries(ordersByStatus).map(([status, count]) => (
                  <div key={status} className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">{status}</span>
                    <div className="flex items-center gap-3">
                      <div className="h-2 w-32 rounded-full bg-muted overflow-hidden">
                        <div
                          className="h-full bg-primary"
                          style={{
                            width: `${(count / mockOrders.length) * 100}%`,
                          }}
                        />
                      </div>
                      <span className="w-8 text-right text-sm font-medium">{count}</span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-6">
              <h2 className="text-lg font-semibold mb-4">Recent Activity</h2>
              <div className="space-y-3">
                {mockOrders.slice(0, 5).map((order) => (
                  <div key={order.id} className="flex items-start justify-between border-b pb-3 last:border-0">
                    <div>
                      <p className="text-sm font-medium">Order #{order.id}</p>
                      <p className="text-xs text-muted-foreground">{formatDate(order.createdAt)}</p>
                    </div>
                    <Badge variant="outline">{order.fulfillmentStatus}</Badge>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          <Tabs defaultValue="users">
            <TabsList>
              <TabsTrigger value="users" data-testid="tab-users">
                Users
              </TabsTrigger>
              <TabsTrigger value="payouts" data-testid="tab-payouts">
                Payouts
              </TabsTrigger>
            </TabsList>

            <TabsContent value="users" className="mt-6">
              <Card>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="border-b bg-muted/50">
                      <tr>
                        <th className="p-4 text-left text-sm font-medium">Name</th>
                        <th className="p-4 text-left text-sm font-medium">Email</th>
                        <th className="p-4 text-left text-sm font-medium">Role</th>
                      </tr>
                    </thead>
                    <tbody>
                      {mockUsers.map((user) => (
                        <tr key={user.id} className="border-b" data-testid={`row-user-${user.id}`}>
                          <td className="p-4">
                            <div className="flex items-center gap-3">
                              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary text-sm font-medium">
                                {user.name.charAt(0)}
                              </div>
                              <span className="font-medium">{user.name}</span>
                            </div>
                          </td>
                          <td className="p-4 text-sm text-muted-foreground">{user.email}</td>
                          <td className="p-4">
                            <Badge
                              variant={
                                user.role === 'ADMIN'
                                  ? 'destructive'
                                  : user.role === 'SELLER'
                                  ? 'default'
                                  : 'secondary'
                              }
                            >
                              {user.role}
                            </Badge>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="payouts" className="mt-6">
              <Card>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="border-b bg-muted/50">
                      <tr>
                        <th className="p-4 text-left text-sm font-medium">Payout ID</th>
                        <th className="p-4 text-left text-sm font-medium">Seller ID</th>
                        <th className="p-4 text-left text-sm font-medium">Amount</th>
                        <th className="p-4 text-left text-sm font-medium">Status</th>
                        <th className="p-4 text-left text-sm font-medium">Created</th>
                        <th className="p-4 text-left text-sm font-medium">Processed</th>
                      </tr>
                    </thead>
                    <tbody>
                      {mockPayouts.map((payout) => (
                        <tr key={payout.id} className="border-b" data-testid={`row-payout-${payout.id}`}>
                          <td className="p-4 font-medium">#{payout.id}</td>
                          <td className="p-4 text-sm text-muted-foreground">{payout.sellerId}</td>
                          <td className="p-4 font-medium">{formatCurrency(payout.amount)}</td>
                          <td className="p-4">
                            <Badge
                              variant={
                                payout.status === 'COMPLETED'
                                  ? 'default'
                                  : payout.status === 'PROCESSING'
                                  ? 'secondary'
                                  : 'outline'
                              }
                            >
                              {payout.status}
                            </Badge>
                          </td>
                          <td className="p-4 text-sm text-muted-foreground">
                            {formatDate(payout.createdAt)}
                          </td>
                          <td className="p-4 text-sm text-muted-foreground">
                            {payout.processedAt ? formatDate(payout.processedAt) : '-'}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>

      <AppFooter />
    </div>
  );
}
