"use client";

import React from 'react'
import { useSelector, useDispatch } from 'react-redux';
import { increment, decrement, reset } from '@/redux/counterSlice';

const page = () => {
    const count = useSelector((state) => state.counter.value);
    const dispatch = useDispatch();
  return (
    <div className="p-10 flex flex-col items-center gap-5 border rounded-2xl shadow-lg bg-white">
      <h2 className="text-2xl font-bold">Counter: {count}</h2>
      
      <div className="flex gap-4">
        <button 
          onClick={() => dispatch(decrement())}
          className="px-6 py-2 bg-red-500 text-white rounded-lg font-bold hover:bg-red-600 transition"
        >
          - 1
        </button>

        <button 
          onClick={() => dispatch(reset())}
          className="px-6 py-2 bg-gray-200 text-black rounded-lg font-bold hover:bg-gray-300 transition"
        >
          Reset
        </button>

        <button 
          onClick={() => dispatch(increment())}
          className="px-6 py-2 bg-black text-white rounded-lg font-bold hover:bg-green-600 transition"
        >
          + 1
        </button>
      </div>
    </div>
  )
}

export default page
