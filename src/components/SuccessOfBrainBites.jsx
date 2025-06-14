import React from "react";
import { motion, useAnimation } from "framer-motion";
import { useEffect, useState } from "react";
import { BookOpen, Users, Layers } from "lucide-react";

const stats = [
  {
    title: "Total Articles",
    icon: <BookOpen size={38} className="text-indigo-600" />,
    key: "articles",
    color: "from-indigo-200 via-indigo-100 to-white",
  },
  {
    title: "Contributors",
    icon: <Users size={38} className="text-purple-600" />,
    key: "contributors",
    color: "from-purple-200 via-purple-100 to-white",
  },
  {
    title: "Categories",
    icon: <Layers size={38} className="text-emerald-600" />,
    key: "categories",
    color: "from-emerald-200 via-emerald-100 to-white",
  },
];

const AnimatedCounter = ({ to }) => {
  const controls = useAnimation();
  const [value, setValue] = useState(0);

  useEffect(() => {
    controls.start({
      count: to,
      transition: { duration: 1.2, ease: "easeOut" },
    });
  }, [to, controls]);

  useEffect(() => {
    const unsubscribe = controls.subscribe((latest) => {
      setValue(Math.floor(latest.count));
    });
    return unsubscribe;
  }, [controls]);

  return (
    <span className="text-4xl font-extrabold text-gray-900 dark:text-white">
      {value}
    </span>
  );
};

const SuccessOfBrainBites = ({
  articleCount = 0,
  contributorCount = 0,
  categoryCount = 0,
  loading
}) => {
  const data = {
    articles: articleCount,
    contributors: contributorCount,
    categories: categoryCount,
  };

  return (
    <section className="my-16">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-8 text-indigo-700 dark:text-indigo-300">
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
              className={`rounded-xl shadow-lg bg-gradient-to-br ${stat.color} p-8 flex flex-col items-center`}
            >
              <div className="mb-4">{stat.icon}</div>
              <AnimatedCounter to={data[stat.key]} />
              <div className="mt-2 text-lg font-medium text-gray-700 dark:text-gray-200">
                {stat.title}
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </section>
  );
};

export default SuccessOfBrainBites;