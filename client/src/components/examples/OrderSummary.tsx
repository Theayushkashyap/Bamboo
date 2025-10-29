import OrderSummary from '../OrderSummary';

export default function OrderSummaryExample() {
  return (
    <div className="max-w-md">
      <OrderSummary subtotal={15500} />
    </div>
  );
}
