import { useState } from 'react';
import { Link } from 'wouter';
import AppHeader from '@/components/AppHeader';
import AppFooter from '@/components/AppFooter';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Package, ShoppingBag, TrendingUp, DollarSign, Edit, MoreVertical, Check, X } from 'lucide-react';
import { mockProducts, mockOrders, mockSuppliers, mockSpecies } from '@/lib/mock-data';
import { formatCurrency, formatDate } from '@/lib/utils/format';
import { useToast } from '@/hooks/use-toast';

export default function SellerDashboard() {
  const { toast } = useToast();
  const [editingProduct, setEditingProduct] = useState<string | null>(null);
  const [editValues, setEditValues] = useState<{ price: number; stock: number }>({ price: 0, stock: 0 });

  const sellerProducts = mockProducts.slice(0, 12);
  const sellerOrders = mockOrders;

  const totalRevenue = sellerOrders
    .filter((o) => o.paymentStatus === 'PAID')
    .reduce((sum, o) => sum + o.subtotal, 0);

  const handleEditProduct = (productId: string, currentPrice: number, currentStock: number) => {
    setEditingProduct(productId);
    setEditValues({ price: currentPrice, stock: currentStock });
  };

  const handleSaveProduct = (productId: string) => {
    toast({
      title: 'Product updated',
      description: `Price: ${formatCurrency(editValues.price)}, Stock: ${editValues.stock}`,
    });
    setEditingProduct(null);
  };

  const handleOrderAction = (orderId: string, action: string) => {
    toast({
      title: `Order ${action}`,
      description: `Order #${orderId} has been ${action.toLowerCase()}`,
    });
  };

  return (
    <div className="flex min-h-screen flex-col">
      <AppHeader />

      <main className="flex-1">
        <div className="border-b bg-card px-4 py-6 md:px-6">
          <div className="mx-auto max-w-7xl">
            <h1 className="text-2xl font-bold">Seller Dashboard</h1>
            <p className="text-sm text-muted-foreground">Manage your products and orders</p>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-4 py-8 md:px-6">
          <div className="mb-8 grid gap-4 md:grid-cols-4">
            <Card className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Revenue</p>
                  <p className="mt-2 text-2xl font-bold" data-testid="text-total-revenue">
                    {formatCurrency(totalRevenue)}
                  </p>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <DollarSign className="h-6 w-6" />
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Active Products</p>
                  <p className="mt-2 text-2xl font-bold">{sellerProducts.filter((p) => p.active).length}</p>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                  <Package className="h-6 w-6" />
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Orders</p>
                  <p className="mt-2 text-2xl font-bold">{sellerOrders.length}</p>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-green-600">
                  <ShoppingBag className="h-6 w-6" />
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Avg. Order Value</p>
                  <p className="mt-2 text-2xl font-bold">
                    {sellerOrders.length > 0
                      ? formatCurrency(totalRevenue / sellerOrders.length)
                      : formatCurrency(0)}
                  </p>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-100 text-orange-600">
                  <TrendingUp className="h-6 w-6" />
                </div>
              </div>
            </Card>
          </div>

          <Tabs defaultValue="products">
            <TabsList>
              <TabsTrigger value="products" data-testid="tab-products">
                Products
              </TabsTrigger>
              <TabsTrigger value="orders" data-testid="tab-orders">
                Orders
              </TabsTrigger>
            </TabsList>

            <TabsContent value="products" className="mt-6">
              <Card>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="border-b bg-muted/50">
                      <tr>
                        <th className="p-4 text-left text-sm font-medium">Product</th>
                        <th className="p-4 text-left text-sm font-medium">Grade</th>
                        <th className="p-4 text-left text-sm font-medium">Price</th>
                        <th className="p-4 text-left text-sm font-medium">Stock</th>
                        <th className="p-4 text-left text-sm font-medium">Status</th>
                        <th className="p-4 text-left text-sm font-medium">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {sellerProducts.map((product) => {
                        const species = mockSpecies.find((s) => s.id === product.speciesId);
                        const isEditing = editingProduct === product.id;

                        return (
                          <tr key={product.id} className="border-b" data-testid={`row-product-${product.id}`}>
                            <td className="p-4">
                              <div className="flex items-center gap-3">
                                <img
                                  src={product.images[0]}
                                  alt={species?.name}
                                  className="h-12 w-12 rounded-md object-cover"
                                />
                                <div>
                                  <p className="font-medium">{species?.name}</p>
                                  <p className="text-sm text-muted-foreground">{product.origin}</p>
                                </div>
                              </div>
                            </td>
                            <td className="p-4">
                              <Badge variant="outline">Grade {product.grade}</Badge>
                            </td>
                            <td className="p-4">
                              {isEditing ? (
                                <Input
                                  type="number"
                                  value={editValues.price}
                                  onChange={(e) =>
                                    setEditValues({ ...editValues, price: Number(e.target.value) })
                                  }
                                  className="w-24"
                                  data-testid={`input-price-${product.id}`}
                                />
                              ) : (
                                <span className="font-medium">{formatCurrency(product.price)}</span>
                              )}
                            </td>
                            <td className="p-4">
                              {isEditing ? (
                                <Input
                                  type="number"
                                  value={editValues.stock}
                                  onChange={(e) =>
                                    setEditValues({ ...editValues, stock: Number(e.target.value) })
                                  }
                                  className="w-24"
                                  data-testid={`input-stock-${product.id}`}
                                />
                              ) : (
                                <span>
                                  {product.stockQty} {product.uom}
                                </span>
                              )}
                            </td>
                            <td className="p-4">
                              <Badge variant={product.active ? 'default' : 'secondary'}>
                                {product.active ? 'Active' : 'Inactive'}
                              </Badge>
                            </td>
                            <td className="p-4">
                              {isEditing ? (
                                <div className="flex gap-2">
                                  <Button
                                    size="icon"
                                    variant="ghost"
                                    onClick={() => handleSaveProduct(product.id)}
                                    data-testid={`button-save-${product.id}`}
                                  >
                                    <Check className="h-4 w-4" />
                                  </Button>
                                  <Button
                                    size="icon"
                                    variant="ghost"
                                    onClick={() => setEditingProduct(null)}
                                    data-testid={`button-cancel-${product.id}`}
                                  >
                                    <X className="h-4 w-4" />
                                  </Button>
                                </div>
                              ) : (
                                <Button
                                  size="icon"
                                  variant="ghost"
                                  onClick={() =>
                                    handleEditProduct(product.id, product.price, product.stockQty)
                                  }
                                  data-testid={`button-edit-${product.id}`}
                                >
                                  <Edit className="h-4 w-4" />
                                </Button>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="orders" className="mt-6">
              <Card>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="border-b bg-muted/50">
                      <tr>
                        <th className="p-4 text-left text-sm font-medium">Order ID</th>
                        <th className="p-4 text-left text-sm font-medium">Date</th>
                        <th className="p-4 text-left text-sm font-medium">Items</th>
                        <th className="p-4 text-left text-sm font-medium">Amount</th>
                        <th className="p-4 text-left text-sm font-medium">Payment</th>
                        <th className="p-4 text-left text-sm font-medium">Status</th>
                        <th className="p-4 text-left text-sm font-medium">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {sellerOrders.map((order) => (
                        <tr key={order.id} className="border-b" data-testid={`row-order-${order.id}`}>
                          <td className="p-4">
                            <Link href={`/orders/${order.id}`}>
                              <a className="font-medium text-primary hover:underline" data-testid={`link-order-${order.id}`}>
                                #{order.id}
                              </a>
                            </Link>
                          </td>
                          <td className="p-4 text-sm text-muted-foreground">
                            {formatDate(order.createdAt)}
                          </td>
                          <td className="p-4 text-sm">{order.items.length} items</td>
                          <td className="p-4 font-medium">{formatCurrency(order.subtotal)}</td>
                          <td className="p-4">
                            <Badge
                              variant={order.paymentStatus === 'PAID' ? 'default' : 'secondary'}
                            >
                              {order.paymentStatus}
                            </Badge>
                          </td>
                          <td className="p-4">
                            <Badge variant="outline">{order.fulfillmentStatus}</Badge>
                          </td>
                          <td className="p-4">
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button
                                  size="icon"
                                  variant="ghost"
                                  data-testid={`button-actions-${order.id}`}
                                >
                                  <MoreVertical className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem
                                  onClick={() => handleOrderAction(order.id, 'Confirmed')}
                                >
                                  Confirm Order
                                </DropdownMenuItem>
                                <DropdownMenuItem
                                  onClick={() => handleOrderAction(order.id, 'Advanced')}
                                >
                                  Advance Status
                                </DropdownMenuItem>
                                <DropdownMenuItem
                                  onClick={() => handleOrderAction(order.id, 'Cancelled')}
                                  className="text-destructive"
                                >
                                  Cancel Order
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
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
