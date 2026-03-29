import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShoppingBag, MessageSquare, ShieldCheck, ArrowLeft, Star } from 'lucide-react';

const ProductDetail = () => {
    const { id } = useParams();

    // Mock Product Data
    const product = {
        id: id,
        title: 'Calculus Textbook 8th Ed',
        price: 45,
        condition: 'Used',
        category: 'Textbooks',
        description: 'Hardcover edition with minor highlighting on Chapters 2 and 4. Otherwise in excellent condition. Perfect for MATH 101/102. Can meet at the Student Center any weekday between 10am and 2pm.',
        imageUrl: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=600&auto=format&fit=crop',
        seller: {
            name: 'Alex Johnson',
            trustScore: 98,
            joinedDate: 'Sept 2024',
            verified: true
        }
    };

    return (
        <div className="animate-fade-in py-12">
            <Link to="/products" className="flex items-center text-slate-500 hover:text-brand-600 mb-8 font-medium transition-colors">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to results
            </Link>

            <div className="grid md:grid-cols-2 gap-12">
                {/* Image Section */}
                <div className="glass-panel overflow-hidden">
                    <img 
                        src={product.imageUrl} 
                        alt={product.title} 
                        className="w-full h-full object-cover"
                    />
                </div>

                {/* Details Section */}
                <div className="space-y-8">
                    <div>
                        <div className="flex justify-between items-start mb-2">
                             <h1 className="text-4xl font-extrabold text-slate-900">{product.title}</h1>
                             <span className="text-3xl font-bold text-brand-600">${product.price}</span>
                        </div>
                        <div className="flex gap-3 text-sm font-semibold uppercase tracking-wider text-slate-500">
                             <span className="border border-slate-300 rounded px-2">{product.category}</span>
                             <span className="border border-slate-300 rounded px-2">{product.condition}</span>
                        </div>
                    </div>

                    <p className="text-lg text-slate-600 leading-relaxed">
                        {product.description}
                    </p>

                    {/* Seller Card */}
                    <div className="glass-panel p-6 border-l-4 border-l-brand-600">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-xl font-bold text-slate-900">Seller Info</h3>
                            {product.seller.verified && (
                                <div className="flex items-center text-brand-600 bg-brand-50 px-2 py-1 rounded text-xs font-bold uppercase tracking-wider">
                                    <ShieldCheck className="w-4 h-4 mr-1" />
                                    Campus Verified
                                </div>
                            )}
                        </div>
                        <div className="flex items-center gap-4 mb-4">
                             <div className="w-12 h-12 bg-slate-200 rounded-full overflow-hidden flex items-center justify-center text-xl font-bold text-slate-400">
                                 {product.seller.name[0]}
                             </div>
                             <div>
                                 <p className="font-bold text-slate-900">{product.seller.name}</p>
                                 <p className="text-sm text-slate-500">Member since {product.seller.joinedDate}</p>
                             </div>
                        </div>
                        <div className="flex items-center text-sm font-semibold text-brand-600 bg-brand-50 p-3 rounded-lg">
                            <Star className="w-4 h-4 mr-2 fill-brand-600" />
                            Community Trust Score: {product.seller.trustScore}/100
                        </div>
                    </div>

                    <div className="flex gap-4">
                        <Link to={`/chat/${product.id}`} className="flex-1 btn-primary py-4 flex items-center justify-center gap-2">
                            <MessageSquare className="w-5 h-5" />
                            Message Seller
                        </Link>
                        <button className="bg-slate-900 hover:bg-black text-white px-8 rounded-lg font-bold shadow-lg transition-all active:scale-95">
                            Buy Now
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;
