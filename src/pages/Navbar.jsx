import { useState } from "react";
import { Menu, X } from "lucide-react"; // icons
import { Link } from "react-router-dom";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-gray-800 p-4">
      <div className="container mx-auto flex justify-between items-center">
        {/* Logo */}
        <h1 className="text-white text-2xl font-bold">MyLogo</h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-6 text-gray-300">
          <li><a href="#" className="hover:text-white"><Link to="/">Home</Link></a></li>
          <li><a href="#" className="hover:text-white"> <Link to="/about">About</Link></a></li>
          <li><a href="#" className="hover:text-white"><Link to="/blog">Blog</Link></a></li>
          <li><a href="#" className="hover:text-white"><Link to="/contact">Contact</Link></a></li>
        </ul>

        {/* Mobile Button */}
        <button
          className="md:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <ul className="flex flex-col gap-4 mt-4 md:hidden text-gray-300">
           <li><a href="#" className="hover:text-white"><Link to="/">Home</Link></a></li>
          <li><a href="#" className="hover:text-white"> <Link to="/about">About</Link></a></li>
          <li><a href="#" className="hover:text-white"><Link to="/blog">Blog</Link></a></li>
          <li><a href="#" className="hover:text-white"><Link to="/contact">Contact</Link></a></li>
        </ul>
      )}
    </nav>
  );
}
