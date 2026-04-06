import { useNavigate, useParams } from "react-router-dom";
import { useProduct } from "../hooks/useApi";
import { useCart } from "../context/AppContext";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: product, isLoading, error } = useProduct(parseInt(id));
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    if (product) {
      addToCart(product);
      alert(`${product.title} added to cart!`);
    }
  };

  if (isLoading) {
    return (
      <div className="max-w-5xl mx-auto p-6">
        <p className="text-slate-600">Loading product…</p>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="max-w-5xl mx-auto p-6">
        <p className="text-red-600">Product not found</p>
        <button
          onClick={() => navigate("/")}
          className="mt-4 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded"
        >
          Back to Products
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto p-6">
      <button
        onClick={() => navigate("/")}
        className="mb-6 text-blue-600 hover:text-blue-700 font-medium flex items-center gap-2"
      >
        <span>←</span> Back to Products
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-gradient-to-br from-slate-100 to-slate-200 rounded-lg overflow-hidden h-96 flex items-center justify-center">
          <img
            src={product.image}
            alt={product.title}
            className="object-cover h-full w-full"
          />
        </div>

        <div className="flex flex-col justify-between">
          <div>
            <p className="text-sm text-slate-500 uppercase tracking-widest mb-2">
              {product.category}
            </p>
            <h1 className="text-4xl font-bold text-slate-900 mb-4">
              {product.title}
            </h1>

            <p className="text-5xl font-bold text-blue-600 mb-8">
              ${product.price.toFixed(2)}
            </p>

            <p className="text-slate-700 leading-relaxed mb-8 text-lg">
              {product.description}
            </p>

            <div className="bg-slate-50 rounded-lg p-4 mb-8">
              <p className="text-sm text-slate-600">
                <span className="font-semibold">Free Shipping</span> on all orders
              </p>
              <p className="text-sm text-slate-600">
                <span className="font-semibold">30-day</span> return guarantee
              </p>
            </div>
          </div>

          <button
            onClick={handleAddToCart}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-lg font-semibold text-lg transition-colors shadow-md hover:shadow-lg"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
