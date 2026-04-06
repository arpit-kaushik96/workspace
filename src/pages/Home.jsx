import { useNavigate } from "react-router-dom";
import { useProducts } from "../hooks/useApi";
import { useCart } from "../context/AppContext";

export default function Home() {
  const navigate = useNavigate();
  const { data: products = [], isLoading, error } = useProducts();
  const { addToCart } = useCart();

  const handleViewDetails = (productId) => {
    navigate(`/product/${productId}`);
  };

  const handleAddToCart = (product) => {
    addToCart(product);
    // Show a brief success message (you could add a toast here)
    alert(`${product.title} added to cart!`);
  };

  if (isLoading) {
    return (
      <div className="max-w-5xl mx-auto p-6">
        <p className="text-slate-600">Loading products…</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-5xl mx-auto p-6">
        <p className="text-red-600">Error: {error.message}</p>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-slate-900 mb-2">React Retail</h1>
        <p className="text-slate-600 text-lg">
          Discover high-quality tech products for developers
        </p>
      </div>

      {products.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="border border-slate-200 rounded-lg bg-white shadow-sm hover:shadow-lg transition-shadow duration-200 hover:-translate-y-1 flex flex-col h-full"
            >
              <div className="h-48 bg-gradient-to-br from-slate-100 to-slate-200 rounded-t-lg flex items-center justify-center overflow-hidden">
                <img
                  src={product.image}
                  alt={product.title}
                  className="object-cover h-full w-full hover:scale-105 transition-transform duration-200"
                />
              </div>

              <div className="p-4 flex flex-col flex-grow">
                <h2 className="font-semibold text-slate-900 text-lg mb-1">
                  {product.title}
                </h2>
                <p className="text-slate-500 text-xs uppercase tracking-wider mb-2">
                  {product.category}
                </p>
                <p className="text-slate-600 text-sm mb-4 flex-grow">
                  {product.description}
                </p>

                <p className="text-2xl font-bold text-blue-600 mb-4">
                  ${product.price.toFixed(2)}
                </p>

                <div className="flex gap-2">
                  <button
                    onClick={() => handleViewDetails(product.id)}
                    className="flex-1 bg-slate-200 hover:bg-slate-300 text-slate-800 py-2 px-3 rounded-lg text-sm font-medium transition-colors"
                  >
                    Details
                  </button>
                  <button
                    onClick={() => handleAddToCart(product)}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 px-3 rounded-lg text-sm font-medium transition-colors"
                  >
                    Add
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
