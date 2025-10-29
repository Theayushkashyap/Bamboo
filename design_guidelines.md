# Bamboo Marketplace Design Guidelines

## Design Approach
**System-Based Approach**: shadcn/ui component library with Tailwind CSS for a minimal, airy, production-ready marketplace interface focused on clarity and efficiency.

## Design System Foundation
**Component Library**: shadcn/ui (Button, Input, Select, Badge, Sheet, Card, Dialog, DataTable, Skeleton)
**Icon Set**: Lucide icons exclusively
**Design Philosophy**: Minimal, airy layout with generous whitespace, subtle separators, and emphasis on critical information (price, stock, distance)

## Typography
- **Hierarchy**: Clear distinction between product titles, prices (emphasized), supplier names, and metadata
- **Font Stack**: System fonts via Tailwind's default sans-serif stack
- **Weights**: Regular (400) for body, Medium (500) for labels, Semibold (600) for headings, Bold (700) for prices and CTAs
- **Sizes**: Follow shadcn/ui typography scale - sm for metadata, base for body, lg for card titles, xl-2xl for page headings

## Layout System
**Spacing Primitives**: Tailwind units 2, 4, 6, 8, 12, 16 for consistent rhythm
- Component padding: p-4 to p-6
- Section spacing: gap-6 to gap-8
- Page margins: px-4 md:px-6 lg:px-8

**Grid Patterns**:
- Product cards: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4
- Seller/Admin tables: Full-width with responsive columns
- Discover page: Split layout (list panel + map panel on desktop, toggle on mobile)

## Component Specifications

### Global Components
**AppHeader**: Fixed top navigation with brand, search input, location chip (with distance badge), cart badge (with count), user role switcher button
**AppFooter**: Minimal - links, contact, trust indicators
**FilterBar**: Horizontal chip layout with species/grade badges, price slider, radius slider (collapsible on mobile into bottom sheet)

### Discovery & Product
**MapPanel**: Full-height right panel (desktop), toggle view (mobile) with clustered markers
**ProductCard**: Image (4:3 ratio), species badge, grade badge, price (large, bold), stock pill (color-coded: green=available, yellow=low, red=out), distance badge, supplier name (subtle), Add to Cart CTA
**SupplierListItem**: Avatar/logo, name, rating (stars), distance, service radius indicator, GST placeholder chip
**ProductDetail**: Hero image gallery (carousel), specs table (2-column grid), supplier card (elevated, with contact CTA), stock indicator, price breakdown, RFQ button (secondary), Add to Cart (primary)

### Cart & Checkout
**CartTable**: Product thumbnail, name, price/unit, quantity stepper (with +/- buttons), subtotal, remove icon
**OrderSummary**: Subtotal, estimated tax, commission note (subtle), shipping, total (bold, large)
**CheckoutForm**: Single-column form with address fields, delivery notes textarea, payment method selector (radio cards showing Razorpay/Stripe logos)

### Order Tracking
**OrderTimeline**: Horizontal stepper (desktop), vertical (mobile) with status chips color-coded by state:
- PLACED (blue), CONFIRMED (indigo), PACKED (purple), SHIPPED (orange), DELIVERED (green), CANCELLED (red)
**InvoiceStubButton**: Secondary button with download icon

### Seller Dashboard
**ProductEditorRow**: Inline editable cells for price/stock with edit icon trigger, save/cancel micro-actions
**OrderRow**: Order number, buyer name, status pill, amount, action menu (3-dot) with Confirm/Advance/Cancel options

### Admin Dashboard
**KpiCards**: 2x2 or 4-column grid with large number, label, sparkline (CSS-only mini chart), trend indicator (↑/↓)
**DataTables**: Clean tables with sortable headers, status badges, action columns

## Color & Visual Treatment
**Primary Actions**: Use shadcn/ui primary color for CTAs, selected states
**Status Colors**: 
- Success/Available: green-600
- Warning/Low Stock: amber-500
- Error/Out of Stock: red-600
- Info/Processing: blue-600
**Badges**: Outlined style for filters, solid for status, subtle background for metadata
**Price Emphasis**: Larger font size, semibold weight, primary or neutral-900 color

## Mobile-First Responsive Patterns
- **Breakpoints**: sm (640px), md (768px), lg (1024px), xl (1280px)
- **Map/List Toggle**: Bottom navigation toggle on mobile, split view on desktop
- **Filter Bottom Sheet**: Slide-up modal on mobile, sticky sidebar on desktop
- **Card Layouts**: Single column mobile, 2-col tablet, 3-4 col desktop
- **Navigation**: Hamburger menu mobile, full horizontal desktop
- **Forms**: Single column always, full-width inputs on mobile

## Accessibility Standards
- **WCAG AA Contrast**: All text meets minimum contrast ratios
- **Semantic HTML**: Proper heading hierarchy, form labels, ARIA roles where needed
- **Keyboard Navigation**: Tab order, focus states (ring-2 ring-offset-2), enter/space for actions
- **Focus Indicators**: Visible focus rings on all interactive elements
- **Labels**: Explicit labels for all form inputs, aria-labels for icon-only buttons
- **Loading States**: Skeleton components for async content, loading spinners for actions

## Interactive Patterns
**Disabled States**: Reduced opacity (opacity-50), cursor-not-allowed, no hover effects
**Loading States**: Spinner icon or skeleton screens, disabled form during submission
**Empty States**: Centered icon, heading, description, primary action
**Toasts**: Top-right corner, auto-dismiss after 5s, success/error/info variants
**Confirmation Dialogs**: Modal with heading, description, cancel (secondary) + confirm (primary/destructive)
**Inline Validation**: Error messages below field, red border, error icon

## Animation Guidelines
**Minimal Motion**: Avoid unnecessary animations
**Permitted**: Fade-in for dialogs (duration-200), slide-in for sheets (duration-300), smooth scroll, hover scale on cards (scale-105)
**Map Interactions**: Smooth zoom/pan transitions when selecting markers

## Images
**Product Images**: 4:3 aspect ratio, object-cover, rounded corners (rounded-lg), lazy loaded
**Supplier Avatars**: Circular (rounded-full), 40x40px in lists, 80x80px in detail
**No Hero Images**: This is a utility-focused marketplace - focus on function over large imagery
**Gallery**: Carousel with thumbnails below, lightbox on click, swipe gestures on mobile

## Spacing & Density
**Cards**: p-4 with gap-3 between elements
**Forms**: gap-4 between fields, gap-6 between sections
**Page Containers**: max-w-7xl mx-auto px-4 md:px-6 lg:px-8
**Content Sections**: py-6 md:py-8 between major sections

## Theme Configuration
**Light Mode Default**: Neutral backgrounds (neutral-50 for page, white for cards), dark text
**Optional Dark Mode**: Can implement with dark: variants, invert backgrounds
**Shadows**: Subtle elevation - shadow-sm for cards, shadow-md for dialogs, shadow-lg for dropdowns

This design system prioritizes clarity, speed of comprehension, and efficient task completion for a B2B marketplace context.