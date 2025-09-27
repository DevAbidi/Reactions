// src/pages/BlogArchive.jsx
import { useEffect, useState } from "react";
import BlogCard from "../components/BlogCard";

function BlogArchive() {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts?_limit=15")
      .then((res) => res.json())
      .then((data) => {
        const formatted = data.map((item, index) => ({
          ...item,
          date: new Date(Date.now() - index * 86400000).toLocaleDateString(),
        }));
        setBlogs(formatted);
      });
  }, []);


  return (
    <section>
    <div className="container mx-auto py-10 px-4">
      <h1 className="text-3xl font-bold text-center mb-9 head_2">Blog Archive</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {blogs.map((blog) => (
          <BlogCard key={blog.id} blog={blog} />
        ))}
      </div>
    </div>
    </section>
  );
}

export default BlogArchive;
