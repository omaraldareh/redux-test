"use client";

import { useProducts } from "@/context/Product";
import { useParams } from "next/navigation";

const Page = () => {
  const { products } = useProducts();
  const { id } = useParams();

  const product = products?.find((item) => item.id.toString() === id);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white pt-32 pb-14 px-4 flex justify-center">
      
      {/* CARD */}
      <div className="max-w-5xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 bg-white rounded-3xl shadow-2xl p-10">

        {/* IMAGE */}
        <div className="w-full flex items-center justify-center bg-gray-50 rounded-3xl p-5 min-h-[380px] md:h-[520px] group overflow-hidden">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="max-w-[85%] max-h-[420px] object-contain drop-shadow-2xl transition-transform duration-500 group-hover:scale-110"
          />
        </div>

        {/* INFO */}
        <div className="flex flex-col justify-center gap-7">
          
          <div>
            <p className="text-indigo-600 text-xs font-bold tracking-[0.3em] uppercase mb-3">
              {product.brand}
            </p>
            <h1 className="text-3xl md:text-5xl font-black text-gray-900 leading-tight">
              {product.title}
            </h1>
          </div>

          <p className="text-gray-600 leading-relaxed text-base">
            {product.description}
          </p>

          {/* PRICE */}
          <div className="flex items-center gap-5">
            <span className="text-5xl font-black text-black">
              ${product.price}
            </span>
            <span className="text-sm font-bold text-green-600 bg-green-100 px-4 py-1 rounded-full">
              In Stock
            </span>
          </div>

          {/* MINI INFO */}
          <div className="grid grid-cols-2 gap-5 text-sm">
            <div className="bg-gray-50 p-4 rounded-2xl">
              <p className="text-gray-400">Rating</p>
              <p className="font-semibold">⭐ {product.rating}</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-2xl">
              <p className="text-gray-400">Stock</p>
              <p className="font-semibold">{product.stock}</p>
            </div>
          </div>

          {/* BUTTONS */}
          <div className="flex flex-col gap-4 pt-2">
            <button className="w-1/4 mx-auto bg-black text-white py-4 rounded-2xl font-bold hover:bg-gray-800 transition active:scale-95 shadow-xl">
              Add to Cart
            </button>

            <button className="w-1/4 mx-auto bg-white text-black py-4 rounded-2xl font-bold hover:bg-gray-100 transition active:scale-95 shadow-md p-5">
              Add to Wishlist
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Page;