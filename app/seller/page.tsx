'use client';

import AppHeader from '@/components/AppHeader';
import AppFooter from '@/components/AppFooter';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Package, ShoppingBag, TrendingUp, DollarSign, Eye, Edit } from 'lucide-react';
import { mockProducts, mockOrders, mockSpecies } from '@/lib/mock-data';
import { formatCurrency, formatDate } from '@/lib/utils/format';
import { Button } from '@/components/ui/button';

export default function SellerDashboard() {
  const sellerProducts = mockProducts.slice(0, 10);
  const sellerOrders = mockOrders.slice(0, 5);

  const stats = [
    { label: 'Total Products', value: sellerProducts.length, icon: Package, trend: '+12%' },
    { label: 'Total Orders', value: sellerOrders.length, icon: ShoppingBag, trend: '+8%' },
    { label: 'Revenue', value: formatCurrency(156750), icon: DollarSign, trend: '+23%' },
    { label: 'Avg. Rating', value: '4.8', icon: TrendingUp, trend: '+0.2' },
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <AppHeader />

      <main className="flex-1 py-8">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold">Seller Dashboard</h1>
              <p className="text-muted-foreground mt-1">Manage your products and orders</p>
            </div>
            <Button data-testid="button-add-product">
              <Package className="mr-2 h-4 w-4" />
              Add Product
            </Button>
          </div>

          <div className="grid gap-6 md:grid-cols-4 mb-8">
            {stats.map((stat) => (
              <Card key={stat.label} className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                    <div className="flex items-baseline gap-2 mt-2">
                      <div className="text-2xl font-bold">{stat.value}</div>
                      <Badge variant="secondary" className="text-xs">{stat.trend}</Badge>
                    </div>
                  </div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <stat.icon className="h-6 w-6" />
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <Tabs defaultValue="products" className="space-y-6">
            <TabsList>
              <TabsTrigger value="products">Products</TabsTrigger>
              <TabsTrigger value="orders">Orders</TabsTrigger>
            </TabsList>

            <TabsContent value="products">
              <Card>
                <div className="p-6">
                  <h2 className="text-lg font-semibold mb-4">Your Products</h2>
                  <div className="space-y-4">
                    {sellerProducts.map((product) => {
                      const species = mockSpecies.find((s) => s.id === product.speciesId);
                      return (
                        <div key={product.id} className="flex items-center gap-4 p-4 border rounded-md">
                          <div className="h-16 w-16 rounded-md overflow-hidden bg-muted shrink-0">
                            <img src={product.images[0]} alt={species?.name} className="h-full w-full object-cover" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="font-semibold">{species?.name}</div>
                            <div className="text-sm text-muted-foreground">
                              Grade {product.grade} • {formatCurrency(product.price)} per {product.uom}
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge variant={product.active ? 'default' : 'secondary'}>
                              {product.active ? 'Active' : 'Inactive'}
                            </Badge>
                            <Button variant="ghost" size="icon">
                              <Edit className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="orders">
              <Card>
                <div className="p-6">
                  <h2 className="text-lg font-semibold mb-4">Recent Orders</h2>
                  <div className="space-y-4">
                    {sellerOrders.map((order) => (
                      <div key={order.id} className="flex items-center justify-between p-4 border rounded-md">
                        <div>
                          <div className="font-semibold">Order #{order.id}</div>
                          <div className="text-sm text-muted-foreground mt-1">
                            {formatDate(order.createdAt)} • {order.items.length} items
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-semibold">{formatCurrency(order.total)}</div>
                          <Badge variant={order.fulfillmentStatus === 'DELIVERED' ? 'default' : 'secondary'} className="mt-1">
                            {order.fulfillmentStatus}
                          </Badge>
                        </div>
                      </div>
                    ))}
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
