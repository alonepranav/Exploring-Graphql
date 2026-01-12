import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

interface Product {
    productId: string;
    title: string;
    description: string;
    price: number;
    image: string[];
    category: string;
}

export default function EditProduct() {
    const { productId } = useParams<{ productId: string }>();
    const navigate = useNavigate();
    const [formData, setFormData] = useState<Product>({
        productId: '',
        title: '',
        description: '',
        price: 0,
        image: [],
        category: '',
    });

    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);
    const [success, setSuccess] = useState('');
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                setFetching(true);
                const response = await axios.post('http://localhost:5000/', {
                    query: `
                        query {
                            product(productId: "${productId}") {
                                productId
                                title
                                description
                                price
                                image
                                category
                            }
                        }
                    `,
                }, {
                    headers: { 'Content-Type': 'application/json' },
                });
                setFormData(response.data.data.product);
                console.log(response.data.data);
                setFetching(false);
            } catch (err) {
                setError('Failed to fetch product');
                setFetching(false);
            }
        };
        if (productId) fetchProduct();
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            setLoading(true);
            await axios.post('http://localhost:5000/', {
                query: `
                    mutation {
                        updateProduct(
                            productId: "${formData.productId}"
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

            setSuccess('Product updated successfully!');
            setError('');
            setTimeout(() => navigate('/'), 500);
        } catch (err) {
            setError('Failed to update product');
        } finally {
            setLoading(false);
        }
    };

    if (fetching) return <div className="text-center p-6">Loading...</div>;

    return (
        <div className="max-w-2xl mx-auto p-6">
            <h1 className="text-3xl font-bold mb-6">Edit Product</h1>
            {success && <p className="text-green-600 mb-4">{success}</p>}
            {error && <p className="text-red-600 mb-4">{error}</p>}

            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block font-semibold mb-1">Title</label>
                    <input
                        type="text"
                        value={formData.title}
                        onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                        className="w-full border p-2 rounded"
                    />
                </div>

                <div>
                    <label className="block font-semibold mb-1">Description</label>
                    <textarea
                        value={formData.description}
                        onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                        className="w-full border p-2 rounded"
                    />
                </div>

                <div>
                    <label className="block font-semibold mb-1">Price</label>
                    <input
                        type="number"
                        value={formData.price}
                        onChange={(e) => setFormData(prev => ({ ...prev, price: parseFloat(e.target.value) }))}
                        className="w-full border p-2 rounded"
                    />
                </div>

                <div>
                    <label className="block font-semibold mb-1">Image URLs</label>
                    <input
                        type="text"
                        value={formData.image.join(', ')}
                        onChange={(e) => setFormData(prev => ({
                            ...prev,
                            image: e.target.value.split(',').map(url => url.trim())
                        }))}
                        className="w-full border p-2 rounded"
                    />
                </div>

                <div>
                    <label className="block font-semibold mb-1">Category</label>
                    <input
                        type="text"
                        value={formData.category}
                        onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value }))}
                        className="w-full border p-2 rounded"
                    />
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-blue-600 text-white py-2 rounded font-semibold hover:bg-blue-700 disabled:bg-gray-400"
                >
                    {loading ? 'Updating...' : 'Update Product'}
                </button>
            </form>
        </div>
    );
}