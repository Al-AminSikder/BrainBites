import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link, useLocation } from "react-router-dom";

const AllArticles = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const selectedCategory = params.get("category");

  useEffect(() => {
    setLoading(true);
    axios.get("http://localhost:5000/api/articles")
      .then(res => {
        const filtered = selectedCategory
          ? res.data.filter(article => article.category === selectedCategory)
          : res.data;
        setArticles(filtered);
      })
      .catch(() => setArticles([]))
      .finally(() => setLoading(false));
  }, [selectedCategory]);

  return (
    <div className="container mx-auto px-4 py-8">
      <h2 className="text-3xl font-bold mb-6">
        {selectedCategory ? `Articles in "${selectedCategory}"` : "All Articles"}
      </h2>
      {loading ? (
        <div className="text-center text-gray-500 py-8">Loading...</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {articles.length === 0 ? (
            <div className="col-span-3 text-center text-gray-400">No articles found.</div>
          ) : (
            articles.map(article => (
              <div key={article._id} className="bg-white p-6 rounded-lg shadow-lg flex flex-col">
                <img src={article.thumbnail} alt={article.title} className="w-full h-40 object-cover rounded mb-3" />
                <h3 className="text-xl font-semibold">{article.title}</h3>
                <div className="flex flex-wrap gap-2 mt-2">
                  {article.tags?.map((tag, i) => (
                    <span key={i} className="text-xs bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded">{tag}</span>
                  ))}
                </div>
                <div className="flex items-center mt-4">
                  <img src={article.author_photo || "https://via.placeholder.com/40"} alt={article.author_name} className="w-8 h-8 rounded-full mr-2" />
                  <p className="text-sm text-gray-500">{article.author_name}</p>
                </div>
                <p className="text-xs text-gray-400 mt-1">{new Date(article.createdAt).toLocaleDateString()}</p>
                <Link to={`/article/${article._id}`} className="text-indigo-600 mt-4 inline-block">Read More</Link>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default AllArticles;