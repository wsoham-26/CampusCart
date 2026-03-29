import React from 'react';
import { User, Star, Package, ShoppingCart, ShieldCheck, Mail, LogOut } from 'lucide-react';

const Profile = () => {
    const user = {
        name: 'Soham Wagh',
        email: 'soham.w@college.edu',
        trustScore: 92,
        joinedDate: 'Jan 2025',
        listings: [
            { id: 1, title: 'Calculus 8th Ed', price: 45, status: 'Active' },
            { id: 2, title: 'Logitech Mouse', price: 15, status: 'Sold' }
        ],
        transactions: [
            { id: 101, title: 'Mini Fridge', price: 80, date: 'Mar 15, 2025' }
        ]
    };

    return (
        <div className="animate-fade-in py-12 max-w-5xl mx-auto space-y-12">
            {/* Header Section */}
            <header className="glass-panel p-8 flex flex-col md:flex-row items-center gap-8 justify-between">
                <div className="flex items-center gap-6">
                    <div className="w-24 h-24 bg-brand-100 rounded-full flex items-center justify-center text-brand-600 text-4xl font-bold border-4 border-white shadow-lg shrink-0">
                        {user.name[0]}
                    </div>
                    <div>
                        <h1 className="text-3xl font-extrabold text-slate-900">{user.name}</h1>
                        <div className="flex items-center text-slate-500 font-medium text-sm mt-1 gap-4">
                            <span className="flex items-center gap-1"><Mail className="w-4 h-4" /> {user.email}</span>
                            <span className="flex items-center gap-1"><ShieldCheck className="w-4 h-4 text-brand-600" /> Verified Student</span>
                        </div>
                    </div>
                </div>
                <div className="flex flex-col items-center p-4 bg-brand-50 rounded-2xl border border-brand-100 shadow-sm shrink-0">
                    <p className="text-xs font-bold text-brand-600 uppercase tracking-widest mb-1 text-center">Trust Score</p>
                    <div className="flex items-center gap-2 text-3xl font-extrabold text-brand-900">
                        <Star className="w-8 h-8 fill-brand-500 text-brand-500" />
                        {user.trustScore}/100
                    </div>
                </div>
            </header>

            <div className="grid md:grid-cols-2 gap-12">
                {/* My Listings */}
                <section className="space-y-6">
                    <div className="flex items-center gap-3">
                        <Package className="w-6 h-6 text-brand-600" />
                        <h2 className="text-2xl font-bold text-slate-900">My Listings</h2>
                    </div>
                    <div className="space-y-4">
                        {user.listings.map(item => (
                            <div key={item.id} className="glass-panel p-4 flex justify-between items-center hover:bg-white transition-colors">
                                <div>
                                    <p className="font-bold text-slate-900">{item.title}</p>
                                    <p className="text-sm text-slate-500">${item.price}</p>
                                </div>
                                <span className={`text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider ${
                                    item.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-500'
                                }`}>
                                    {item.status}
                                </span>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Purchase History */}
                <section className="space-y-6">
                    <div className="flex items-center gap-3">
                        <ShoppingCart className="w-6 h-6 text-brand-600" />
                        <h2 className="text-2xl font-bold text-slate-900">Purchases</h2>
                    </div>
                    <div className="space-y-4">
                        {user.transactions.map(item => (
                            <div key={item.id} className="glass-panel p-4 border-l-4 border-l-brand-600">
                                <div className="flex justify-between items-center">
                                    <p className="font-bold text-slate-900">{item.title}</p>
                                    <span className="font-bold text-brand-600">${item.price}</span>
                                </div>
                                <p className="text-xs text-slate-500 mt-1 uppercase font-semibold">Ordered on {item.date}</p>
                            </div>
                        ))}
                    </div>
                </section>
            </div>

            <button className="flex items-center gap-2 text-slate-400 hover:text-red-500 transition-colors font-bold text-sm mx-auto group">
                <LogOut className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                Sign Out
            </button>
        </div>
    );
};

export default Profile;
