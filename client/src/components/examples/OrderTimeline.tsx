import OrderTimeline from '../OrderTimeline';

export default function OrderTimelineExample() {
  return (
    <div className="max-w-md space-y-8">
      <div>
        <h3 className="mb-4 font-semibold">Shipped Order</h3>
        <OrderTimeline status="SHIPPED" createdAt={new Date().toISOString()} />
      </div>
      <div>
        <h3 className="mb-4 font-semibold">Cancelled Order</h3>
        <OrderTimeline status="CANCELLED" createdAt={new Date().toISOString()} />
      </div>
    </div>
  );
}
