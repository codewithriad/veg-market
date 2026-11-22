import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Tag,
  Trash2,
  Truck,
  X,
} from "lucide-react";
import { useCart } from "../context/useCart";

export default function CartPage() {
  const { cartItems, cartCount, updateQuantity, removeFromCart, clearCart } =
    useCart();

  const navigate = useNavigate();

  const [coupon, setCoupon] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState(false);
  const [couponError, setCouponError] = useState("");

  const subtotal = useMemo(
    () =>
      cartItems.reduce((total, item) => total + item.price * item.quantity, 0),
    [cartItems],
  );

  const deliveryFee = subtotal === 0 || subtotal >= 500 ? 0 : 60;
  const discount = appliedCoupon ? subtotal * 0.1 : 0;
  const total = subtotal + deliveryFee - discount;

  const handleCoupon = () => {
    if (coupon.trim().toUpperCase() === "FRESH10") {
      setAppliedCoupon(true);
      setCouponError("");
    } else {
      setAppliedCoupon(false);
      setCouponError("Invalid coupon code. Try FRESH10.");
    }
  };

  const handleRemove = (id: string) => {
    removeFromCart(id);
  };

  const handleQuantity = (id: string, quantity: number) => {
    updateQuantity(id, quantity);
  };

  const handleCheckout = () => {
    navigate("/checkout");
  };

  const formatPrice = (price: number) =>
    `৳${price.toLocaleString("en-BD", {
      maximumFractionDigits: 2,
    })}`;

  if (cartItems.length === 0) {
    return (
      <main className="min-h-screen bg-[#F8FAF7] px-4 py-16 sm:px-6">
        <div className="mx-auto flex max-w-xl flex-col items-center rounded-3xl bg-white px-6 py-14 text-center shadow-sm sm:px-12">
          <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-green-50">
            <ShoppingBag className="h-11 w-11 text-green-600" />
          </div>

          <span className="mb-3 rounded-full bg-green-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-green-700">
            Your cart is waiting
          </span>

          <h1 className="text-3xl font-bold tracking-tight text-gray-900">
            Your cart is empty!
          </h1>

          <p className="mt-3 max-w-sm text-sm leading-6 text-gray-500">
            Looks like you haven't added anything yet. Explore our fresh
            collection and find something delicious.
          </p>

          <Link
            to="/products"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-green-600 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-green-700"
          >
            <ShoppingCart size={18} />
            Explore Products
            <ArrowRight size={17} />
          </Link>

          <Link
            to="/"
            className="mt-5 text-sm font-medium text-gray-500 transition hover:text-green-600"
          >
            Back to Home
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F8FAF7] px-4 py-8 sm:px-6 lg:py-12">
      <div className="mx-auto max-w-7xl">
        {/* Page Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <Link
              to="/products"
              className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-green-600"
            >
              <ArrowLeft size={16} />
              Continue Shopping
            </Link>

            <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Shopping Cart
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              You have{" "}
              <span className="font-semibold text-green-600">
                {cartCount} items
              </span>{" "}
              in your shopping cart.
            </p>
          </div>

          <button
            onClick={clearCart}
            className="inline-flex w-fit items-center gap-2 rounded-lg border border-red-100 px-4 py-2.5 text-sm font-medium text-red-500 transition hover:bg-red-50"
          >
            <Trash2 size={16} />
            Clear Cart
          </button>
        </div>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-3">
          {/* Cart Products */}
          <section className="space-y-4 lg:col-span-2">
            <div className="hidden grid-cols-[minmax(0,1fr)_100px_100px_40px] items-center rounded-xl bg-white px-6 py-4 text-xs font-semibold uppercase tracking-wider text-gray-400 md:grid">
              <span>Product</span>
              <span className="text-center">Price</span>
              <span className="text-center">Quantity</span>
              <span />
            </div>

            {cartItems.map((item) => (
              <article
                key={item.id}
                className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm transition hover:shadow-md sm:p-5"
              >
                <div className="flex flex-wrap items-center gap-4 sm:flex-nowrap">
                  {/* Product Image */}
                  <div className="h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-[#F5F8F3] sm:h-28 sm:w-28">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  {/* Product Details */}
                  <div className="min-w-0 flex-1">
                    <span className="text-xs font-medium text-green-600">
                      Fresh & Natural
                    </span>

                    <h3 className="mt-1 line-clamp-2 text-base font-semibold text-gray-900 sm:text-lg">
                      {item.name}
                    </h3>

                    <p className="mt-2 text-sm font-semibold text-green-700 md:hidden">
                      {formatPrice(item.price)}
                    </p>

                    <button
                      onClick={() => handleRemove(item.id)}
                      className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-gray-400 transition hover:text-red-500"
                    >
                      <Trash2 size={14} />
                      Remove
                    </button>
                  </div>

                  {/* Desktop Price */}
                  <div className="hidden min-w-[90px] text-center md:block">
                    <p className="font-semibold text-gray-900">
                      {formatPrice(item.price)}
                    </p>
                  </div>

                  {/* Quantity */}
                  <div className="flex items-center justify-between gap-3 md:min-w-[100px] md:justify-center">
                    <div className="flex items-center rounded-lg border border-gray-200">
                      <button
                        onClick={() =>
                          handleQuantity(item.id, item.quantity - 1)
                        }
                        aria-label={`Decrease ${item.name} quantity`}
                        className="p-2 text-gray-500 transition hover:bg-green-50 hover:text-green-600"
                      >
                        <Minus size={14} />
                      </button>

                      <span className="min-w-8 text-center text-sm font-semibold text-gray-900">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() =>
                          handleQuantity(item.id, item.quantity + 1)
                        }
                        aria-label={`Increase ${item.name} quantity`}
                        className="p-2 text-gray-500 transition hover:bg-green-50 hover:text-green-600"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>

                  {/* Mobile Remove */}
                  <button
                    onClick={() => handleRemove(item.id)}
                    aria-label={`Remove ${item.name}`}
                    className="rounded-lg p-2 text-gray-400 transition hover:bg-red-50 hover:text-red-500 sm:hidden"
                  >
                    <X size={18} />
                  </button>
                </div>

                {/* Item Total */}
                <div className="mt-4 flex justify-between border-t border-dashed border-gray-100 pt-3 text-sm">
                  <span className="text-gray-500">
                    Item total ({item.quantity} × {formatPrice(item.price)})
                  </span>
                  <span className="font-bold text-gray-900">
                    {formatPrice(item.price * item.quantity)}
                  </span>
                </div>
              </article>
            ))}

            {/* Delivery Promotion */}
            <div className="flex items-start gap-3 rounded-2xl border border-green-100 bg-green-50/70 p-4">
              <div className="rounded-full bg-white p-2 text-green-600">
                <Truck size={20} />
              </div>

              <div className="flex-1">
                <p className="text-sm font-semibold text-gray-900">
                  {subtotal >= 500
                    ? "You've unlocked free delivery!"
                    : "Get free delivery on orders above ৳500"}
                </p>

                <p className="mt-1 text-xs text-gray-500">
                  {subtotal >= 500
                    ? "Enjoy free delivery on this order."
                    : `Add ${formatPrice(500 - subtotal)} more to unlock free delivery.`}
                </p>

                {subtotal < 500 && (
                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-green-100">
                    <div
                      className="h-full rounded-full bg-green-600 transition-all"
                      style={{
                        width: `${Math.min((subtotal / 500) * 100, 100)}%`,
                      }}
                    />
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* Order Summary */}
          <aside className="lg:sticky lg:top-24">
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
              <h2 className="text-xl font-bold text-gray-900">Order Summary</h2>

              <p className="mt-1 text-sm text-gray-400">
                Review your order details
              </p>

              {/* Coupon */}
              <div className="mt-6">
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Promo Code
                </label>

                <div className="flex gap-2">
                  <div className="relative min-w-0 flex-1">
                    <Tag
                      size={17}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    />
                    <input
                      type="text"
                      value={coupon}
                      onChange={(e) => {
                        setCoupon(e.target.value);
                        setCouponError("");
                      }}
                      disabled={appliedCoupon}
                      placeholder="Enter coupon"
                      className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-3 text-sm outline-none transition placeholder:text-gray-400 focus:border-green-500 focus:ring-2 focus:ring-green-100 disabled:bg-gray-50"
                    />
                  </div>

                  {appliedCoupon ? (
                    <button
                      onClick={() => {
                        setAppliedCoupon(false);
                        setCoupon("");
                      }}
                      className="rounded-xl bg-red-50 px-3 text-sm font-semibold text-red-500 hover:bg-red-100"
                    >
                      Remove
                    </button>
                  ) : (
                    <button
                      onClick={handleCoupon}
                      className="rounded-xl bg-gray-900 px-4 text-sm font-semibold text-white transition hover:bg-green-700"
                    >
                      Apply
                    </button>
                  )}
                </div>

                {couponError && (
                  <p className="mt-2 text-xs text-red-500">{couponError}</p>
                )}

                {appliedCoupon && (
                  <p className="mt-2 flex items-center gap-1 text-xs font-medium text-green-600">
                    <CheckCircle2 size={14} />
                    FRESH10 applied successfully!
                  </p>
                )}
              </div>

              {/* Price Details */}
              <div className="mt-6 space-y-4 border-t border-gray-100 pt-5">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">
                    Subtotal ({cartCount} items)
                  </span>
                  <span className="font-semibold text-gray-900">
                    {formatPrice(subtotal)}
                  </span>
                </div>

                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Delivery Fee</span>
                  <span className="font-semibold text-gray-900">
                    {deliveryFee === 0 ? (
                      <span className="text-green-600">FREE</span>
                    ) : (
                      formatPrice(deliveryFee)
                    )}
                  </span>
                </div>

                {appliedCoupon && (
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Discount (10%)</span>
                    <span className="font-semibold text-green-600">
                      -{formatPrice(discount)}
                    </span>
                  </div>
                )}

                <div className="flex justify-between border-t border-dashed border-gray-200 pt-4">
                  <span className="font-bold text-gray-900">Total Amount</span>
                  <span className="text-xl font-bold text-green-700">
                    {formatPrice(total)}
                  </span>
                </div>
              </div>

              {/* Checkout */}
              <button
                onClick={handleCheckout}
                className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-green-600 px-5 py-4 text-sm font-semibold text-white shadow-lg shadow-green-600/20 transition hover:-translate-y-0.5 hover:bg-green-700 hover:shadow-green-600/30"
              >
                Proceed to Checkout
                <ArrowRight size={18} />
              </button>

              <div className="mt-5 flex items-center justify-center gap-2 text-xs text-gray-400">
                <ShieldCheck size={16} className="text-green-600" />
                Secure and safe checkout
              </div>

              <div className="mt-5 flex items-center justify-center gap-2 border-t border-gray-100 pt-5">
                <ShoppingBag size={17} className="text-green-600" />
                <span className="text-xs text-gray-500">
                  Fresh groceries, delivered to your door.
                </span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
