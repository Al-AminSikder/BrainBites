import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link, useLocation, useNavigate } from "react-router-dom";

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

const AllArticles = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState([]);

  const location = useLocation();
  const navigate = useNavigate();

  // Always derive selectedCategory from current location.search
  const selectedCategory = new URLSearchParams(location.search).get("category") || "";

  // Fetch categories for filter dropdown, only once
  useEffect(() => {
    axios.get("http://brainbites-server.vercel.app/api/articles/categories")
      .then(res => setCategories(res.data))
      .catch(() => setCategories([]));
  }, []);

  // Fetch articles, re-run when location.search changes
  useEffect(() => {
    setLoading(true);
    let url = "https://brainbites-server.vercel.app/api/articles";
    if (selectedCategory) url += "?category=" + encodeURIComponent(selectedCategory);
    axios.get(url)
      .then(res => setArticles(res.data))
      .catch(() => setArticles([]))
      .finally(() => setLoading(false));
  }, [selectedCategory, location.search]);

  // Handler for filters
  const handleCategoryChange = (e) => {
    const category = e.target.value;
    const params = new URLSearchParams(location.search);
    if (category) {
      params.set("category", category);
    } else {
      params.delete("category");
    }
    navigate({ search: params.toString() });
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 transition-colors duration-300">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
          <h2 className="text-3xl font-bold">
            {selectedCategory ? `Articles in "${selectedCategory}"` : "All Articles"}
          </h2>
          <div className="flex gap-3 flex-wrap">
            <select
              value={selectedCategory}
              onChange={handleCategoryChange}
              className="px-3 py-2 border border-gray-300 rounded shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            >
              <option value="">All Categories</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>
        {loading ? (
          <div className="text-center text-gray-500 py-8">Loading...</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {articles.length === 0 ? (
              <div className="col-span-3 text-center text-gray-400">No articles found.</div>
            ) : (
              articles.map(article => (
                <div
                  key={article._id}
                  className="bg-white/90 p-0 rounded-2xl shadow-lg flex flex-col group hover:shadow-xl transition h-full overflow-hidden border border-indigo-50 hover:border-indigo-200"
                >
                  {/* Thumbnail */}
                  <Link to={`/article/${article._id}`} className="block">
                    <img
                      src={
                        article.thumbnail ||
                        `https://ui-avatars.com/api/?name=${encodeURIComponent(article.title || "Article")}&background=random&color=fff`
                      }
                      alt={article.title}
                      className="w-full h-44 object-cover rounded-t-2xl group-hover:opacity-90 transition"
                    />
                  </Link>
                  {/* Card Body */}
                  <div className="flex-1 flex flex-col p-5">
                    {/* Title */}
                    <Link to={`/article/${article._id}`}>
                      <h3 className="text-xl font-semibold text-indigo-700 group-hover:text-indigo-900 hover:underline transition">
                        {article.title}
                      </h3>
                    </Link>
                    {/* Tags & Category */}
                    <div className="flex flex-wrap gap-2 mt-2">
                      <span className="text-xs bg-green-100 text-green-800 px-2 py-0.5 rounded">{article.category}</span>
                      {article.tags?.map((tag, i) => (
                        <span key={i} className="text-xs bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded">#{tag}</span>
                      ))}
                    </div>
                    {/* Content Preview */}
                    <div className="text-gray-700 text-sm mt-2 line-clamp-3" style={{ display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                      {article.content}
                    </div>
                    {/* Author & Meta */}
                    <div className="flex items-center mt-auto pt-4">
                      <img
                        src={
                          article.author_photo ||
                          `https://ui-avatars.com/api/?name=${encodeURIComponent(article.author_name || "A")}&background=random&color=fff`
                        }
                        alt={article.author_name}
                        className="w-8 h-8 rounded-full mr-2"
                      />
                      <div>
                        <div className="text-sm text-gray-600">{article.author_name}</div>
                        <div className="text-xs text-gray-400">{formatDateTime(article.createdAt)}</div>
                      </div>
                    </div>
                    {/* Read More */}
                    <Link
                      to={`/article/${article._id}`}
                      className="mt-4 inline-block text-indigo-600 hover:text-indigo-800 font-medium transition"
                    >
                      Read More &rarr;
                    </Link>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AllArticles;