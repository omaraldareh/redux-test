"use client";

import { useProducts } from "@/context/Product";
import Link from "next/link"; 
import Image from "next/image";

const Page = () => {
  const { products } = useProducts();
  
  if (!products || products.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl animate-pulse text-gray-500">Loading products...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <h1 className="text-3xl font-bold text-center mb-10 text-gray-800">
        Our Beauty Collection
      </h1>

      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((item) => (
          <Link href={`/Products/${item.id}`} key={item.id}>
            <div className="group bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer">
              
              <div className="relative h-48 w-full bg-gray-100 overflow-hidden">
                <Image
                  src={item.thumbnail}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  className="object-contain p-4 group-hover:scale-110 transition-transform duration-500"
                />

                {item.discountPercentage > 0 && (
                  <span className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
                    -{item.discountPercentage}%
                  </span>
                )}
              </div>

              <div className="p-4">
                <p className="text-xs text-gray-400 uppercase tracking-widest mb-1">{item.brand}</p>
                <h2 className="text-lg font-semibold text-gray-800 truncate mb-1">
                  {item.title}
                </h2>
                
                <div className="flex justify-between items-center mt-3">
                  <div className="flex flex-col">
                    <span className="text-xl font-bold text-indigo-600">${item.price}</span>
                    <span className="text-xs text-green-600 font-medium">{item.availabilityStatus}</span>
                  </div>
                  
                  <div className="flex items-center bg-yellow-100 px-2 py-1 rounded">
                    <span className="text-yellow-600 text-xs font-bold">★ {item.rating}</span>
                  </div>
                </div>
              </div>

            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Page;