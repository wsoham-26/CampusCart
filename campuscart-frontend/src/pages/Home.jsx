import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, ShieldCheck, MessageCircle } from 'lucide-react';

const Home = () => {
  return (
    <div className="animate-fade-in flex flex-col items-center">
      {/* Hero Section */}
      <section className="text-center py-20 w-full">
        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 mb-6 drop-shadow-sm">
          Your Campus <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-500 to-brand-600">Marketplace</span>
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-xl text-slate-500 mb-10">
          Buy and sell items securely with fellow students. Verified college emails only, ensuring a trusted environment for everyone.
        </p>
        <div className="flex justify-center gap-4">
          <Link to="/products" className="btn-primary px-8 py-3 text-lg">Browse Items</Link>
          <Link to="/login" className="bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 font-semibold py-3 px-8 rounded-lg shadow-sm transition-all duration-300">Start Selling</Link>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 w-full animate-slide-up" style={{ animationDelay: '0.2s' }}>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="glass-panel p-8 text-center hover:shadow-2xl transition-shadow">
            <ShieldCheck className="w-12 h-12 text-brand-500 mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-2">Verified Students</h3>
            <p className="text-slate-600">Exclusive to campus students via .edu email verification. No outsiders, complete trust.</p>
          </div>
          <div className="glass-panel p-8 text-center hover:shadow-2xl transition-shadow">
            <ShoppingBag className="w-12 h-12 text-brand-500 mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-2">Easy Listing</h3>
            <p className="text-slate-600">Post textbooks, electronics, or dorm essentials in seconds with an intuitive UI.</p>
          </div>
          <div className="glass-panel p-8 text-center hover:shadow-2xl transition-shadow">
            <MessageCircle className="w-12 h-12 text-brand-500 mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-2">Real-time Chat</h3>
            <p className="text-slate-600">Negotiate and set meeting spots safely using our integrated real-time WebSocket chat.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
