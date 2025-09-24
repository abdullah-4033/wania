'use client';
import React from 'react';

const HomePage = () => {
  return (
    <main className="min-h-screen bg-white text-gray-900 px-6 py-12">
      {/* Hero Section */}
      <section className="max-w-5xl mx-auto text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-rose-700 mb-4">
          Welcome to FabricFusion 👗
        </h1>
        <p className="text-lg md:text-xl mb-6">
          Elevate your wardrobe with style, comfort, and confidence.
        </p>
        <p className="text-base md:text-lg text-gray-700">
          FabricFusion is a modern clothing brand offering premium casual and formal wear for men and women. From elegant fabrics to trendy cuts — we blend tradition with modern fashion to help you express your true style.
        </p>
      </section>

      {/* Featured Collections */}
      <section className="mt-16 max-w-6xl mx-auto">
        <h2 className="text-3xl font-semibold text-center text-rose-600 mb-8">
          Featured Collections
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-gray-100 rounded-xl p-6 shadow hover:shadow-lg transition duration-300">
            <h3 className="text-xl font-bold mb-2">Men's Formal Wear</h3>
            <p className="text-gray-700 text-sm">
              Classy and comfortable suits, shirts, and pants for all formal occasions.
            </p>
          </div>

          <div className="bg-gray-100 rounded-xl p-6 shadow hover:shadow-lg transition duration-300">
            <h3 className="text-xl font-bold mb-2">Women's Eastern Wear</h3>
            <p className="text-gray-700 text-sm">
              Stylish kurtis, embroidered suits, and casual dresses for every mood.
            </p>
          </div>

          <div className="bg-gray-100 rounded-xl p-6 shadow hover:shadow-lg transition duration-300">
            <h3 className="text-xl font-bold mb-2">Unisex Street Style</h3>
            <p className="text-gray-700 text-sm">
              Hoodies, joggers, and oversized tees designed for everyday comfort.
            </p>
          </div>
        </div>
      </section>

      {/* About the Brand */}
      <section className="mt-20 max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-semibold mb-4 text-rose-700">
          About FabricFusion
        </h2>
        <p className="text-gray-700 text-base md:text-lg">
          Established in 2021, FabricFusion is a Pakistani fashion brand that believes in empowering individuals through design and self-expression. We focus on quality stitching, premium fabrics, and timeless styles that resonate with both tradition and modernity. Our mission is to make fashion affordable, accessible, and inspiring.
        </p>
      </section>
    </main>
  );
};

export default HomePage;