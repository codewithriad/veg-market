import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import {
  ArrowLeft,
  Heart,
  Minus,
  Plus,
  ShoppingCart,
  Star,
  Truck,
  ShieldCheck,
  RefreshCw,
} from "lucide-react";

import { useCart } from "../context/useCart";
import { useWishlist } from "../hooks/useWishlist";
import type { Product } from "../types/product";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api/";

const ProductDetailsPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const { addToCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();

  // Product states
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // UI states
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState("");

  // Fetch single product from backend
  useEffect(() => {
    if (!id) {
      return;
    }

    let ignore = false;

    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError("");

        setProduct(null);
        setSelectedImage("");
        setQuantity(1);

        const response = await fetch(
          `${API_URL.replace(/\/?$/, "/")}products/${id}`,
        );

        if (!response.ok) {
          throw new Error(
            response.status === 404
              ? "Product not found"
              : "Failed to fetch product",
          );
        }

        const result = await response.json();

        // Backend response: { success: true, data: product }
        if (!result.data) {
          throw new Error("Product data is missing");
        }

        if (!ignore) {
          setProduct(result.data);
        }
      } catch (err) {
        if (!ignore) {
          setError(err instanceof Error ? err.message : "Something went wrong");
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    fetchProduct();

    return () => {
      ignore = true;
    };
  }, [id]);

  const displayError = !id ? "Invalid product ID" : error;

  // Loading state
  if (loading && id) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-lg font-semibold text-green-700">
          Loading product...
        </p>
      </div>
    );
  }

  // Error state
  if (displayError || !product) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-4">
        <h2 className="text-2xl font-bold text-gray-800">
          {displayError || "Product not found"}
        </h2>

        <p className="text-center text-gray-500">
          The product may have been removed or is unavailable.
        </p>

        <button
          onClick={() => navigate("/products")}
          className="rounded-xl bg-green-600 px-6 py-3 font-semibold text-white transition hover:bg-green-700"
        >
          Back to Products
        </button>
      </div>
    );
  }

  // Product images
  const productImages = product.images?.length
    ? product.images
    : [product.thumbnail];

  const activeImage = productImages.includes(selectedImage)
    ? selectedImage
    : productImages[0];

  // Discount calculation
  const discountPercentage = product.discountPercentage ?? 0;

  const discountedPrice =
    product.price - (product.price * discountPercentage) / 100;

  // Wishlist
  const saved = isWishlisted(String(product._id));

  // Stock
  const isOutOfStock = product.stock <= 0;

  // Quantity handlers
  const increaseQuantity = () => {
    setQuantity((prev) => Math.min(prev + 1, product.stock));
  };

  const decreaseQuantity = () => {
    setQuantity((prev) => Math.max(1, prev - 1));
  };

  // Add to Cart
  const handleAddToCart = () => {
    if (isOutOfStock) return;

    addToCart({
      id: String(product._id),
      name: product.title,
      price: discountedPrice,
      image: product.thumbnail,
      quantity,
      category: product.category,
      categoryId: String(product.categoryId ?? ""),
    });
  };

  // Toggle Wishlist
  const handleToggleWishlist = () => {
    toggleWishlist({
      id: String(product._id),
      title: product.title,
      price: product.price,
      thumbnail: product.thumbnail,
      category: product.category,
      categoryId: String(product.categoryId ?? ""),
    });
  };

  return (
    <section className="min-h-screen bg-gray-50/70 py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Back Navigation */}
        <button
          onClick={() => navigate(-1)}
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-green-700"
        >
          <ArrowLeft size={18} />
          Back to Products
        </button>

        {/* Product Details */}
        <div className="grid grid-cols-1 gap-8 rounded-3xl border border-gray-100 bg-white p-4 shadow-sm sm:p-6 lg:grid-cols-2 lg:gap-12 lg:p-10">
          {/* Image Gallery */}
          <div>
            <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-2xl bg-gray-50 p-6 sm:p-10">
              <img
                src={activeImage || product.thumbnail}
                alt={product.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                onError={(event) => {
                  event.currentTarget.onerror = null;
                  event.currentTarget.src =
                    "https://placehold.co/600x400?text=Product+Image";
                }}
              />

              {/* Discount Badge */}
              {discountPercentage > 0 && (
                <span className="absolute left-4 top-4 rounded-full bg-red-500 px-4 py-2 text-sm font-bold text-white">
                  -{Math.round(discountPercentage)}% OFF
                </span>
              )}

              {/* Wishlist Button */}
              <button
                onClick={handleToggleWishlist}
                aria-label={saved ? "Remove from wishlist" : "Add to wishlist"}
                className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white shadow-md transition hover:scale-110"
              >
                <Heart
                  size={21}
                  className={
                    saved ? "fill-red-500 text-red-500" : "text-gray-600"
                  }
                />
              </button>
            </div>

            {/* Thumbnail Images */}
            {productImages.length > 1 && (
              <div className="mt-4 grid grid-cols-4 gap-3">
                {productImages.map((image, index) => (
                  <button
                    key={`${image}-${index}`}
                    onClick={() => setSelectedImage(image)}
                    className={`aspect-square overflow-hidden rounded-xl border-2 bg-gray-50 p-2 transition ${
                      activeImage === image
                        ? "border-green-600"
                        : "border-transparent hover:border-green-200"
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${product.title} ${index + 1}`}
                      loading="lazy"
                      className="h-full w-full object-contain"
                      onError={(event) => {
                        event.currentTarget.onerror = null;
                        event.currentTarget.src =
                          "https://placehold.co/200x200?text=Image";
                      }}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Information */}
          <div className="flex flex-col">
            {/* Category */}
            <span className="w-fit rounded-full bg-green-50 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-green-700">
              {product.category}
            </span>

            {/* Title */}
            <h1 className="mt-4 text-2xl font-bold leading-tight text-gray-900 sm:text-3xl lg:text-4xl">
              {product.title}
            </h1>

            {/* Rating and Stock */}
            <div className="mt-4 flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-1">
                <Star size={18} className="fill-amber-400 text-amber-400" />

                <span className="font-semibold text-gray-800">
                  {product.rating ?? "No rating"}
                </span>
              </div>

              <span className="text-sm text-gray-400">|</span>

              <span
                className={`text-sm font-semibold ${
                  isOutOfStock ? "text-red-500" : "text-green-600"
                }`}
              >
                {isOutOfStock ? "Out of Stock" : `${product.stock} Available`}
              </span>
            </div>

            {/* Price */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <span className="text-3xl font-bold text-green-700">
                ৳{discountedPrice.toFixed(2)}
              </span>

              {discountPercentage > 0 && (
                <>
                  <span className="text-lg text-gray-400 line-through">
                    ৳{product.price.toFixed(2)}
                  </span>

                  <span className="rounded-lg bg-red-50 px-3 py-1 text-xs font-bold text-red-600">
                    Save {discountPercentage}%
                  </span>
                </>
              )}
            </div>

            {/* Description */}
            <div className="mt-7 border-t border-gray-100 pt-6">
              <h2 className="text-lg font-semibold text-gray-900">
                Product Description
              </h2>

              <p className="mt-3 text-sm leading-7 text-gray-500">
                {product.description}
              </p>
            </div>

            {/* Quantity */}
            <div className="mt-7">
              <h3 className="mb-3 text-sm font-semibold text-gray-800">
                Quantity
              </h3>

              <div className="flex items-center gap-4">
                <div className="flex items-center rounded-xl border border-gray-200">
                  <button
                    onClick={decreaseQuantity}
                    disabled={quantity <= 1}
                    className="p-3 text-gray-600 transition hover:text-green-700 disabled:opacity-40"
                    aria-label="Decrease quantity"
                  >
                    <Minus size={17} />
                  </button>

                  <span className="min-w-10 text-center font-semibold text-gray-900">
                    {quantity}
                  </span>

                  <button
                    onClick={increaseQuantity}
                    disabled={isOutOfStock || quantity >= product.stock}
                    className="p-3 text-gray-600 transition hover:text-green-700 disabled:opacity-40"
                    aria-label="Increase quantity"
                  >
                    <Plus size={17} />
                  </button>
                </div>

                <span className="text-xs text-gray-400">
                  Maximum {product.stock} items
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button
                onClick={handleAddToCart}
                disabled={isOutOfStock}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-green-600 px-6 py-4 font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:bg-gray-400"
              >
                <ShoppingCart size={20} />

                {isOutOfStock ? "Out of Stock" : "Add to Cart"}
              </button>

              <button
                onClick={handleToggleWishlist}
                className={`flex items-center justify-center gap-2 rounded-xl border px-6 py-4 font-semibold transition ${
                  saved
                    ? "border-red-200 bg-red-50 text-red-500"
                    : "border-gray-200 text-gray-700 hover:border-red-200 hover:text-red-500"
                }`}
              >
                <Heart size={20} className={saved ? "fill-current" : ""} />

                {saved ? "Saved" : "Wishlist"}
              </button>
            </div>

            {/* Additional Information */}
            <div className="mt-8 grid grid-cols-1 gap-4 border-t border-gray-100 pt-6 sm:grid-cols-3">
              <div className="flex items-center gap-3">
                <Truck size={23} className="text-green-600" />

                <div>
                  <p className="text-xs font-semibold text-gray-800">
                    Fast Delivery
                  </p>

                  <p className="text-xs text-gray-400">Fresh at your door</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <ShieldCheck size={23} className="text-green-600" />

                <div>
                  <p className="text-xs font-semibold text-gray-800">
                    Quality Assured
                  </p>

                  <p className="text-xs text-gray-400">Carefully selected</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <RefreshCw size={23} className="text-green-600" />

                <div>
                  <p className="text-xs font-semibold text-gray-800">
                    Fresh Products
                  </p>

                  <p className="text-xs text-gray-400">Quality you can trust</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Continue Shopping */}
        <div className="mt-8 flex justify-center">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 rounded-xl border border-green-600 px-6 py-3 text-sm font-semibold text-green-700 transition hover:bg-green-50"
          >
            <ArrowLeft size={16} />
            Continue Shopping
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ProductDetailsPage;
