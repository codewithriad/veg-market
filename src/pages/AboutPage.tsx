import { Leaf, Heart, ShieldCheck, Truck, Users, Sprout } from "lucide-react";

const features = [
  {
    icon: Leaf,
    title: "Fresh & Organic",
    description:
      "We bring fresh and carefully selected vegetables and groceries to your home.",
  },
  {
    icon: ShieldCheck,
    title: "Quality Guaranteed",
    description:
      "Quality and freshness are our priorities. Every product is selected with care.",
  },
  {
    icon: Truck,
    title: "Fast Delivery",
    description:
      "Get your daily essentials delivered conveniently to your doorstep.",
  },
  {
    icon: Heart,
    title: "Customer First",
    description:
      "Your satisfaction matters to us. We work hard to provide a better shopping experience.",
  },
];

export default function AboutPage() {
  return (
    <main className="bg-white text-gray-800">
      {/* Hero */}
      <section className="bg-green-50 py-20 px-4">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-green-700 font-semibold uppercase tracking-wider text-sm">
              About Veg Market
            </span>

            <h1 className="text-4xl md:text-5xl font-bold mt-4 leading-tight">
              Freshness You Can Trust,
              <span className="text-green-600"> Quality You Deserve.</span>
            </h1>

            <p className="text-gray-600 mt-6 leading-8">
              Welcome to Veg Market! We make grocery shopping simple,
              convenient, and reliable. Our goal is to bring fresh vegetables,
              fruits, and everyday essentials closer to your home.
            </p>

            <a
              href="/products"
              className="inline-block mt-8 bg-green-600 hover:bg-green-700 text-white px-7 py-3 rounded-lg font-semibold transition"
            >
              Explore Products
            </a>
          </div>

          <div>
            <img
              src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=1000"
              alt="Fresh vegetables at Veg Market"
              className="w-full h-80 md:h-[420px] object-cover rounded-2xl shadow-lg"
            />
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <img
            src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1000"
            alt="Agricultural green farm"
            className="w-full h-80 object-cover rounded-2xl"
          />

          <div>
            <div className="flex items-center gap-2 text-green-600 font-semibold">
              <Sprout size={22} />
              <span>Our Story</span>
            </div>

            <h2 className="text-3xl font-bold mt-4">
              Making Fresh Grocery Shopping Easier
            </h2>

            <p className="text-gray-600 leading-8 mt-5">
              Veg Market was created with a simple vision: making everyday
              grocery shopping easier and more accessible. We believe everyone
              deserves access to quality products without the hassle of
              traditional shopping.
            </p>

            <p className="text-gray-600 leading-8 mt-4">
              From fresh vegetables to daily essentials, we aim to provide a
              convenient shopping experience that puts customers first.
            </p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-gray-50 py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-green-600 font-semibold">WHY CHOOSE US</p>
            <h2 className="text-3xl font-bold mt-3">
              What Makes Veg Market Special?
            </h2>
            <p className="text-gray-500 mt-4">
              We focus on quality, convenience, and customer satisfaction.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="bg-white p-7 rounded-2xl border border-gray-100 hover:shadow-lg transition"
                >
                  <div className="w-14 h-14 bg-green-100 text-green-600 rounded-xl flex items-center justify-center">
                    <Icon size={28} />
                  </div>

                  <h3 className="font-bold text-xl mt-5">{feature.title}</h3>

                  <p className="text-gray-500 mt-3 leading-7">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="max-w-5xl mx-auto px-4 py-20 text-center">
        <div className="flex justify-center text-green-600">
          <Users size={42} />
        </div>

        <h2 className="text-3xl font-bold mt-5">Our Mission</h2>

        <p className="text-gray-600 text-lg leading-8 mt-5">
          Our mission is to make fresh groceries accessible, simplify everyday
          shopping, and build a trusted connection between quality products and
          happy customers.
        </p>
      </section>
    </main>
  );
}
