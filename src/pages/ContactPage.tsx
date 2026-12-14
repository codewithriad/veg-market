import { useState, type FormEvent } from "react";
import { MapPin, Mail, Phone, Clock, Send, MessageCircle } from "lucide-react";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Frontend demo: connect your backend API here.
    setStatus(
      "Your form is ready! Please connect the backend API to send messages.",
    );
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: "Our Location",
      value: "Bangladesh",
    },
    {
      icon: Mail,
      title: "Email Address",
      value: "Contact us by email",
    },
    {
      icon: Phone,
      title: "Phone Number",
      value: "Contact our support team",
    },
    {
      icon: Clock,
      title: "Working Hours",
      value: "Saturday - Thursday",
    },
  ];

  return (
    <main className="bg-white">
      {/* Hero */}
      <section className="bg-green-50 py-16 px-4 text-center">
        <div className="max-w-3xl mx-auto">
          <div className="flex justify-center text-green-600">
            <MessageCircle size={42} />
          </div>

          <h1 className="text-4xl md:text-5xl font-bold mt-5">
            Get In Touch With Us
          </h1>

          <p className="text-gray-600 mt-5 leading-7">
            Have a question, suggestion, or need assistance? We would love to
            hear from you. Send us a message and let us know how we can help.
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-3 gap-10">
          {/* Contact Information */}
          <div className="lg:col-span-1">
            <h2 className="text-2xl font-bold">Contact Information</h2>

            <p className="text-gray-500 mt-3 leading-7">
              Reach out to us through our contact channels. We are happy to
              assist you.
            </p>

            <div className="space-y-6 mt-9">
              {contactInfo.map((item) => {
                const Icon = item.icon;

                return (
                  <div key={item.title} className="flex items-start gap-4">
                    <div className="w-12 h-12 shrink-0 rounded-xl bg-green-100 text-green-600 flex items-center justify-center">
                      <Icon size={23} />
                    </div>

                    <div>
                      <h3 className="font-semibold">{item.title}</h3>
                      <p className="text-gray-500 mt-1">{item.value}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white border border-gray-200 shadow-sm rounded-2xl p-6 md:p-9">
              <h2 className="text-2xl font-bold">Send Us a Message</h2>

              <p className="text-gray-500 mt-2 mb-7">
                Fill out the form below and we will be glad to help.
              </p>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      minLength={2}
                      placeholder="Enter your name"
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="example@email.com"
                      value={form.email}
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                      }
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="What is your message about?"
                    value={form.subject}
                    onChange={(e) =>
                      setForm({ ...form, subject: e.target.value })
                    }
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Your Message
                  </label>
                  <textarea
                    required
                    minLength={10}
                    rows={6}
                    placeholder="Write your message here..."
                    value={form.message}
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-green-500 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-7 py-3 rounded-lg font-semibold transition"
                >
                  Send Message
                  <Send size={18} />
                </button>

                {status && (
                  <p
                    role="status"
                    className="text-sm text-amber-700 bg-amber-50 p-3 rounded-lg"
                  >
                    {status}
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-gray-50 py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-10">
            Frequently Asked Questions
          </h2>

          <div className="space-y-4">
            {[
              {
                q: "How can I place an order?",
                a: "Visit our Products page, select your favorite items, and proceed to checkout.",
              },
              {
                q: "Do you offer home delivery?",
                a: "Our platform is designed to make grocery delivery convenient. Delivery availability depends on your service area.",
              },
              {
                q: "How can I contact customer support?",
                a: "Use the contact form on this page to send your questions or feedback.",
              },
            ].map((faq) => (
              <div
                key={faq.q}
                className="bg-white rounded-xl p-6 border border-gray-100"
              >
                <h3 className="font-bold text-lg">{faq.q}</h3>
                <p className="text-gray-500 mt-2 leading-7">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
