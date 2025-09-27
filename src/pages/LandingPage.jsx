export default function LandingPage() {
  return (
    <div className="font-sans">
      {/* Navbar */}
      <nav className="bg-gray-800 p-4">
        <div className="container mx-auto flex flex-col md:flex-row justify-between items-center">
          <h1 className="text-white text-2xl font-bold">MyLogo</h1>
          <ul className="flex flex-col md:flex-row gap-4 mt-4 md:mt-0">
            <li><a href="#" className="text-gray-300 hover:text-white">Home</a></li>
            <li><a href="#" className="text-gray-300 hover:text-white">About</a></li>
            <li><a href="#" className="text-gray-300 hover:text-white">Services</a></li>
            <li><a href="#" className="text-gray-300 hover:text-white">Contact</a></li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gray-100 p-6">
        <div className="container mx-auto flex flex-col md:flex-row items-center gap-6">
          {/* Left Text */}
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-3xl md:text-5xl font-bold mb-4">Build with Tailwind</h1>
            <p className="text-gray-600 mb-6">Super fast, responsive, and modern design system for React.</p>
            <button className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700 transition">
              Get Started
            </button>
          </div>
          {/* Right Image */}
          <div className="flex-1">
            <img
              src="https://via.placeholder.com/400"
              alt="Hero"
              className="rounded shadow mx-auto"
            />
          </div>
        </div>
      </section>

      {/* 3 Column Features */}
      <section className="container mx-auto p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded shadow text-center">
          <h2 className="text-xl font-semibold mb-2">Fast</h2>
          <p className="text-gray-600">Tailwind helps you build UIs very quickly with utility classes.</p>
        </div>
        <div className="bg-white p-6 rounded shadow text-center">
          <h2 className="text-xl font-semibold mb-2">Responsive</h2>
          <p className="text-gray-600">Design once and it works on mobile, tablet, and desktop.</p>
        </div>
        <div className="bg-white p-6 rounded shadow text-center">
          <h2 className="text-xl font-semibold mb-2">Customizable</h2>
          <p className="text-gray-600">Easily extend Tailwind with your own colors, fonts, and themes.</p>
        </div>
      </section>
    </div>
  );
}

