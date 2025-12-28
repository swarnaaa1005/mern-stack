import React from "react";
import {
  TruckIcon,
  CurrencyRupeeIcon,
  ShieldCheckIcon,
} from "@heroicons/react/24/solid";

const Home = () => {
  return (
    <div className="font-sans text-gray-900">

      {/* ------------------ HERO SECTION ------------------ */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-black"></div>

        {/* Glow Circle */}
        <div className="absolute w-96 h-96 bg-yellow-500/20 rounded-full blur-3xl top-20 left-20"></div>

        <div className="relative max-w-6xl mx-auto px-6 py-24 text-center text-white">
          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight drop-shadow-xl">
            Shop Smart. Shop Fast.
            <span className="block text-yellow-400 mt-2">
              Shop Everything.
            </span>
          </h1>

          <p className="mt-6 text-gray-300 text-lg md:w-2/3 mx-auto leading-relaxed">
            India’s most trusted marketplace for fashion, electronics, home essentials & more.
            Premium quality delivered to your doorstep—fast & secure.
          </p>

          <button className="mt-10 px-10 py-4 bg-yellow-400 text-black font-semibold text-lg rounded-xl shadow-lg hover:bg-yellow-300 hover:scale-105 transition-all duration-300">
            Start Shopping
          </button>
        </div>
      </section>

      {/* ------------------ FEATURES SECTION ------------------ */}
      <section className="px-6 py-20 md:px-20 bg-gradient-to-br from-white to-gray-100">
        <h2 className="text-4xl font-bold text-center mb-14">
          Why Choose Us?
        </h2>

        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">

          {/* Feature Card */}
          <div className="p-10 rounded-2xl bg-white/70 backdrop-blur-xl shadow-xl hover:shadow-2xl transition border border-white/40 text-center">
            <TruckIcon className="w-14 h-14 mx-auto text-yellow-500 mb-4" />
            <h3 className="text-2xl font-semibold mb-2">Fast Delivery</h3>
            <p className="text-gray-600 leading-relaxed">
              Super-fast and reliable delivery across India with live tracking.
            </p>
          </div>

          <div className="p-10 rounded-2xl bg-white/70 backdrop-blur-xl shadow-xl hover:shadow-2xl transition border border-white/40 text-center">
            <CurrencyRupeeIcon className="w-14 h-14 mx-auto text-yellow-500 mb-4" />
            <h3 className="text-2xl font-semibold mb-2">Best Prices</h3>
            <p className="text-gray-600 leading-relaxed">
              Exclusive deals and the lowest prices on premium products.
            </p>
          </div>

          <div className="p-10 rounded-2xl bg-white/70 backdrop-blur-xl shadow-xl hover:shadow-2xl transition border border-white/40 text-center">
            <ShieldCheckIcon className="w-14 h-14 mx-auto text-yellow-500 mb-4" />
            <h3 className="text-2xl font-semibold mb-2">Secure Payments</h3>
            <p className="text-gray-600 leading-relaxed">
              100% secure and encrypted payment options with buyer protection.
            </p>
          </div>

        </div>
      </section>

      {/* ------------------ CTA BANNER ------------------ */}
      <section className="px-6 py-20 md:px-20">
        <div className="relative bg-gradient-to-r from-yellow-400 to-yellow-300 p-14 rounded-3xl shadow-2xl text-center overflow-hidden">

          {/* spotlight glow */}
          <div className="absolute inset-0 bg-white/20 blur-3xl"></div>

          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-bold text-black drop-shadow">
              🎉 Mega Festive Sale is LIVE!
            </h2>
            <p className="mt-3 text-lg text-black/90">
              Get up to <span className="font-semibold">60% OFF</span> across all categories.
            </p>
            <button className="mt-8 px-10 py-4 text-white bg-black rounded-xl text-lg font-semibold shadow-xl hover:bg-gray-900 hover:scale-105 transition-all duration-300">
              Shop Deals
            </button>
          </div>
        </div>
      </section>

      {/* ------------------ FOOTER ------------------ */}
      <footer className="bg-gray-900 text-gray-400 py-6 text-center border-t border-gray-700">
        <p className="text-sm">
          © {new Date().getFullYear()} <span className="text-yellow-400 font-semibold">ShopMaster</span> —
          Premium Shopping Experience.
        </p>
      </footer>
    </div>
  );
};

export default Home;
