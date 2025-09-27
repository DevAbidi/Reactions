import { Link } from "react-router-dom";

function Footer() {
  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Blog", path: "/blog" },
    { name: "Contact", path: "/contact" },
    { name: "Todo List", path: "/todo" },
    { name: "Weather", path: "/weather" },
    { name: "Click Counter", path: "/click" },
  ];

  return (
    <footer className="bg-gray-900 text-gray-300 py-6 mt-10">
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Logo / Title */}
        <h2 className="text-xl font-bold text-white">MyReactSite</h2>

        {/* Navigation */}
        <nav className="flex gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className="hover:text-white transition-colors duration-200"
            >
              {link.name}
            </Link>
          ))}
        </nav>
      </div>

      {/* Bottom line */}
      <div className="text-center text-sm text-gray-500 mt-4 border-t border-gray-700 pt-3">
        © {new Date().getFullYear()} MyReactSite. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
