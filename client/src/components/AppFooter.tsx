import { Link } from 'wouter';
import { Leaf, Shield, Truck, Phone } from 'lucide-react';

export default function AppFooter() {
  return (
    <footer className="border-t bg-card mt-auto">
      <div className="mx-auto max-w-7xl px-4 py-12 md:px-6">
        <div className="grid gap-8 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
                <span className="text-sm font-bold">B</span>
              </div>
              <span className="text-lg font-semibold">Bamboo Marketplace</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Connecting buyers with quality bamboo suppliers across India.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Marketplace</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/discover">
                  <a className="hover:text-foreground" data-testid="link-discover">
                    Discover Suppliers
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/cart">
                  <a className="hover:text-foreground" data-testid="link-cart">
                    Shopping Cart
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/seller">
                  <a className="hover:text-foreground" data-testid="link-seller">
                    Become a Seller
                  </a>
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Support</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Help Center</li>
              <li>Terms of Service</li>
              <li>Privacy Policy</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Trust & Safety</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Shield className="h-4 w-4 text-primary" />
                <span>Verified Suppliers</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Truck className="h-4 w-4 text-primary" />
                <span>Tracked Delivery</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Leaf className="h-4 w-4 text-primary" />
                <span>Sustainable Sourcing</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
          © 2025 Bamboo Marketplace. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
