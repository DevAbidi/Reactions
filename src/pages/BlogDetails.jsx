// src/pages/BlogDetails.jsx
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function BlogDetails() {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setBlog({
          ...data,
          date: new Date().toLocaleDateString(),
        });
      });
  }, [id]);

  if (!blog) return <p className="text-center">Loading...</p>;

  return (
    <section className="container mx-auto text-center">
      <h2 className="head_2">Blog Details</h2>
    <div className=" mx-auto py-10">
      <h1 className="text-3xl font-bold mb-2">{blog.title}</h1>
      <p className="text-gray-500 text-sm mb-4">Published: {blog.date}</p>
      <p className="text-gray-700">{blog.body} {blog.body} {blog.body} {blog.body} {blog.body} {blog.body} {blog.body}  {blog.body}  {blog.body}  </p>
    </div>
    </section>
  );
}

export default BlogDetails;
