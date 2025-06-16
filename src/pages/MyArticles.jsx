import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../contexts/AuthContext';
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from 'framer-motion';
import { Edit, Trash2, PlusCircle, LoaderCircle, X } from 'lucide-react';
import toast from 'react-hot-toast';

// Utility for formatting date & time
const formatDateTime = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
};

const emptyForm = { title: '', category: '', thumbnail: '', content: '', tags: [] };

const MyArticles = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editModal, setEditModal] = useState(false);
  const [editForm, setEditForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  // Fetch user's articles
  useEffect(() => {
    const fetchMyArticles = async () => {
      const token = localStorage.getItem('token');
      try {
        const { data } = await axios.get('https://brainbites-server.vercel.app/api/articles/my-articles', {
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
        await axios.delete(`https://brainbites-server.vercel.app/api/articles/${id}`, {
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
        `https://brainbites-server.vercel.app/api/articles/${editId}`,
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
    navigate("/post-article");
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <LoaderCircle className="animate-spin text-indigo-600" size={40} />
      </div>
    );
  }

  return (
    <div className="min-h-[80vh] w-full bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900 transition-colors duration-300">
      <div className="container mx-auto px-4 py-8">
        {/* Header & New Article Button */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-1">My Articles</h1>
            <p className="text-gray-500 text-sm">{articles.length} Article{articles.length !== 1 ? 's' : ''} posted by you</p>
          </div>
          <button
            onClick={handleNewArticle}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700 transition"
          >
            <PlusCircle size={20} /> Post New Article
          </button>
        </div>
        {/* Articles Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {articles.length === 0 ? (
            <div className="col-span-3 text-center text-gray-400 py-16">
              You haven't posted any articles yet.<br />
              <button
                onClick={handleNewArticle}
                className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded shadow hover:bg-indigo-700 transition"
              >
                Write your first article
              </button>
            </div>
          ) : (
            articles.map(article => (
              <div key={article._id} className="bg-white/90 dark:bg-gray-900/70 p-6 rounded-lg shadow-lg flex flex-col hover:shadow-xl transition group relative">
                {/* Thumbnail */}
                <Link to={`/article/${article._id}`} className="block">
                  <img
                    src={
                      article.thumbnail ||
                      `https://ui-avatars.com/api/?name=${encodeURIComponent(article.title || "Article")}&background=random&color=fff`
                    }
                    alt={article.title}
                    className="w-full h-40 object-cover rounded mb-3 group-hover:opacity-90 transition"
                  />
                </Link>
                {/* Title & Meta */}
                <Link to={`/article/${article._id}`}>
                  <h3 className="text-xl font-semibold text-indigo-700 dark:text-indigo-400 hover:underline">{article.title}</h3>
                </Link>
                <div className="flex flex-wrap gap-2 mt-2">
                  <span className="text-xs bg-green-100 text-green-800 px-2 py-0.5 rounded">{article.category}</span>
                  {article.tags?.map((tag, i) => (
                    <span key={i} className="text-xs bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded">#{tag}</span>
                  ))}
                </div>
                <p className="text-xs text-gray-400 mt-2">{formatDateTime(article.createdAt)}</p>
                {/* Content Preview */}
                <div className="text-gray-700 dark:text-gray-200 text-sm mt-2 line-clamp-3" style={{ display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                  {article.content}
                </div>
                {/* Actions */}
                <div className="flex gap-3 mt-4">
                  <button
                    onClick={() => handleEdit(article)}
                    className="flex items-center gap-1 px-3 py-1 bg-indigo-100 text-indigo-700 rounded hover:bg-indigo-200 text-sm font-medium transition"
                    title="Edit"
                  >
                    <Edit size={16} /> Edit
                  </button>
                  <button
                    className="flex items-center gap-1 px-3 py-1 bg-red-100 text-red-700 rounded hover:bg-red-200 text-sm font-medium transition"
                    title="Delete"
                    onClick={() => handleDelete(article._id)}
                  >
                    <Trash2 size={16} /> Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
        {/* Edit Modal */}
        <AnimatePresence>
          {editModal && (
            <motion.div
              className="fixed inset-0 z-50 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50  bg-opacity-40 flex items-center justify-center"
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
      </div>
    </div>
  );
};

export default MyArticles;