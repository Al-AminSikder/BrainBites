import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay, EffectFade } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';
import { motion } from "framer-motion";
import { BookOpen, Users, Layers } from "lucide-react";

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

// --- Hero Section (colorful bg overlay) ---
const sliderImages = [
  { url: "https://i.ibb.co/wh9QLNRm/Chat-GPT-Image-Jun-12-2025-10-35-39-PM.png", title: "Collaborate and Learn" },
  { url: "https://i.ibb.co/Dx8sPJ9/Slider-1.png", title: "Expand Your Knowledge" },
  { url: "https://i.ibb.co/bgXYC8B0/Slider-2.png", title: "Share Your Voice" }
];

const HeroSlider = () => (
  <div className="relative mb-12 rounded-3xl overflow-hidden shadow-2xl">
    <Swiper
      modules={[Navigation, Pagination, Autoplay, EffectFade]}
      spaceBetween={0}
      slidesPerView={1}
      navigation
      pagination={{ clickable: true }}
      autoplay={{ delay: 5000, disableOnInteraction: false }}
      effect="fade"
      loop={true}
      className="h-[60vh] md:h-[80vh] w-full"
    >
      {sliderImages.map((item, index) => (
        <SwiperSlide key={index} className="relative">
          <img src={item.url} alt={item.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-tr from-indigo-800/70 via-fuchsia-600/60 to-indigo-800/70 flex flex-col items-center justify-center text-white text-center p-4">
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-4xl md:text-6xl font-extrabold drop-shadow-lg"
            >
              {item.title}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.7 }}
              className="mt-4 text-lg md:text-xl max-w-2xl drop-shadow-md"
            >
              {item.subtitle}
            </motion.p>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6, duration: 0.5 }}
            >
              <Link
                to="/articles"
                className="mt-24 px-8 py-3 bg-gradient-to-r from-indigo-500 via-fuchsia-500 to-indigo-600 text-white font-bold rounded-full shadow-md hover:bg-indigo-700 transition-all duration-300 transform hover:scale-105"
              >
                Explore Articles
              </Link>
            </motion.div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
    <div className="absolute inset-0 pointer-events-none rounded-3xl border-4 border-indigo-300/20" />
  </div>
);

// AnimatedCounter without framer-motion subscribe
const AnimatedCounter = ({ to }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = parseInt(to, 10);
    if (isNaN(end) || end === 0) {
      setCount(0);
      return;
    }
    let incrementTime = 1000 / end;
    if (!isFinite(incrementTime) || incrementTime < 10) incrementTime = 20;
    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start === end) clearInterval(timer);
    }, incrementTime);

    return () => clearInterval(timer);
  }, [to]);

  return (
    <span className="text-4xl font-extrabold text-gray-900 dark:text-white">
      {count}
    </span>
  );
};

const SuccessOfBrainBites = ({
  articleCount = 0,
  contributorCount = 0,
  categoryCount = 0,
  loading
}) => {
  const stats = [
    {
      title: "Total Articles",
      icon: <BookOpen size={38} className="text-indigo-600" />,
      key: "articles",
      color: "from-indigo-100 via-indigo-50 to-white",
      value: articleCount,
    },
    {
      title: "Contributors",
      icon: <Users size={38} className="text-purple-600" />,
      key: "contributors",
      color: "from-fuchsia-100 via-purple-50 to-white",
      value: contributorCount,
    },
    {
      title: "Categories",
      icon: <Layers size={38} className="text-emerald-600" />,
      key: "categories",
      color: "from-emerald-100 via-teal-50 to-white",
      value: categoryCount,
    },
  ];
  return (
    <section className="my-16">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-8 bg-gradient-to-r from-indigo-500 via-fuchsia-500 to-indigo-700 bg-clip-text text-transparent">
        Success of BrainBites
      </h2>
      {loading ? (
        <div className="text-center text-gray-500 py-8">Loading...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.key}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className={`rounded-2xl shadow-xl bg-gradient-to-br ${stat.color} p-8 flex flex-col items-center border-t-4 border-b-4 border-indigo-100`}
            >
              <div className="mb-4">{stat.icon}</div>
              <AnimatedCounter to={stat.value} />
              <div className="mt-2 text-lg font-medium text-gray-700 dark:text-gray-800">
                {stat.title}
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </section>
  );
};

const Home = () => {
  const [featuredArticles, setFeaturedArticles] = useState([]);
  const [categories, setCategories] = useState([]);
  const [topContributors, setTopContributors] = useState([]);
  const [loading, setLoading] = useState(true);

  const [articleCount, setArticleCount] = useState(0);
  const [categoryCount, setCategoryCount] = useState(0);
  const [contributorCount, setContributorCount] = useState(0);

  useEffect(() => {
    const fetchFeaturedArticles = async () => {
      try {
        const { data } = await axios.get('https://brainbites-server.vercel.app/api/articles');
        setFeaturedArticles(Array.isArray(data) ? data.slice(0, 6) : []);
        setArticleCount(Array.isArray(data) ? data.length : 0);
      } catch (error) {
        setFeaturedArticles([]);
        setArticleCount(0);
      }
    };
    const fetchCategories = async () => {
      try {
        const { data } = await axios.get('https://brainbites-server.vercel.app/api/articles/categories');
        setCategories(Array.isArray(data) ? data : []);
        setCategoryCount(Array.isArray(data) ? data.length : 0);
      } catch (error) {
        setCategories([]);
        setCategoryCount(0);
      }
    };
    const fetchTopContributors = async () => {
      try {
        const { data } = await axios.get('https://brainbites-server.vercel.app/api/articles/top-contributors');
        setTopContributors(Array.isArray(data) ? data : []);
        setContributorCount(Array.isArray(data) ? data.length : 0);
      } catch (error) {
        setTopContributors([]);
        setContributorCount(0);
      }
    };
    setLoading(true);
    Promise.all([fetchFeaturedArticles(), fetchCategories(), fetchTopContributors()])
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen w-full bg-emerald-50">
      <div className="container mx-auto">
        <HeroSlider />

        {/* Featured Articles Section */}
        <section className="my-16">
          <h2 className="text-3xl text-center font-bold mb-4 bg-gradient-to-r from-indigo-500 via-fuchsia-500 to-indigo-700 bg-clip-text text-transparent">
            Featured Articles
          </h2>
          {loading ? (
            <div className="text-center text-gray-500 py-8">Loading...</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
              {featuredArticles.length === 0 && (
                <div className="col-span-3 text-center text-gray-400">
                  No articles found.
                </div>
              )}
              {featuredArticles.map((article, idx) => (
                <motion.div
                  key={article._id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="bg-gradient-to-br from-purple-100 via-white to-indigo-100 p-6 rounded-2xl shadow-xl border-l-4 border-fuchsia-300 hover:scale-[1.03] hover:shadow-2xl transition-all flex flex-col"
                >
                  <img
                    src={
                      article.thumbnail ||
                      `https://ui-avatars.com/api/?name=${encodeURIComponent(article.title || "Article")}&background=random&color=fff`
                    }
                    alt={article.title}
                    className="w-full h-40 object-cover rounded-lg mb-3 border-2 border-indigo-200 shadow"
                  />
                  <h3 className="text-xl font-semibold text-indigo-700">{article.title}</h3>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {article.tags && article.tags.map((tag, i) =>
                      <span key={i} className="text-xs bg-fuchsia-100 text-fuchsia-600 px-2 py-0.5 rounded">{tag}</span>
                    )}
                  </div>
                  <div className="flex items-center mt-4">
                    <img
                      src={
                        article.author_photo ||
                        `https://ui-avatars.com/api/?name=${encodeURIComponent(article.author_name || "A")}&background=random&color=fff`
                      }
                      alt={article.author_name}
                      className="w-8 h-8 rounded-full mr-2 border border-indigo-300"
                    />
                    <p className="text-sm text-gray-500">{article.author_name}</p>
                  </div>
                  <p className="text-xs text-gray-400 mt-1">{formatDateTime(article.createdAt)}</p>
                  <Link to={`/article/${article._id}`} className="text-indigo-600 mt-4 inline-block font-bold transition-colors hover:text-fuchsia-600">
                    Read More &rarr;
                  </Link>
                </motion.div>
              ))}
            </div>
          )}
        </section>

        {/* Categories Section */}
        <section className="my-16">
          <h2 className="text-3xl text-center font-bold mb-4 bg-gradient-to-r from-fuchsia-600 via-indigo-500 to-purple-700 bg-clip-text text-transparent">
            Categories
          </h2>
          {loading ? (
            <div className="text-center text-gray-500 py-8">Loading...</div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6"
            >
              {categories.length === 0 && (
                <div className="col-span-4 text-center text-gray-400">
                  No categories found.
                </div>
              )}
              {categories.map((category, idx) => (
                <motion.div
                  key={category}
                  whileHover={{ scale: 1.06, boxShadow: "0 6px 32px 0 #d946ef44" }}
                  transition={{ type: "spring", stiffness: 250 }}
                  className="bg-gradient-to-tr from-fuchsia-100 via-indigo-50 to-white text-indigo-700 py-6 px-8 rounded-lg text-center font-semibold text-lg shadow-lg border-b-2 border-fuchsia-300 cursor-pointer hover:bg-fuchsia-50"
                >
                  <Link
                    to={`/articles?category=${encodeURIComponent(category)}`}
                    className="block"
                  >
                    {category}
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          )}
        </section>

        {/* Top Contributors Section (centered) */}
        <section className="my-16 flex flex-col items-center">
          <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-indigo-500 via-fuchsia-500 to-purple-700 bg-clip-text text-transparent text-center">
            Top Contributors
          </h2>
          {loading ? (
            <div className="text-center text-gray-500 py-8">Loading...</div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex flex-wrap justify-center gap-8 w-full"
            >
              {topContributors.length === 0 && (
                <div className="text-center text-gray-400">
                  No contributors found.
                </div>
              )}
              {topContributors.map((contributor, idx) => (
                <motion.div
                  key={contributor._id}
                  whileHover={{ scale: 1.08, rotate: 1 }}
                  transition={{ type: "spring", stiffness: 220 }}
                  className="bg-gradient-to-br from-indigo-100 via-fuchsia-50 to-white p-6 rounded-2xl shadow-lg border-t-4 border-fuchsia-200 w-64 flex flex-col items-center"
                >
                  <img
                    src={
                      contributor.photo ||
                      `https://ui-avatars.com/api/?name=${encodeURIComponent(contributor._id)}&background=random&color=fff`
                    }
                    alt={contributor._id}
                    className="w-20 h-20 rounded-full mx-auto shadow-md border-2 border-fuchsia-200"
                  />
                  <h3 className="text-xl font-semibold text-center mt-4 text-indigo-700">{contributor._id}</h3>
                  <p className="text-center text-sm text-gray-600 mt-2">{contributor.count} Articles</p>
                </motion.div>
              ))}
            </motion.div>
          )}
        </section>

        {/* Success of BrainBites Section */}
        <SuccessOfBrainBites
          articleCount={articleCount}
          contributorCount={contributorCount}
          categoryCount={categoryCount}
          loading={loading}
        />
      </div>
    </div>
  );
};

export default Home;