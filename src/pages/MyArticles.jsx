import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../contexts/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Edit, Trash2, PlusCircle, LoaderCircle, X } from 'lucide-react';
import toast from 'react-hot-toast';

const emptyForm = { title: '', category: '', thumbnail: '', content: '', tags: [] };

const MyArticles = () => {
    const [articles, setArticles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editModal, setEditModal] = useState(false);
    const [editForm, setEditForm] = useState(emptyForm);
    const [editId, setEditId] = useState(null);
    const { user } = useContext(AuthContext);

    // Fetch user's articles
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

    // Delete Article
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

    // Open Edit Modal
    const handleEdit = (article) => {
        setEditForm({
            title: article.title,
            category: article.category,
            thumbnail: article.thumbnail,
            content: article.content,
            tags: article.tags ? article.tags.join(', ') : ''
        });
        setEditId(article._id);
        setEditModal(true);
    };

    // Edit Modal Form Change Handler
    const handleFormChange = (e) => {
        setEditForm({ ...editForm, [e.target.name]: e.target.value });
    };

    // Submit Edit
    const handleUpdate = async (e) => {
        e.preventDefault();
        const token = localStorage.getItem('token');
        const toastId = toast.loading("Updating article...");
        try {
            const payload = {
                ...editForm,
                tags: editForm.tags.split(',').map(tag => tag.trim()).filter(Boolean)
            };
            const { data } = await axios.put(
                `http://localhost:5000/api/articles/${editId}`,
                payload,
                { headers: { Authorization: `Bearer ${token}` } }
            );
            setArticles(articles.map(a => a._id === data._id ? data : a));
            setEditModal(false);
            setEditForm(emptyForm);
            setEditId(null);
            toast.success("Article updated!", { id: toastId });
        } catch (err) {
            toast.error("Failed to update article.", { id: toastId });
        }
    };

    // Open Post Article page
    const handleNewArticle = () => {
        window.location.href = "/post-article";
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <LoaderCircle className="animate-spin text-indigo-600" size={40} />
            </div>
        );
    }

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-4xl mx-auto">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-gray-800">My Articles ({articles.length})</h1>
                <button onClick={handleNewArticle} className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg shadow-md hover:bg-indigo-700 transition-colors">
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
                                            <button onClick={() => handleEdit(article)} className="text-indigo-600 hover:text-indigo-900" title="Edit"><Edit size={18} /></button>
                                            <button onClick={() => handleDelete(article._id)} className="text-red-600 hover:text-red-900" title="Delete"><Trash2 size={18} /></button>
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
            {/* Edit Modal */}
            <AnimatePresence>
                {editModal && (
                    <motion.div
                        className="fixed inset-0 z-50 bg-black bg-opacity-40 flex items-center justify-center"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                    >
                        <motion.div
                            className="bg-white rounded-lg shadow-lg p-8 w-full max-w-lg relative"
                            initial={{ y: -30, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: 30, opacity: 0 }}
                        >
                            <button
                                className="absolute top-2 right-2 text-gray-400 hover:text-gray-700"
                                onClick={() => setEditModal(false)}
                            >
                                <X size={22} />
                            </button>
                            <h2 className="text-xl font-bold mb-4">Edit Article</h2>
                            <form onSubmit={handleUpdate} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Title</label>
                                    <input type="text" name="title" value={editForm.title}
                                        onChange={handleFormChange} required
                                        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Category</label>
                                    <input type="text" name="category" value={editForm.category}
                                        onChange={handleFormChange} required
                                        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Thumbnail Image URL</label>
                                    <input type="url" name="thumbnail" value={editForm.thumbnail}
                                        onChange={handleFormChange} required
                                        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Content</label>
                                    <textarea name="content" value={editForm.content}
                                        onChange={handleFormChange} required rows="6"
                                        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"></textarea>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Tags (comma-separated)</label>
                                    <input type="text" name="tags" value={editForm.tags}
                                        onChange={handleFormChange}
                                        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" />
                                </div>
                                <button type="submit"
                                    className="w-full py-3 px-4 bg-indigo-600 text-white font-semibold rounded-md shadow-sm hover:bg-indigo-700">
                                    Update Article
                                </button>
                            </form>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
};

export default MyArticles;