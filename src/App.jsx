import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { useFetchProducts } from "./Components/useFetchProducts";
import Spinner from "./Components/Spinner";

 function Fetch() {
  const {
    data: products,
    loading,
    error,
  } = useFetchProducts("https://dummyjson.com/products");

  if (loading) return <Spinner />;

  if (error) {
    return (
      <p className="text-red-600 text-center mt-10 font-medium">
        Error: {error}
      </p>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className=" flex flex-col items-center text-3xl font-bold mb-6 text-red-950">PRODUCTS</h1>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 ">
        {products.map((product) => (
          <div
            key={product.id}
            className="border rounded-xl shadow hover:shadow-lg "
          >
            <img
              src={product.thumbnail}
    
              className="h-48 w-full object-cover"
            />

            <div className="p-4">
              <h2 className="text-lg font-semibold mb-1">
                {product.title}
              </h2>

              <p className="text-red-950 font-bold">
                ${product.price}
              </p>
             <button className="bg-red-950 text-amber-50 border rounded px-4 py-2">
  ADD
</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function App() {
  return <Fetch />;
}

export default App;