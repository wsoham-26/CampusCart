import React, { useState } from 'react';
import { Camera, Tag, DollarSign, Info } from 'lucide-react';

const AddProduct = () => {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        price: '',
        category: 'Electronics',
        condition: 'Used',
    });

    const categories = ['Electronics', 'Textbooks', 'Dorm Essentials', 'Furniture', 'Clothing', 'Other'];
    const conditions = ['New', 'Like New', 'Used', 'Fair'];

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <div className="animate-fade-in py-8 max-w-2xl mx-auto">
            <h1 className="text-3xl font-bold text-slate-900 mb-8">List an Item</h1>
            
            <form className="glass-panel p-8 space-y-6">
                {/* Image Placeholder */}
                <div className="border-2 border-dashed border-slate-300 rounded-xl p-12 text-center hover:border-brand-500 transition-colors cursor-pointer group">
                    <Camera className="w-12 h-12 text-slate-400 mx-auto mb-4 group-hover:text-brand-500" />
                    <p className="text-slate-500 group-hover:text-brand-600">Click to upload product images</p>
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Product Title</label>
                    <input 
                        name="title" 
                        value={formData.title} 
                        onChange={handleChange} 
                        type="text" 
                        className="input-field" 
                        placeholder="e.g. Sony WH-1000XM4 Headphones" 
                    />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Category</label>
                        <select 
                            name="category" 
                            value={formData.category} 
                            onChange={handleChange} 
                            className="input-field"
                        >
                            {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Condition</label>
                        <select 
                            name="condition" 
                            value={formData.condition} 
                            onChange={handleChange} 
                            className="input-field"
                        >
                            {conditions.map(cond => <option key={cond} value={cond}>{cond}</option>)}
                        </select>
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Price ($)</label>
                    <div className="relative">
                        <DollarSign className="absolute left-3 top-2.5 w-5 h-5 text-slate-400" />
                        <input 
                            name="price" 
                            value={formData.price} 
                            onChange={handleChange} 
                            type="number" 
                            className="input-field pl-10" 
                            placeholder="0.00" 
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Description</label>
                    <textarea 
                        name="description" 
                        value={formData.description} 
                        onChange={handleChange} 
                        rows="4" 
                        className="input-field" 
                        placeholder="Provide details about the item's state, history, and usage..."
                    ></textarea>
                </div>

                <div className="bg-brand-50 p-4 rounded-lg flex items-start gap-3">
                    <Info className="w-5 h-5 text-brand-600 shrink-0 mt-0.5" />
                    <p className="text-sm text-brand-900">
                        CampusCart uses a trust-based system. Misrepresenting your item's condition can lead to a lower trust score and moderation action.
                    </p>
                </div>

                <button type="submit" className="w-full btn-primary py-4 text-lg">
                    Post Listing
                </button>
            </form>
        </div>
    );
};

export default AddProduct;
