// src/components/BlogSlider.jsx
import { useEffect, useState } from "react";
import Slider from "react-slick";
import BlogCard from "./BlogCard";

function BlogSlider() {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts?_limit=15")
      .then((res) => res.json())
      .then((data) => {
        // Add fake publish date
        const formatted = data.map((item, index) => ({
          ...item,
          date: new Date(
            Date.now() - index * 86400000
          ).toLocaleDateString(), // random past dates
        }));
        setBlogs(formatted);
      });
  }, []);

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 1024, // tablet
        settings: { slidesToShow: 2 },
      },
      {
        breakpoint: 640, // mobile
        settings: { slidesToShow: 1 },
      },
    ],
  };

  return (
    <div className="py-10 container mx-auto">
      <h2 className="text-2xl font-bold text-center mb-6 head_2 mb-6">Latest Blogs</h2>
      <Slider {...settings}>
        {blogs.map((blog) => (
          <div key={blog.id} className="px-2">
            <BlogCard blog={blog} />
          </div>
        ))}
      </Slider>
    </div>
  );
}

export default BlogSlider;
