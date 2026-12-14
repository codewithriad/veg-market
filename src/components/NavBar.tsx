import { useEffect, useId, useRef, useState } from "react";
import {
  Link,
  NavLink,
  useNavigate,
  useSearchParams,
  useLocation,
} from "react-router-dom";

import {
  Heart,
  MapPin,
  Menu,
  Search,
  ShoppingBag,
  User,
  X,
  ArrowRight,
  Home,
  Info,
  Mail,
} from "lucide-react";

import { useCart } from "../context/useCart";
import { useWishlist } from "../hooks/useWishlist";

// Badge component
interface BadgeProps {
  count: number;
  className?: string;
}

const Badge = ({ count, className = "" }: BadgeProps) => {
  if (count <= 0) return null;

  return (
    <span
      className={`absolute -right-1.5 -top-1.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-orange-500 px-1 text-[10px] font-bold text-white ring-2 ring-white ${className}`}
    >
      {count > 99 ? "99+" : count}
    </span>
  );
};

// Navigation configuration
const navigation = [
  { href: "/", label: "Home", icon: Home, end: true },
  { href: "/products", label: "Shop", icon: ShoppingBag },
  { href: "/about", label: "About Us", icon: Info },
  { href: "/contact", label: "Contact Us", icon: Mail },
];

const accountLinks = [
  { href: "/track-order", label: "Track Order", icon: MapPin },
  { href: "/login", label: "Sign In", icon: User },
];

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();

  const { cartCount } = useCart();
  const { wishlistCount } = useWishlist();

  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(() => window.scrollY > 4);

  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchId = useId();

  const currentQuery = searchParams.get("q") || "";

  // Scroll shadow
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 4);
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Close menu on route changes
  const previousPath = useRef(location.pathname);

  useEffect(() => {
    if (previousPath.current !== location.pathname) {
      previousPath.current = location.pathname;
      setMenuOpen(false);
      setSearchOpen(false);
    }
  }, [location.pathname]);

  // Escape key + body scroll lock
  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    document.body.style.overflow = "hidden";

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  // Focus search input
  useEffect(() => {
    if (searchOpen) {
      searchInputRef.current?.focus();
    }
  }, [searchOpen]);

  // Mobile menu toggle
  const toggleMenu = () => {
    setMenuOpen((prev) => !prev);
    setSearchOpen(false);
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  // Search submit
  const handleSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const query = String(formData.get("search") || "").trim();

    if (!query) {
      navigate("/products");
      setSearchOpen(false);
      return;
    }

    navigate(`/products?q=${encodeURIComponent(query)}`);
    setSearchOpen(false);
  };

  // Styles
  const iconButton =
    "relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-stone-700 transition-all duration-200 hover:bg-emerald-50 hover:text-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500";

  const desktopLink = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium transition-colors ${
      isActive
        ? "bg-emerald-50 text-emerald-700"
        : "text-stone-700 hover:bg-emerald-50 hover:text-emerald-700"
    }`;

  const mobileLink =
    "flex items-center gap-3 rounded-xl px-4 py-3.5 text-sm font-semibold text-stone-700 transition-all duration-200 hover:bg-emerald-50 hover:text-emerald-700 active:scale-[0.98]";

  return (
    <>
      {/* ================= HEADER ================= */}
      <header
        className={`sticky top-0 z-40 border-b border-emerald-100/80 bg-white/95 backdrop-blur-xl transition-shadow duration-300 ${
          scrolled ? "shadow-[0_5px_25px_-12px_rgba(6,78,59,0.25)]" : ""
        }`}
      >
        <div className="relative mx-auto max-w-[100rem] px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between gap-3 sm:h-[72px] lg:h-[82px]">
            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={toggleMenu}
              aria-label={
                menuOpen ? "Close navigation menu" : "Open navigation menu"
              }
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              className={`${iconButton} lg:hidden`}
            >
              <span className="transition-transform duration-200">
                {menuOpen ? <X size={25} /> : <Menu size={25} />}
              </span>
            </button>

            {/* Logo */}
            <Link
              to="/"
              aria-label="Veg Market Home"
              className="flex shrink-0 items-center"
            >
              <img
                src="/nav-logo.png"
                alt="Veg Market"
                className="h-9 w-auto object-contain sm:h-11 lg:h-14"
                width={160}
                height={56}
                fetchPriority="high"
              />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden items-center gap-1 xl:flex">
              {navigation.map(({ href, label, end }) => (
                <NavLink key={href} to={href} end={end} className={desktopLink}>
                  {label}
                </NavLink>
              ))}
            </nav>

            {/* Right Actions */}
            <div className="flex shrink-0 items-center gap-1 sm:gap-2">
              {/* Search */}
              <button
                type="button"
                onClick={() => {
                  setSearchOpen((prev) => !prev);
                  setMenuOpen(false);
                }}
                aria-label={searchOpen ? "Close search" : "Open search"}
                aria-expanded={searchOpen}
                aria-controls="navbar-search"
                className={`${iconButton} ${
                  searchOpen ? "bg-emerald-50 text-emerald-700" : ""
                }`}
              >
                {searchOpen ? <X size={21} /> : <Search size={21} />}
              </button>

              {/* Wishlist */}
              <Link
                to="/wishlist"
                onClick={closeMenu}
                className={`${iconButton} hidden sm:flex`}
                aria-label={`Wishlist with ${wishlistCount} items`}
              >
                <span className="relative">
                  <Heart size={22} />
                  <Badge count={wishlistCount} />
                </span>
              </Link>

              {/* Cart */}
              <Link
                to="/cart"
                onClick={closeMenu}
                aria-label={`Cart with ${cartCount} items`}
                className="relative ml-1 flex h-10 items-center gap-2 rounded-full bg-emerald-600 px-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-emerald-700 hover:shadow-md sm:px-5"
              >
                <span className="relative">
                  <ShoppingBag size={19} />
                  <Badge count={cartCount} />
                </span>

                <span className="hidden sm:inline">Cart</span>
              </Link>

              {/* Desktop Account */}
              <Link
                to="/login"
                aria-label="Sign in to your account"
                title="My Account"
                className={`${iconButton} hidden lg:flex`}
              >
                <User size={21} />
              </Link>
            </div>
          </div>

          {/* ================= SEARCH PANEL ================= */}
          <div
            id="navbar-search"
            aria-hidden={!searchOpen}
            className={`absolute left-0 right-0 top-full z-50 px-4 transition-all duration-300 sm:px-6 lg:px-8 ${
              searchOpen
                ? "visible translate-y-0 opacity-100"
                : "invisible pointer-events-none -translate-y-3 opacity-0"
            }`}
          >
            <div className="mx-auto max-w-3xl rounded-b-2xl border border-t-0 border-emerald-100 bg-white p-4 shadow-xl">
              <form
                role="search"
                onSubmit={handleSearch}
                className="flex items-center gap-2"
              >
                <div className="relative flex-1">
                  <Search
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-emerald-600"
                  />

                  <label htmlFor={searchId} className="sr-only">
                    Search products
                  </label>

                  <input
                    key={currentQuery}
                    ref={searchInputRef}
                    id={searchId}
                    name="search"
                    type="search"
                    defaultValue={currentQuery}
                    placeholder="Search fresh vegetables, fruits..."
                    className="w-full rounded-full border border-emerald-100 bg-emerald-50/60 py-3 pl-11 pr-4 text-sm text-stone-800 outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10"
                  />
                </div>

                <button
                  type="submit"
                  className="flex h-11 items-center gap-2 rounded-full bg-emerald-600 px-5 text-sm font-semibold text-white transition hover:bg-emerald-700"
                >
                  Search
                  <ArrowRight size={16} />
                </button>
              </form>

              <p className="mt-2 px-3 text-xs text-stone-400">
                Find fresh products from Veg Market
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* ================= MOBILE NAVIGATION ================= */}
      <div
        className={`fixed inset-0 z-[60] lg:hidden ${
          menuOpen ? "visible" : "invisible pointer-events-none"
        }`}
        role="dialog"
        aria-modal={menuOpen ? "true" : undefined}
        aria-label="Mobile navigation"
        id="mobile-navigation"
        aria-hidden={!menuOpen}
      >
        {/* Backdrop */}
        <button
          type="button"
          aria-label="Close navigation menu"
          tabIndex={menuOpen ? 0 : -1}
          onClick={closeMenu}
          className={`absolute inset-0 bg-stone-950/50 backdrop-blur-[3px] transition-opacity duration-300 ${
            menuOpen ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Drawer */}
        <aside
          className={`absolute left-0 top-0 flex h-[100dvh] w-[300px] max-w-[85%] flex-col overflow-y-auto bg-white shadow-2xl transition-transform duration-300 ease-out ${
            menuOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          {/* Drawer Header */}
          <div className="sticky top-0 z-10 flex items-center justify-between border-b border-emerald-100 bg-white px-5 py-5">
            <Link to="/" onClick={closeMenu} aria-label="Veg Market Home">
              <img
                src="/nav-logo.png"
                alt="Veg Market"
                className="h-10 w-auto object-contain"
              />
            </Link>

            <button
              type="button"
              onClick={closeMenu}
              aria-label="Close menu"
              className={iconButton}
              tabIndex={menuOpen ? 0 : -1}
            >
              <X size={23} />
            </button>
          </div>

          {/* Navigation */}
          <div className="flex-1 px-4 py-6">
            <p className="mb-3 px-4 text-xs font-bold uppercase tracking-widest text-stone-400">
              Main Menu
            </p>

            <nav className="flex flex-col gap-1">
              {navigation.map(({ href, label, icon: Icon, end }) => (
                <NavLink
                  key={href}
                  to={href}
                  end={end}
                  onClick={closeMenu}
                  tabIndex={menuOpen ? 0 : -1}
                  className={({ isActive }) =>
                    `${mobileLink} ${
                      isActive ? "bg-emerald-50 text-emerald-700" : ""
                    }`
                  }
                >
                  <Icon size={20} />
                  <span>{label}</span>
                </NavLink>
              ))}
            </nav>

            <div className="my-6 border-t border-emerald-100" />

            <p className="mb-3 px-4 text-xs font-bold uppercase tracking-widest text-stone-400">
              Your Account
            </p>

            <nav className="flex flex-col gap-1">
              {accountLinks.map(({ href, label, icon: Icon }) => (
                <NavLink
                  key={href}
                  to={href}
                  onClick={closeMenu}
                  tabIndex={menuOpen ? 0 : -1}
                  className={({ isActive }) =>
                    `${mobileLink} ${
                      isActive ? "bg-emerald-50 text-emerald-700" : ""
                    }`
                  }
                >
                  <Icon size={20} />
                  <span>{label}</span>
                </NavLink>
              ))}

              <Link
                to="/wishlist"
                onClick={closeMenu}
                tabIndex={menuOpen ? 0 : -1}
                className={mobileLink}
              >
                <span className="relative">
                  <Heart size={20} />
                  {wishlistCount > 0 && (
                    <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] text-white">
                      {wishlistCount > 99 ? "99+" : wishlistCount}
                    </span>
                  )}
                </span>

                <span>My Wishlist</span>
              </Link>
            </nav>
          </div>

          {/* Drawer Footer */}
          <div className="sticky bottom-0 border-t border-emerald-100 bg-white p-5">
            <Link
              to="/cart"
              onClick={closeMenu}
              tabIndex={menuOpen ? 0 : -1}
              className="flex items-center justify-between rounded-xl bg-emerald-600 px-5 py-4 font-semibold text-white shadow-sm transition hover:bg-emerald-700"
            >
              <span className="flex items-center gap-3">
                <ShoppingBag size={20} />
                My Shopping Cart
              </span>

              <span className="rounded-full bg-white/20 px-2.5 py-1 text-xs">
                {cartCount}
              </span>
            </Link>

            <p className="mt-4 text-center text-xs text-stone-400">
              Freshness delivered with love.
            </p>
          </div>
        </aside>
      </div>
    </>
  );
};

export default Navbar;
