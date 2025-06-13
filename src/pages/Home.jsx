import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay, EffectFade } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

const sliderImages = [
  { url: "https://i.ibb.co/wh9QLNRm/Chat-GPT-Image-Jun-12-2025-10-35-39-PM.png", title: "Collaborate and Learn", subtitle: "Connect with peers and share insights on any topic." },
  { url: "https://i.ibb.co/Dx8sPJ9/Slider-1.png", title: "Expand Your Knowledge", subtitle: "Explore a vast library of articles on technology, science, and the arts." },
  { url: "https://i.ibb.co/bgXYC8B0/Slider-2.png", title: "Share Your Voice", subtitle: "Publish your own articles and contribute to the community's growth." }
];

const HeroSlider = () => (
  <Swiper
    modules={[Navigation, Pagination, Autoplay, EffectFade]}
    spaceBetween={0}
    slidesPerView={1}
    navigation
    pagination={{ clickable: true }}
    autoplay={{ delay: 5000, disableOnInteraction: false }}
    effect="fade"
    loop={true}
    className="h-[60vh] md:h-[80vh] w-full rounded-lg overflow-hidden"
  >
    {sliderImages.map((item, index) => (
      <SwiperSlide key={index} className="relative">
        <img src={item.url} alt={item.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center text-white text-center p-4">
          <h1 className="text-4xl md:text-6xl font-extrabold drop-shadow-lg">{item.title}</h1>
          <p className="mt-4 text-lg md:text-xl max-w-2xl drop-shadow-md">{item.subtitle}</p>
          <Link to="/articles" className="mt-8 px-8 py-3 bg-indigo-600 text-white font-bold rounded-full hover:bg-indigo-500 transition-colors duration-300 transform hover:scale-105">
            Explore Articles
          </Link>
        </div>
      </SwiperSlide>
    ))}
  </Swiper>
);

const Home = () => {
  const [featuredArticles, setFeaturedArticles] = useState([]);
  const [categories, setCategories] = useState([]);
  const [topContributors, setTopContributors] = useState([]);

  useEffect(() => {
    const fetchFeaturedArticles = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/articles');
        setFeaturedArticles(data.slice(0, 6)); // Fetch 6 recent articles
      } catch (error) {
        console.error('Failed to fetch articles:', error);
      }
    };

    const fetchCategories = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/categories');
        setCategories(data);
      } catch (error) {
        console.error('Failed to fetch categories:', error);
      }
    };

    const fetchTopContributors = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/top-contributors');
        setTopContributors(data);
      } catch (error) {
        console.error('Failed to fetch contributors:', error);
      }
    };

    fetchFeaturedArticles();
    fetchCategories();
    fetchTopContributors();
  }, []);

  return (
    <div className="container mx-auto px-4 py-8">
      <HeroSlider />

      {/* Featured Articles Section */}
      <section className="my-16">
        <h2 className="text-3xl font-bold mb-4">Featured Articles</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {featuredArticles.map((article) => (
            <div key={article._id} className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
              <h3 className="text-xl font-semibold">{article.title}</h3>
              <p className="text-sm text-gray-600 mt-2">{article.excerpt}</p>
              <div className="flex items-center mt-4">
                <img src={article.author_photo || "https://via.placeholder.com/40"} alt={article.author_name} className="w-8 h-8 rounded-full mr-2" />
                <p className="text-sm text-gray-500">{article.author_name}</p>
              </div>
              <p className="text-xs text-gray-400 mt-1">{new Date(article.createdAt).toLocaleDateString()}</p>
              <Link to={`/article/${article._id}`} className="text-indigo-600 mt-4 inline-block">Read More</Link>
            </div>
          ))}
        </div>
      </section>

      {/* Categories Section */}
      <section className="my-16">
        <h2 className="text-3xl font-bold mb-4">Categories</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
          {categories.map((category) => (
            <Link key={category} to={`/category/${category}`} className="bg-indigo-600 text-white py-4 px-6 rounded-lg text-center hover:bg-indigo-700 transition-colors">
              {category}
            </Link>
          ))}
        </div>
      </section>

      {/* Top Contributors Section */}
      <section className="my-16">
        <h2 className="text-3xl font-bold mb-4">Top Contributors</h2>
        <div className="flex space-x-6 overflow-x-auto">
          {topContributors.map((contributor) => (
            <div key={contributor._id} className="flex-shrink-0 bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
              <img src={contributor.photo || "https://via.placeholder.com/80"} alt={contributor.name} className="w-20 h-20 rounded-full mx-auto" />
              <h3 className="text-xl font-semibold text-center mt-4">{contributor._id}</h3>  {/* Show the name */}
              <p className="text-center text-sm text-gray-600 mt-2">{contributor.count} Articles</p> {/* Show article count */}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
