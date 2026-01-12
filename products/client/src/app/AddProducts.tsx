import React, { useState } from 'react';
import axios from 'axios';

interface Product {
    title: string;
    description: string;
    price: number;
    image: string[];
    category: string;
}

export default function AddProducts() {
    const [formData, setFormData] = useState<Product>({
        title: '',
        description: '',
        price: 0,
        image: [],
        category: '',
    });

    const [errors, setErrors] = useState<Partial<Product>>({});
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            setLoading(true);
            await axios.post('http://localhost:5000/', {
                query: `
                    mutation {
                        createProduct(
                            title: "${formData.title}"
                            description: "${formData.description}"
                            price: ${formData.price}
                            image: ${JSON.stringify(formData.image.filter(url => url.trim() !== ''))}
                            category: "${formData.category}"
                        ) {
                            success
                        }
                    }
                `,
            }, {
                headers: { 'Content-Type': 'application/json' },
            });

            setSuccess('Product added successfully!');
            setFormData({ title: '', description: '', price: 0, image: [], category: '' });
            setErrors({});
        } catch (err) {
            // Handle error
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto p-6">
            <h1 className="text-3xl font-bold mb-6">Add Product</h1>
            {success && <p className="text-green-600 mb-4">{success}</p>}

            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block font-semibold mb-1">Title</label>
                    <input
                        type="text"
                        name="title"
                        value={formData.title}
                        onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                        className="w-full border p-2 rounded"
                    />
                    {errors.title && <p className="text-red-600 text-sm">{errors.title}</p>}
                </div>

                <div>
                    <label className="block font-semibold mb-1">Description</label>
                    <textarea
                        name="description"
                        value={formData.description}
                        onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                        className="w-full border p-2 rounded"
                    />
                    {errors.description && <p className="text-red-600 text-sm">{errors.description}</p>}
                </div>

                <div>
                    <label className="block font-semibold mb-1">Price</label>
                    <input
                        type="number"
                        name="price"
                        value={formData.price}
                        onChange={(e) => setFormData(prev => ({ ...prev, price: parseFloat(e.target.value) }))}
                        className="w-full border p-2 rounded"
                    />
                    {errors.price && <p className="text-red-600 text-sm">{errors.price}</p>}
                </div>

                <div>
                    <label className="block font-semibold mb-1">Image URLs (comma-separated)</label>
                    <input
                        type="text"
                        value={formData.image.join(', ')}
                        onChange={(e) => setFormData(prev => ({
                            ...prev, image:
                                e.target.value.split(',')
                                    .map(url => url.trim())
                        }))}
                        className="w-full border p-2 rounded"
                        placeholder="https://example.com/image1.jpg, https://example.com/image2.jpg"
                    />
                    {errors.image && <p className="text-red-600 text-sm">{errors.image}</p>}
                </div>

                <div>
                    <label className="block font-semibold mb-1">Category</label>
                    <input
                        type="text"
                        name="category"
                        value={formData.category}
                        onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value }))}
                        className="w-full border p-2 rounded"
                    />
                    {errors.category && <p className="text-red-600 text-sm">{errors.category}</p>}
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-blue-600 text-white py-2 rounded font-semibold hover:bg-blue-700 disabled:bg-gray-400"
                >
                    {loading ? 'Adding...' : 'Add Product'}
                </button>
            </form>
        </div>
    );
}
