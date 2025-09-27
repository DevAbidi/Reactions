import { useState } from "react";
import { Menu, X } from "lucide-react"; // icons
import { Link } from "react-router-dom";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Blog", path: "/blog" },
  { name: "Contact", path: "/contact" },
  {
    name: "Tools",
    submenu: [
      { name: "Todo", path: "/todo" },
      { name: "Weather", path: "/weather" },
      { name: "Click Counter", path: "/click" },
      { name: "Text Manipulator", path: "/text-manipulator" },
      { name: "BMI Calculator", path: "/bmi" },
      { name: "Password Generator", path: "/pass" },
      { name: "Expense Calculator", path: "/expense" },
      { name: "Unit Converter", path: "/units" },
      { name: "QR Code Generator", path: "/qrgenerator" },
            { name: "Loan Calculator", path: "/LoanCalculator" },

                           { name: "CSS Helper", path: "/csshelper" },




    ],
  },
];

  return (
    <nav className="bg-gray-900 p-4 sticky top-0 z-50 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        {/* Logo */}
        <h1 className="text-white text-2xl font-bold">MyLogo</h1>

        {/* Desktop Menu */}
      <ul className="hidden md:flex gap-6 text-gray-300 font-medium relative">
  {navLinks.map((link) =>
    link.submenu ? (
      <li key={link.name} className="group relative">
        <span className="hover:text-white cursor-pointer">
          {link.name}
        </span>
        <ul className="absolute hidden group-hover:block bg-gray-800 text-gray-300 mt-2 rounded-lg shadow-lg p-2 w-48">
          {link.submenu.map((sublink) => (
            <li key={sublink.path}>
              <Link
                to={sublink.path}
                className="block px-4 py-2 hover:bg-gray-700 hover:text-white rounded"
              >
                {sublink.name}
              </Link>
            </li>
          ))}
        </ul>
      </li>
    ) : (
      <li key={link.path}>
        <Link
          to={link.path}
          className="hover:text-white transition-colors duration-200"
        >
          {link.name}
        </Link>
      </li>
    )
  )}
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
  <ul className="flex flex-col gap-4 mt-4 md:hidden text-gray-300 font-medium bg-gray-800 p-4 rounded-lg">
    {navLinks.map((link) =>
      link.submenu ? (
        <li key={link.name}>
          <span className="block font-semibold">{link.name}</span>
          <ul className="ml-4 mt-2 space-y-2">
            {link.submenu.map((sublink) => (
              <li key={sublink.path}>
                <Link
                  to={sublink.path}
                  className="block hover:text-white transition-colors duration-200"
                  onClick={() => setIsOpen(false)}
                >
                  {sublink.name}
                </Link>
              </li>
            ))}
          </ul>
        </li>
      ) : (
        <li key={link.path}>
          <Link
            to={link.path}
            className="block hover:text-white transition-colors duration-200"
            onClick={() => setIsOpen(false)}
          >
            {link.name}
          </Link>
        </li>
      )
    )}
  </ul>
)}

    </nav>
  );
}
