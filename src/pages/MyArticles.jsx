// client/src/pages/MyArticles.jsx
import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../contexts/AuthContext';
import { motion } from 'framer-motion';
import { Edit, Trash2, PlusCircle, LoaderCircle } from 'lucide-react';
import toast from 'react-hot-toast';

const MyArticles = () => {
    const [articles, setArticles] = useState([]);
    const [loading, setLoading] = useState(true);
    const { user } = useContext(AuthContext);

    useEffect(() => {
        const fetchMyArticles = async () => {
            const token = localStorage.getItem('token');
            try {
                const { data } = await axios.get('http://localhost:5000/api/articles/my-articles', {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setArticles(data);
            } catch (error) {
                toast.error("Failed to fetch your articles.");
            } finally {
                setLoading(false);
            }
        };

        if (user) fetchMyArticles();
    }, [user]);
    
    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this article?")) {
            const token = localStorage.getItem('token');
            const toastId = toast.loading("Deleting article...");
            try {
                await axios.delete(`http://localhost:5000/api/articles/${id}`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setArticles(articles.filter(article => article._id !== id));
                toast.success("Article deleted!", { id: toastId });
            } catch (error) {
                toast.error("Failed to delete article.", { id: toastId });
            }
        }
    };

    if (loading) return <div className="flex justify-center items-center h-64"><LoaderCircle className="animate-spin text-indigo-600" size={40} /></div>;

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-4xl mx-auto">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-gray-800">My Articles ({articles.length})</h1>
                <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg shadow-md hover:bg-indigo-700 transition-colors">
                    <PlusCircle size={20} /> Post New Article
                </button>
            </div>
            
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {articles.length > 0 ? articles.map(article => (
                                <motion.tr key={article._id} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="text-sm font-medium text-gray-900">{article.title}</div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">{article.category}</span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                        <div className="flex items-center gap-4">
                                            <button className="text-indigo-600 hover:text-indigo-900"><Edit size={18} /></button>
                                            <button onClick={() => handleDelete(article._id)} className="text-red-600 hover:text-red-900"><Trash2 size={18} /></button>
                                        </div>
                                    </td>
                                </motion.tr>
                            )) : (
                                <tr>
                                    <td colSpan="3" className="text-center py-10 text-gray-500">You haven't posted any articles yet.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </motion.div>
    );
};

export default MyArticles;