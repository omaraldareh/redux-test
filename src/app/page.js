'use client';
import React from 'react';
import { useRouter } from 'next/navigation';

export default function Page() {
  const router = useRouter();

  return (
    <div
      className="h-screen bg-cover bg-center flex items-center justify-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1607083206968-13611e3d76db')",
      }}
    >
      <div className="bg-black/60 w-full h-full flex items-center justify-center">
        <div className="text-center text-white px-4">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Welcome to Our Store
          </h1>

          <p className="text-lg md:text-xl mb-6">
            Discover the best products at amazing prices
          </p>

          <button
            onClick={() => router.push('/Products')}
            className="bg-white text-black px-6 py-3 rounded-lg font-semibold"
          >
            Shop Now
          </button>
          <button onClick={() => router.push('/counter')} className="bg-bluxe-500 text-white px-6 py-3 rounded-lg font-semibold">
            Go to Counter
          </button>
        </div>
      </div>
    </div>
  );
}