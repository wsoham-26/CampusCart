import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { PlusCircle, ShoppingBag, MessageSquare, User as UserIcon, Shield } from 'lucide-react';

import Home from './pages/Home';
import Products from './pages/Products';
import Login from './pages/Login';
import AddProduct from './pages/AddProduct';
import ProductDetail from './pages/ProductDetail';
import Chat from './pages/Chat';
import Profile from './pages/Profile';
import AdminDashboard from './pages/AdminDashboard';

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-slate-50/50">
        <nav className="glass-panel sticky top-0 z-50 rounded-none border-x-0 border-t-0 bg-white/70">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-20 items-center">
              <div className="flex items-center gap-8">
                <Link to="/" className="text-2xl font-black tracking-tight text-brand-600 hover:scale-105 transition-transform">
                  CAMPUS<span className="text-slate-900">CART</span>
                </Link>
                <div className="hidden md:flex items-center gap-1">
                  <Link to="/products" className="flex items-center gap-2 text-slate-600 hover:text-brand-600 px-4 py-2 rounded-xl font-bold transition-all hover:bg-brand-50">
                    <ShoppingBag className="w-4 h-4" />
                    Browse
                  </Link>
                  <Link to="/add-product" className="flex items-center gap-2 text-slate-600 hover:text-brand-600 px-4 py-2 rounded-xl font-bold transition-all hover:bg-brand-50">
                    <PlusCircle className="w-4 h-4" />
                    Sell
                  </Link>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Link to="/chat" className="p-3 text-slate-400 hover:text-brand-600 hover:bg-brand-50 rounded-xl transition-all relative group">
                  <MessageSquare className="w-6 h-6" />
                  <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-brand-500 border-2 border-white rounded-full"></span>
                </Link>
                <Link to="/profile" className="p-3 text-slate-400 hover:text-brand-600 hover:bg-brand-50 rounded-xl transition-all group">
                   <UserIcon className="w-6 h-6" />
                </Link>
                <Link to="/admin" className="p-3 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all" title="Admin">
                   <Shield className="w-6 h-6" />
                </Link>
                <div className="h-8 w-px bg-slate-200 mx-2"></div>
                <Link to="/login" className="btn-primary shadow-brand-500/20 px-6">Login</Link>
              </div>
            </div>
          </div>
        </nav>

        <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-6">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/add-product" element={<AddProduct />} />
            <Route path="/chat" element={<Chat />} />
            <Route path="/chat/:productId" element={<Chat />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/login" element={<Login />} />
          </Routes>
        </main>
        
        <footer className="bg-slate-900 text-slate-400 py-12 mt-12 border-t border-slate-800">
           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                 <div className="text-center md:text-left">
                    <h2 className="text-white font-bold text-xl mb-2">CampusCart</h2>
                    <p className="max-w-xs text-sm">The most secure marketplace for students, by students.</p>
                 </div>
                 <div className="flex gap-8 text-sm font-semibold">
                    <a href="#" className="hover:text-white transition-colors">Privacy</a>
                    <a href="#" className="hover:text-white transition-colors">Terms</a>
                    <a href="#" className="hover:text-white transition-colors">Safety Guide</a>
                 </div>
                 <p className="text-xs">&copy; 2026 CampusCart. All rights reserved.</p>
              </div>
           </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
