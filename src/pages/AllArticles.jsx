// client/src/pages/AllArticles.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ArticleCard = ({ article }) => (
    <div className="bg-white rounded-lg shadow-md overflow-hidden transform hover:-translate-y-1 transition-transform duration-300">
        <img src={article.thumbnail} alt={article.title} className="w-full h-48 object-cover"/>
        <div className="p-6">
            <h3 className="text-xl font-bold mb-2 text-gray-800">{article.title}</h3>
            <p className="text-gray-600 mb-2">Category: {article.category}</p>
            <div className="flex items-center text-sm text-gray-500">
                <img src={article.author_photo || 'https://via.placeholder.com/40'} alt={article.author_name} className="w-8 h-8 rounded-full mr-3"/>
                <span>By {article.author_name} on {new Date(article.createdAt).toLocaleDateString()}</span>
            </div>
            <button className="mt-4 text-blue-600 hover:underline">Read More</button>
        </div>
    </div>
);


const AllArticles = () => {
    const [articles, setArticles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchArticles = async () => {
            try {
                const response = await axios.get('http://localhost:5000/api/articles');
                setArticles(response.data);
            } catch (err) {
                setError('Failed to fetch articles. The server might be down.');
            } finally {
                setLoading(false);
            }
        };
        fetchArticles();
    }, []);

    if (loading) return <div className="text-center py-10">Loading articles...</div>;
    if (error) return <div className="text-center py-10 text-red-500">{error}</div>;

    return (
        <div>
            <h1 className="text-3xl font-bold mb-8 text-center">All Articles</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {articles.map(article => (
                    <ArticleCard key={article._id} article={article} />
                ))}
            </div>
        </div>
    );
};

export default AllArticles;