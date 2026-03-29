import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Search } from 'lucide-react';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // In a real app we fetch from http://localhost:8080/api/products
    // Dummy Data for demonstration without a running backend
    setTimeout(() => {
      setProducts([
        { id: 1, title: 'Calculus Textbook 8th Ed', price: 45, condition: 'USED', imageUrl: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=400&auto=format&fit=crop' },
        { id: 2, title: 'Mini Fridge', price: 80, condition: 'LIKE_NEW', imageUrl: 'https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?q=80&w=400&auto=format&fit=crop' },
        { id: 3, title: 'Logitech Wireless Mouse', price: 15, condition: 'NEW', imageUrl: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?q=80&w=400&auto=format&fit=crop' },
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  return (
    <div className="animate-fade-in py-8">
      <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
        <h1 className="text-3xl font-bold text-slate-800">Browse Items</h1>
        <div className="relative w-full md:w-96">
          <input 
            type="text" 
            placeholder="Search textbooks, electronics..." 
            className="input-field pl-10"
          />
          <Search className="w-5 h-5 text-slate-400 absolute left-3 top-2.5" />
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-600"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map(product => (
            <div key={product.id} className="glass-panel overflow-hidden group cursor-pointer animate-slide-up">
              <div className="h-48 overflow-hidden bg-slate-200">
                <img 
                  src={product.imageUrl} 
                  alt={product.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-brand-600 transition-colors line-clamp-1">{product.title}</h3>
                  <span className="bg-brand-100 text-brand-800 text-xs font-semibold px-2.5 py-0.5 rounded-full ml-2 shrink-0 border border-brand-200">
                    ${product.price}
                  </span>
                </div>
                <p className="text-sm text-slate-500 mb-4">{product.condition}</p>
                <button className="w-full btn-primary text-sm py-2">View Details</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Products;
