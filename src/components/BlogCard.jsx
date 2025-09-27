// src/components/BlogCard.jsx
import { Link } from "react-router-dom";

function BlogCard({ blog }) {
  return (
    <div className="bg-white shadow-md rounded-lg p-4 h-full flex flex-col justify-between">
      <div>
        <h3 className="font-bold text-lg mb-2 head_3">{blog.title.slice(0, 40)}...</h3>
        <p className="text-sm text-gray-600 mb-2">{blog.date}</p>
        <p className="text-gray-700 text-sm">{blog.body.slice(0, 80)}...</p>
      </div>
      <Link
        to={`/blog/${blog.id}`}
        className="theme_btn"
      >
        Read More 
      </Link>
    </div>
  );
}

export default BlogCard;
