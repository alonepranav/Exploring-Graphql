import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

interface IProduct {
    productId: string;
    title: string;
    description: string;
    price: number;
    image: string[];
    category: string;
}

export const Products: React.FC = () => {
    const [products, setProducts] = useState<IProduct[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate();

    const fetchProducts = async () => {
        try {
            setLoading(true);
            const response = await axios.post('http://localhost:5000/', {
                query: `
                    query { 
                        products {
                            productId
                            title
                            description
                            price       
                            image
                            category
                        }
                    }
                `
            }, {
                headers: { 'Content-Type': 'application/json' },
            });
            setProducts(response.data.data.products);
            setError(null);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to fetch products');
            setProducts([]);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (productId: string) => {
        if (!window.confirm('Are you sure you want to delete this product?')) return;

        try {
            await axios.post('http://localhost:5000/', {
                query: `
                    mutation {
                        deleteProduct(productId: "${productId}") {
                            productId
                        }
                    }
                `
            }, {
                headers: { 'Content-Type': 'application/json' },
            });
            setProducts(products.filter(p => p.productId !== productId));
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to delete product');
        }
    };

    const handleEdit = (productId: string) => {
        navigate(`/edit/${productId}`);
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    if (loading) return <div className="flex justify-center items-center h-screen">Loading...</div>;
    if (error) return <div className="text-center text-red-600 mt-10">Error: {error}</div>;
    if (products.length === 0) return <div className="text-center mt-10">No products found</div>;

    return (
        <div className="p-8 bg-gray-50 min-h-screen">
            <h1 className="text-4xl font-bold mb-8">Products</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((product) => (
                    <div key={product.productId} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
                        {product.image[0] && (
                            <img src={product.image[0]} alt={product.title} className="w-full h-48 object-cover" />
                        )}
                        <div className="p-4">
                            <h2 className="text-xl font-semibold mb-2">{product.title}</h2>
                            <p className="text-gray-600 text-sm mb-2">{product.description}</p>
                            <p className="text-blue-600 font-bold text-lg mb-2">${product.price}</p>
                            <span className="bg-gray-200 text-gray-800 px-3 py-1 rounded text-sm">{product.category}</span>
                            <div className="flex justify-center items-center gap-10">
                                <button 
                                    onClick={() => handleDelete(product.productId)}
                                    className='py-2 px-4 bg-rose-700 rounded-md text-white flex justify-center items-center mt-5 hover:bg-rose-800'
                                >
                                    Delete Product
                                </button>
                                <button 
                                    onClick={() => handleEdit(product.productId)}
                                    className='py-2 px-4 bg-emerald-700 rounded-md text-white flex justify-center items-center mt-5 hover:bg-emerald-800'
                                >
                                    Edit Product
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Products;