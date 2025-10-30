import type { Supplier, Species, Product, User, RFQ, Order, Payout } from '@shared/types';
import mosoBambooImg from '@assets/stock_images/moso_bamboo_forest_g_3439810a.jpg';
import guaduaBambooImg from '@assets/stock_images/guadua_bamboo_constr_46d39ab2.jpg';
import dendrocalmusImg from '@assets/stock_images/giant_tropical_bambo_1c20765a.jpg';
import bambusaImg from '@assets/stock_images/bambusa_clumping_bam_5523be7b.jpg';
import phyllostachysImg from '@assets/stock_images/phyllostachys_bamboo_5035b456.jpg';
import timorBlackImg from '@assets/stock_images/black_bamboo_dark_ti_42c36584.jpg';

export const speciesImages: Record<string, string> = {
  '1': mosoBambooImg,
  '2': guaduaBambooImg,
  '3': dendrocalmusImg,
  '4': bambusaImg,
  '5': phyllostachysImg,
  '6': timorBlackImg,
};

export const mockSpecies: Species[] = [
  { id: '1', name: 'Moso Bamboo', description: 'Large diameter, fast-growing' },
  { id: '2', name: 'Guadua Bamboo', description: 'Excellent structural properties' },
  { id: '3', name: 'Dendrocalamus', description: 'Giant tropical bamboo' },
  { id: '4', name: 'Bambusa', description: 'Clumping bamboo variety' },
  { id: '5', name: 'Phyllostachys', description: 'Running bamboo species' },
  { id: '6', name: 'Timor Black', description: 'Dense, dark variety' },
];

export const mockSuppliers: Supplier[] = [
  {
    id: 's1',
    name: 'Green Valley Bamboo Co.',
    rating: 4.8,
    gst: 'GST29XXXXX1234',
    warehouse: { lat: 12.9716, lng: 77.5946 },
    serviceRadiusKm: 150,
    about: 'Leading supplier of premium bamboo products since 2010',
    contactEmail: 'contact@greenvalley.com',
    contactPhone: '+91 98765 43210',
  },
  {
    id: 's2',
    name: 'Bamboo World Suppliers',
    rating: 4.5,
    gst: 'GST29XXXXX5678',
    warehouse: { lat: 13.0358, lng: 77.5970 },
    serviceRadiusKm: 200,
    about: 'Specializing in construction-grade bamboo',
    contactEmail: 'sales@bambooworld.com',
    contactPhone: '+91 98765 12345',
  },
  {
    id: 's3',
    name: 'Eco Bamboo Traders',
    rating: 4.9,
    gst: 'GST29XXXXX9012',
    warehouse: { lat: 12.8934, lng: 77.6083 },
    serviceRadiusKm: 100,
    about: 'Sustainable sourcing, certified organic',
    contactEmail: 'info@ecobamboo.com',
    contactPhone: '+91 98765 67890',
  },
  {
    id: 's4',
    name: 'Premium Bamboo Solutions',
    rating: 4.6,
    gst: 'GST29XXXXX3456',
    warehouse: { lat: 13.0652, lng: 77.5831 },
    serviceRadiusKm: 180,
    about: 'High-quality bamboo for premium projects',
    contactEmail: 'contact@premiumbamboo.com',
    contactPhone: '+91 98765 11111',
  },
  {
    id: 's5',
    name: 'Nature Bamboo Exports',
    rating: 4.7,
    gst: 'GST29XXXXX7890',
    warehouse: { lat: 12.9352, lng: 77.6245 },
    serviceRadiusKm: 120,
    about: 'Export quality bamboo at competitive prices',
    contactEmail: 'exports@naturebamboo.com',
    contactPhone: '+91 98765 22222',
  },
];

const grades = ['A+', 'A', 'B+', 'B', 'C'];
const origins = ['Karnataka', 'Kerala', 'Tamil Nadu', 'Assam', 'Maharashtra'];

export const mockProducts: Product[] = [];

mockSuppliers.forEach((supplier, idx) => {
  mockSpecies.forEach((species, sidx) => {
    for (let i = 0; i < 2; i++) {
      const productId = `p${mockProducts.length + 1}`;
      mockProducts.push({
        id: productId,
        supplierId: supplier.id,
        speciesId: species.id,
        grade: grades[(idx + sidx + i) % grades.length],
        lengthMm: [2000, 2500, 3000, 4000, 6000][(idx + i) % 5],
        diameterMm: [40, 50, 60, 80, 100][(sidx + i) % 5],
        price: 150 + (idx * 50) + (sidx * 30) + (i * 25),
        uom: ['PIECE', 'KG', 'TON'][(idx + sidx) % 3] as any,
        minOrderQty: [10, 25, 50, 100][(idx + i) % 4],
        stockQty: Math.floor(Math.random() * 500) + 50,
        origin: origins[(idx + sidx) % origins.length],
        images: [
          `https://images.unsplash.com/photo-1566305977571-5666677c6e98?w=800`,
          `https://images.unsplash.com/photo-1601376643339-a82d0f919685?w=800`,
        ],
        active: Math.random() > 0.1,
        description: `High-quality ${species.name} grade ${grades[(idx + sidx + i) % grades.length]}`,
      });
    }
  });
});

export const mockUsers: User[] = [
  {
    id: 'u1',
    name: 'John Doe',
    email: 'john@example.com',
    role: 'BUYER',
  },
  {
    id: 'u2',
    name: 'Jane Smith',
    email: 'jane@supplier.com',
    role: 'SELLER',
  },
  {
    id: 'u3',
    name: 'Admin User',
    email: 'admin@bamboo.com',
    role: 'ADMIN',
  },
];

export const mockRFQs: RFQ[] = [
  {
    id: 'rfq1',
    buyerId: 'u1',
    supplierId: 's1',
    items: [{ productId: 'p1', qty: 100, targetPrice: 200 }],
    notes: 'Need urgent delivery within 2 weeks',
    status: 'OPEN',
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'rfq2',
    buyerId: 'u1',
    supplierId: 's2',
    items: [{ productId: 'p5', qty: 50 }],
    notes: 'Bulk order for construction project',
    status: 'QUOTED',
    quotedPrice: 9500,
    quotedNotes: 'Best price for bulk order, delivery in 10 days',
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

export const mockOrders: Order[] = [
  {
    id: 'ord1',
    buyerId: 'u1',
    supplierId: 's1',
    items: [
      { productId: 'p1', qty: 50, unitPrice: 220 },
      { productId: 'p2', qty: 25, unitPrice: 180 },
    ],
    currency: 'INR',
    subtotal: 15500,
    commissionFee: 775,
    taxes: 2325,
    shippingFee: 500,
    total: 19100,
    paymentStatus: 'PAID',
    fulfillmentStatus: 'SHIPPED',
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    shippingAddress: {
      name: 'John Doe',
      phone: '+91 98765 43210',
      addressLine1: '123 Main Street',
      city: 'Bangalore',
      state: 'Karnataka',
      pincode: '560001',
    },
  },
  {
    id: 'ord2',
    buyerId: 'u1',
    supplierId: 's3',
    items: [{ productId: 'p10', qty: 100, unitPrice: 250 }],
    currency: 'INR',
    subtotal: 25000,
    commissionFee: 1250,
    taxes: 3750,
    shippingFee: 800,
    total: 30800,
    paymentStatus: 'PAID',
    fulfillmentStatus: 'CONFIRMED',
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

export const mockPayouts: Payout[] = [
  {
    id: 'pay1',
    sellerId: 's1',
    amount: 15500,
    status: 'COMPLETED',
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    processedAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'pay2',
    sellerId: 's2',
    amount: 32000,
    status: 'PROCESSING',
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'pay3',
    sellerId: 's3',
    amount: 25000,
    status: 'PENDING',
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
  },
];
