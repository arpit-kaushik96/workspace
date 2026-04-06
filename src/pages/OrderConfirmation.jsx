import { useParams, useLocation, useNavigate } from "react-router-dom";

export default function OrderConfirmation() {
  const { id } = useParams();
  const { state } = useLocation();
  const navigate = useNavigate();
  const order = state?.order;

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (!order) {
    return (
      <div className="max-w-5xl mx-auto p-6">
        <h1 className="text-3xl font-bold mb-6">Order Not Found</h1>
        <p className="text-slate-600 mb-6">
          We couldn't find details for order #{id}
        </p>
        <button
          onClick={() => navigate("/")}
          className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-6 rounded-lg font-medium"
        >
          Back to Home
        </button>
      </div>
    );
  }

  const subtotal = order.items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  return (
    <div className="max-w-3xl mx-auto p-6">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
          <svg
            className="w-8 h-8 text-green-600"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fillRule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
              clipRule="evenodd"
            />
          </svg>
        </div>
        <h1 className="text-3xl font-bold text-slate-900 mb-2">
          Order Confirmed!
        </h1>
        <p className="text-slate-600 text-lg">
          Thank you for your purchase. Your order has been confirmed.
        </p>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-slate-600 mb-1">Order Number</p>
            <p className="text-2xl font-bold text-slate-900">#{order.id}</p>
          </div>
          <div>
            <p className="text-sm text-slate-600 mb-1">Order Date</p>
            <p className="text-lg font-medium text-slate-900">
              {formatDate(order.createdAt)}
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-lg p-6 mb-8">
        <h2 className="text-xl font-bold text-slate-900 mb-4">
          Shipping Information
        </h2>
        <div className="bg-slate-50 rounded-lg p-4">
          <p className="text-slate-900 font-medium">{order.customer.name}</p>
          <p className="text-slate-600">{order.customer.address}</p>
          <p className="text-slate-600">{order.customer.phone}</p>
          <p className="text-slate-600">{order.customer.email}</p>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-lg p-6 mb-8">
        <h2 className="text-xl font-bold text-slate-900 mb-4">Order Items</h2>
        <div className="space-y-4">
          {order.items.map((item) => (
            <div
              key={item.id}
              className="flex justify-between items-center pb-4 border-b border-slate-200 last:border-b-0"
            >
              <div>
                <p className="text-slate-900 font-medium">{item.title}</p>
                <p className="text-slate-600 text-sm">
                  Quantity: {item.quantity}
                </p>
              </div>
              <div className="text-right">
                <p className="text-slate-900 font-semibold">
                  ${item.price.toFixed(2)}
                </p>
                <p className="text-slate-600 text-sm">
                  ${(item.price * item.quantity).toFixed(2)} total
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-slate-50 border border-slate-200 rounded-lg p-6 mb-8">
        <div className="space-y-3">
          <div className="flex justify-between text-slate-600">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-slate-600">
            <span>Shipping</span>
            <span>Free</span>
          </div>
          <div className="flex justify-between text-slate-600 pb-3 border-b border-slate-300">
            <span>Tax (8%)</span>
            <span>${tax.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-lg font-bold text-slate-900">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <button
          onClick={() => navigate("/")}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-lg font-semibold transition-colors"
        >
          Continue Shopping
        </button>
        <button
          onClick={() => window.print()}
          className="w-full border border-slate-300 hover:bg-slate-50 text-slate-900 py-3 px-6 rounded-lg font-semibold transition-colors"
        >
          Print Order
        </button>
      </div>
    </div>
  );
}
