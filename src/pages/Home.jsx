// client/src/pages/Home.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay, EffectFade } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

const sliderImages = [
    { url: "https://i.ibb.co/L8yC9D4/study-group-learning.jpg", title: "Collaborate and Learn", subtitle: "Connect with peers and share insights on any topic." },
    { url: "https://i.ibb.co/3cYQ0YJ/modern-tech-library.jpg", title: "Expand Your Knowledge", subtitle: "Explore a vast library of articles on technology, science, and the arts." },
    { url: "https://i.ibb.co/tZ5wF0Z/creative-idea-sharing.jpg", title: "Share Your Voice", subtitle: "Publish your own articles and contribute to the community's growth." }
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
                <img src={item.url} alt={item.title} className="w-full h-full object-cover"/>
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
    return (
        <div className="container mx-auto px-4 py-8">
            <HeroSlider />
            {/* You can add other homepage sections here */}
        </div>
    );
};

export default Home;