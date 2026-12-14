import { Heart, ShoppingCart, Star } from "lucide-react";
import { useNavigate } from "react-router-dom";
import type { Product } from "../../types/product";

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  onToggleWishlist: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

const ProductCard = ({
  product,
  isWishlisted,
  onToggleWishlist,
  onAddToCart,
}: ProductCardProps) => {
  const navigate = useNavigate();

  // Handle optional discount safely
  const discount = product.discountPercentage ?? 0;

  // Calculate discounted price
  const discountedPrice = product.price - (product.price * discount) / 100;

  // Handle optional rating
  const rating = product.rating ?? 0;

  // Handle MongoDB ID
  const productId = product._id;

  // Handle stock availability
  const isAvailable = product.isAvailable !== false && product.stock > 0;

  return (
    <article
      onClick={() => navigate(`/products/${productId}`)}
      className="group cursor-pointer overflow-hidden rounded-2xl border border-gray-100 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-green-200 hover:shadow-xl"
    >
      {/* Product Image */}
      <div className="relative h-48 overflow-hidden bg-gray-50">
        <img
          src={product.thumbnail}
          alt={product.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          onError={(e) => {
            e.currentTarget.onerror = null; // Prevents infinite loop if placeholder fails
            const target = e.target as HTMLImageElement;
            target.src = "https://placehold.co/600x400?text=Product+Image";
          }}
        />

        {/* Discount Badge */}
        {(product.discountPercentage ?? 0) > 0 && (
          <span className="absolute left-3 top-3 rounded-full bg-red-500 px-3 py-1 text-xs font-semibold text-white">
            {discount}% OFF
          </span>
        )}

        {/* Wishlist Button */}
        <button
          type="button"
          aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
          onClick={(event) => {
            event.stopPropagation();
            onToggleWishlist(product);
          }}
          className={`absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-md transition-colors ${
            isWishlisted ? "text-red-500" : "text-gray-500 hover:text-red-500"
          }`}
        >
          <Heart size={18} fill={isWishlisted ? "currentColor" : "none"} />
        </button>

        {/* Availability */}
        {!isAvailable && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/40">
            <span className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-red-600">
              Out of Stock
            </span>
          </div>
        )}
      </div>

      {/* Product Information */}
      <div className="p-4">
        {/* Category */}
        <p className="mb-1 text-xs font-medium uppercase tracking-wide text-green-600">
          {product.category}
        </p>

        {/* Product Title */}
        <h3 className="line-clamp-1 text-base font-semibold text-gray-800 transition-colors group-hover:text-green-700">
          {product.title}
        </h3>

        {/* Description */}
        <p className="mt-1 line-clamp-2 min-h-10 text-sm text-gray-500">
          {product.description}
        </p>

        {/* Rating */}
        <div className="mt-3 flex items-center gap-1">
          <Star size={15} className="fill-yellow-400 text-yellow-400" />
          <span className="text-sm font-medium text-gray-700">
            {rating > 0 ? rating.toFixed(1) : "New"}
          </span>
        </div>

        {/* Price and Cart */}
        <div className="mt-4 flex items-center justify-between gap-2">
          <div>
            <p className="text-lg font-bold text-green-700">
              ৳{discountedPrice.toFixed(2)}
            </p>

            {discount > 0 && (
              <p className="text-xs text-gray-400 line-through">
                ৳{product.price.toFixed(2)}
              </p>
            )}
          </div>

          {/* Add to Cart */}
          <button
            type="button"
            disabled={!isAvailable}
            onClick={(event) => {
              event.stopPropagation();
              onAddToCart(product);
            }}
            className="flex items-center gap-2 rounded-xl bg-green-600 px-3 py-2 text-sm font-semibold text-white transition-colors hover:bg-green-700 disabled:cursor-not-allowed disabled:bg-gray-300"
          >
            <ShoppingCart size={16} />
            <span>Add</span>
          </button>
        </div>

        {/* Stock Information */}
        <p className="mt-3 text-xs text-gray-400">
          {isAvailable
            ? `${product.stock} items available`
            : "Currently unavailable"}
        </p>
      </div>
    </article>
  );
};

export default ProductCard;
