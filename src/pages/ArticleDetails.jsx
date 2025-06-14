import React, { useState, useEffect, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import secureAxios from '../api/secureAxios';
import { AuthContext } from '../contexts/AuthContext';
import { LoaderCircle, MessageSquare, ThumbsUp, ThumbsDown } from 'lucide-react';
import toast from 'react-hot-toast';

// Array of bg color classes for comments
const commentBgColors = [
    "bg-indigo-50",
    "bg-pink-50",
    "bg-green-50",
    "bg-yellow-50",
    "bg-purple-50",
    "bg-blue-50",
    "bg-orange-50"
];

const ArticleDetails = () => {
    const { id } = useParams();
    const { user } = useContext(AuthContext);
    const [article, setArticle] = useState(null);
    const [comments, setComments] = useState([]);
    const [newComment, setNewComment] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [likeLoading, setLikeLoading] = useState(false);
    const [dislikeLoading, setDislikeLoading] = useState(false);

    // Fetch article and comments
    const fetchArticleDetails = async () => {
        setLoading(true);
        setError('');
        try {
            const articleRes = await axios.get(`http://localhost:5000/api/articles/${id}`);
            setArticle(articleRes.data);
            const commentsRes = await axios.get(`http://localhost:5000/api/comments/${id}`);
            setComments(commentsRes.data);
        } catch (err) {
            console.error('Error fetching article or comments:', err);
            setError(err.response?.data?.message || 'Failed to load article details.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchArticleDetails();
        // eslint-disable-next-line
    }, [id]);

    // Like
    const handleLike = async () => {
        if (!user) {
            toast.error('You must be logged in to like.');
            return;
        }
        setLikeLoading(true);
        try {
            const res = await secureAxios.post(`/articles/${id}/like`);
            setArticle(prev => ({
                ...prev,
                likes: res.data.likes,
                dislikes: res.data.dislikes,
                likedBy: [...(prev.likedBy || []), user._id],
                dislikedBy: (prev.dislikedBy || []).filter(uid => uid !== user._id)
            }));
        } catch (err) {
            toast.error(err.response?.data?.message || "Failed to like.");
        } finally {
            setLikeLoading(false);
        }
    };

    // Dislike
    const handleDislike = async () => {
        if (!user) {
            toast.error('You must be logged in to dislike.');
            return;
        }
        setDislikeLoading(true);
        try {
            const res = await secureAxios.post(`/articles/${id}/dislike`);
            setArticle(prev => ({
                ...prev,
                likes: res.data.likes,
                dislikes: res.data.dislikes,
                likedBy: (prev.likedBy || []).filter(uid => uid !== user._id),
                dislikedBy: [...(prev.dislikedBy || []), user._id]
            }));
        } catch (err) {
            toast.error(err.response?.data?.message || "Failed to dislike.");
        } finally {
            setDislikeLoading(false);
        }
    };

    // Handle comment submission
    const handleCommentSubmit = async (e) => {
        e.preventDefault();
        if (!user) {
            toast.error('You must be logged in to post a comment.');
            return;
        }
        if (!newComment.trim()) {
            toast.error('Comment cannot be empty.');
            return;
        }
        const toastId = toast.loading("Posting comment...");
        try {
            const { data } = await secureAxios.post(`/comments/${id}`, { commentText: newComment });
            setComments(prevComments => [data, ...prevComments]);
            setNewComment('');
            toast.success("Comment posted!", { id: toastId });
        } catch (err) {
            toast.error(err.response?.data?.message || 'Failed to post comment.', { id: toastId });
        }
    };

    if (loading)
        return (
            <div className="flex justify-center items-center h-screen">
                <LoaderCircle className="animate-spin text-indigo-600" size={48} />
            </div>
        );
    if (error)
        return <div className="text-center py-10 text-red-500">{error}</div>;
    if (!article)
        return <div className="text-center py-10 text-gray-500">Article not found.</div>;

    // For checking if the current user has liked/disliked
    const userId = user?._id;
    const hasLiked = article.likedBy && userId && article.likedBy.includes(userId);
    const hasDisliked = article.dislikedBy && userId && article.dislikedBy.includes(userId);

    return (
        <div className="max-w-4xl mx-auto bg-white p-8 rounded-lg shadow-xl">
            {/* Article Title & Meta */}
            <h1 className="text-4xl font-extrabold text-gray-900 mb-4 leading-tight">{article.title}</h1>
            <div className="flex items-center flex-wrap gap-2 text-gray-600 mb-6 text-sm">
                <img
                    src={article.author_photo || `https://ui-avatars.com/api/?name=${encodeURIComponent(article.author_name)}&background=random&color=fff`}
                    alt={article.author_name}
                    className="w-10 h-10 rounded-full mr-3 object-cover"
                />
                <p className="font-semibold">{article.author_name}</p>
                <span className="mx-2 text-gray-400 hidden sm:inline">|</span>
                <p>{new Date(article.createdAt).toLocaleDateString()}</p>
                <span className="mx-2 text-gray-400 hidden sm:inline">|</span>
                <span className="bg-indigo-100 text-indigo-800 text-xs font-medium px-2.5 py-0.5 rounded-full">{article.category}</span>
                {article.tags && article.tags.length > 0 && (
                    <>
                        <span className="mx-2 text-gray-400 hidden sm:inline">|</span>
                        <div className="flex flex-wrap gap-1">
                            {article.tags.map((tag, index) => (
                                <span key={index} className="bg-gray-200 text-gray-700 text-xs font-medium px-2 py-0.5 rounded">{tag}</span>
                            ))}
                        </div>
                    </>
                )}
            </div>

            {article.thumbnail && (
                <img src={article.thumbnail} alt={article.title} className="w-full h-80 object-cover rounded-lg mb-8 shadow-md" />
            )}

            {/* Article Content */}
            <div className="prose lg:prose-lg max-w-none text-gray-800 leading-relaxed mb-10">
                <p>{article.content}</p>
            </div>

            {/* Like/Dislike Buttons */}
            <div className="flex items-center gap-3 mb-8">
                <button
                    onClick={handleLike}
                    disabled={likeLoading || !user}
                    className={`flex items-center gap-1 px-3 py-1 rounded-md border ${hasLiked ? 'bg-green-100 border-green-400 text-green-700' : 'bg-gray-100 border-gray-300 text-gray-700'} transition-colors`}
                    title={user ? (hasLiked ? "You liked this" : "Like this article") : "Login to like"}
                >
                    <ThumbsUp className={hasLiked ? "fill-green-500" : ""} size={18} />
                    {article.likes || 0}
                </button>
                <button
                    onClick={handleDislike}
                    disabled={dislikeLoading || !user}
                    className={`flex items-center gap-1 px-3 py-1 rounded-md border ${hasDisliked ? 'bg-red-100 border-red-400 text-red-700' : 'bg-gray-100 border-gray-300 text-gray-700'} transition-colors`}
                    title={user ? (hasDisliked ? "You disliked this" : "Dislike this article") : "Login to dislike"}
                >
                    <ThumbsDown className={hasDisliked ? "fill-red-500" : ""} size={18} />
                    {article.dislikes || 0}
                </button>
                {!user && <span className="ml-4 text-gray-400 text-sm">(Login to like/dislike)</span>}
            </div>

            {/* Comments Section - SUBMITTED COMMENTS FIRST */}
            <section className="mt-0 border-t pt-8 border-gray-200">
                <h3 className="text-2xl font-bold text-gray-800 mb-6">Comments ({comments.length})</h3>

                <div className="space-y-6 mb-8">
                    {comments.length > 0 ? (
                        comments.map((comment, idx) => (
                            <div
                                key={comment._id}
                                className={`flex items-start gap-4 p-4 rounded-lg shadow-sm ${commentBgColors[idx % commentBgColors.length]}`}
                            >
                                <img
                                    src={comment.userPhoto || `https://ui-avatars.com/api/?name=${encodeURIComponent(comment.userName)}&background=random&color=fff`}
                                    alt={comment.userName}
                                    className="w-10 h-10 rounded-full object-cover border border-gray-200"
                                />
                                <div>
                                    <p className="font-semibold text-gray-800">{comment.userName}</p>
                                    <p className="text-sm text-gray-500">{new Date(comment.createdAt).toLocaleDateString()} at {new Date(comment.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                                    <p className="mt-2 text-gray-700">{comment.commentText}</p>
                                </div>
                            </div>
                        ))
                    ) : (
                        <p className="text-center text-gray-500">No comments yet. Be the first to share your thoughts!</p>
                    )}
                </div>

                {/* COMMENT BOX AT THE END */}
                {user ? (
                    <form onSubmit={handleCommentSubmit} className="mb-0 p-4 bg-gray-50 rounded-lg shadow-sm">
                        <textarea
                            value={newComment}
                            onChange={(e) => setNewComment(e.target.value)}
                            placeholder="Add a comment..."
                            rows="4"
                            className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 resize-y"
                        ></textarea>
                        <button
                            type="submit"
                            className="mt-3 px-6 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors flex items-center gap-2"
                        >
                            <MessageSquare size={18} /> Post Comment
                        </button>
                    </form>
                ) : (
                    <p className="text-center text-gray-500 mb-0">
                        <Link to="/login" className="text-indigo-600 hover:underline font-semibold">Log in</Link> to post comments.
                    </p>
                )}
            </section>
        </div>
    );
};

export default ArticleDetails;