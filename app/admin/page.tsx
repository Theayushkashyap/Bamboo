'use client';

import AppHeader from '@/components/AppHeader';
import AppFooter from '@/components/AppFooter';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Users, ShoppingBag, DollarSign, TrendingUp, CheckCircle, XCircle } from 'lucide-react';
import { mockOrders, mockSuppliers, mockProducts } from '@/lib/mock-data';
import { formatCurrency, formatDate } from '@/lib/utils/format';

export default function AdminDashboard() {
  const stats = [
    { label: 'Total Suppliers', value: mockSuppliers.length, icon: Users },
    { label: 'Total Products', value: mockProducts.length, icon: ShoppingBag },
    { label: 'Platform Revenue', value: formatCurrency(45600), icon: DollarSign },
    { label: 'Active Orders', value: mockOrders.length, icon: TrendingUp },
  ];

  const recentOrders = mockOrders.slice(0, 10);
  const recentSuppliers = mockSuppliers.slice(0, 5);

  return (
    <div className="flex min-h-screen flex-col">
      <AppHeader />

      <main className="flex-1 py-8">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="mb-8">
            <h1 className="text-3xl font-bold">Admin Dashboard</h1>
            <p className="text-muted-foreground mt-1">Platform overview and management</p>
          </div>

          <div className="grid gap-6 md:grid-cols-4 mb-8">
            {stats.map((stat) => (
              <Card key={stat.label} className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                    <div className="text-2xl font-bold mt-2">{stat.value}</div>
                  </div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <stat.icon className="h-6 w-6" />
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <Tabs defaultValue="orders" className="space-y-6">
            <TabsList>
              <TabsTrigger value="orders">Orders</TabsTrigger>
              <TabsTrigger value="suppliers">Suppliers</TabsTrigger>
              <TabsTrigger value="products">Products</TabsTrigger>
            </TabsList>

            <TabsContent value="orders">
              <Card>
                <div className="p-6">
                  <h2 className="text-lg font-semibold mb-4">Recent Orders</h2>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Order ID</th>
                          <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Date</th>
                          <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Amount</th>
                          <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Status</th>
                          <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Payment</th>
                        </tr>
                      </thead>
                      <tbody>
                        {recentOrders.map((order) => (
                          <tr key={order.id} className="border-b">
                            <td className="py-3 px-4 text-sm font-medium">#{order.id}</td>
                            <td className="py-3 px-4 text-sm">{formatDate(order.createdAt)}</td>
                            <td className="py-3 px-4 text-sm font-medium">{formatCurrency(order.total)}</td>
                            <td className="py-3 px-4">
                              <Badge variant="secondary">{order.fulfillmentStatus}</Badge>
                            </td>
                            <td className="py-3 px-4">
                              <Badge variant={order.paymentStatus === 'PAID' ? 'default' : 'secondary'}>
                                {order.paymentStatus}
                              </Badge>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="suppliers">
              <Card>
                <div className="p-6">
                  <h2 className="text-lg font-semibold mb-4">Registered Suppliers</h2>
                  <div className="space-y-4">
                    {recentSuppliers.map((supplier) => (
                      <div key={supplier.id} className="flex items-center justify-between p-4 border rounded-md">
                        <div>
                          <div className="font-semibold">{supplier.name}</div>
                          <div className="text-sm text-muted-foreground mt-1">
                            {supplier.gst} • {supplier.contactEmail}
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="text-right">
                            <div className="text-sm font-medium">Rating: {supplier.rating}</div>
                            <div className="text-xs text-muted-foreground">
                              {supplier.serviceRadiusKm}km radius
                            </div>
                          </div>
                          <Badge variant="default">
                            <CheckCircle className="h-3 w-3 mr-1" />
                            Verified
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="products">
              <Card>
                <div className="p-6">
                  <h2 className="text-lg font-semibold mb-4">Product Listings</h2>
                  <div className="grid gap-4">
                    <div className="flex items-center justify-between p-4 bg-muted/30 rounded-md">
                      <div>
                        <div className="font-medium">Total Active Products</div>
                        <div className="text-2xl font-bold mt-1">
                          {mockProducts.filter((p) => p.active).length}
                        </div>
                      </div>
                      <CheckCircle className="h-8 w-8 text-primary" />
                    </div>
                    <div className="flex items-center justify-between p-4 bg-muted/30 rounded-md">
                      <div>
                        <div className="font-medium">Inactive Products</div>
                        <div className="text-2xl font-bold mt-1">
                          {mockProducts.filter((p) => !p.active).length}
                        </div>
                      </div>
                      <XCircle className="h-8 w-8 text-muted-foreground" />
                    </div>
                  </div>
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
