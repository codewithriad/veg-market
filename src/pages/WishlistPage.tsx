import { Link } from "react-router-dom";
import {
  Heart,
  ShoppingCart,
  Trash2,
  ArrowRight,
  ShoppingBag,
} from "lucide-react";

import { useCart } from "../context/useCart";
import { useWishlist } from "../hooks/useWishlist";

const WishlistPage = () => {
  const { addToCart } = useCart();

  const { wishlistItems, removeFromWishlist } = useWishlist();

  return (
    <section className="min-h-screen bg-gray-50/70 py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="mb-2 flex items-center gap-2 text-green-600">
              <Heart size={20} className="fill-current" />
              <span className="text-sm font-semibold uppercase tracking-wider">
                My Favorites
              </span>
            </div>

            <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">
              My Wishlist
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              Keep your favorite fresh products in one place.
            </p>
          </div>

          <span className="rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700">
            {wishlistItems.length} Items Saved
          </span>
        </div>

        {/* Empty Wishlist */}
        {wishlistItems.length === 0 ? (
          <div className="flex min-h-[400px] flex-col items-center justify-center rounded-2xl border border-gray-100 bg-white px-5 py-12 text-center shadow-sm">
            <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-green-50">
              <Heart size={38} className="text-green-600" />
            </div>

            <h2 className="text-xl font-bold text-gray-900">
              Your wishlist is empty!
            </h2>

            <p className="mt-2 max-w-sm text-sm leading-6 text-gray-500">
              You haven't saved any products yet. Explore our fresh collection
              and add your favorites here.
            </p>

            <Link
              to="/products"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-green-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-green-700"
            >
              <ShoppingBag size={18} />
              Browse Products
              <ArrowRight size={16} />
            </Link>
          </div>
        ) : (
          <>
            {/* Wishlist Products */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {wishlistItems.map((product) => (
                <div
                  key={product.id}
                  className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  {/* Product Image */}
                  <div className="relative flex h-52 items-center justify-center overflow-hidden bg-gray-50 p-5">
                    <img
                      src={product.thumbnail}
                      alt={product.title}
                      className="h-full w-full object-contain transition duration-500 group-hover:scale-110"
                    />

                    <button
                      onClick={() => removeFromWishlist(product.id)}
                      aria-label="Remove from wishlist"
                      className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white text-red-500 shadow-sm transition hover:bg-red-50"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>

                  {/* Product Details */}
                  <div className="p-4">
                    <p className="text-xs font-medium text-green-600">
                      {product.category}
                    </p>

                    <h3 className="mt-2 line-clamp-1 font-semibold text-gray-900">
                      {product.title}
                    </h3>

                    <div className="mt-3 flex items-center justify-between">
                      <p className="text-lg font-bold text-gray-900">
                        ৳{product.price}
                      </p>

                      <button
                        onClick={() =>
                          addToCart({
                            id: product.id,
                            name: product.title,
                            price: product.price,
                            image: product.thumbnail,
                            quantity: 1,
                            category: "",
                            categoryId: "",
                          })
                        }
                        className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-600 text-white transition hover:bg-green-700"
                        aria-label="Add to cart"
                      >
                        <ShoppingCart size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Continue Shopping */}
            <div className="mt-8 flex justify-center">
              <Link
                to="/products"
                className="inline-flex items-center gap-2 rounded-xl border border-green-600 px-6 py-3 text-sm font-semibold text-green-700 transition hover:bg-green-50"
              >
                Continue Shopping
                <ArrowRight size={16} />
              </Link>
            </div>
          </>
        )}
      </div>
    </section>
  );
};

export default WishlistPage;
