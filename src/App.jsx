import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import './App.css';
import './Style.css';
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import BlogArchive from "./pages/BlogArchive";
import BlogDetails from "./pages/BlogDetails";
import useGsapCleanup from "./hooks/useGsapCleanup";
import TodoApp from "./Pages/TodoApp";
import WeatherApp from "./Pages/WeatherApp";
import ClickCounterApp from "./Pages/ClickCounterApp";
import TextManipulator from "./pages/TextManipulator";
import BMICalculator from "./pages/BMICalculator";
import PasswordGenerator from "./pages/PasswordGenerator";
import ExpenseTracker from "./pages/ExpenseTracker";
import UnitConverter from "./pages/UnitConverter";
import QRCodeGenerator from "./pages/QRCodeGenerator";
import LoanCalculator from "./pages/LoanCalculator";
import CSSHelper from "./pages/TextToSpeech";

function App() {
  useGsapCleanup();

  return (
    <Router>
      <Header />
      <main className="min-h-screen">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/blog" element={<BlogArchive />} />
          <Route path="/blog/:id" element={<BlogDetails />} />
            <Route path="/todo" element={<TodoApp />} />
         <Route path="/weather" element={<WeatherApp />} />
          <Route path="/click" element={<ClickCounterApp />} />
           <Route path="/text-manipulator" element={<TextManipulator />} />
           <Route path="/bmi" element={<BMICalculator />} />
           <Route path="/pass" element={<PasswordGenerator />} />
           <Route path="/expense" element={<ExpenseTracker />} />
            <Route path="/units" element={<UnitConverter />} />
            <Route path="/qrgenerator" element={<QRCodeGenerator />} />
            <Route path="/LoanCalculator" element={<LoanCalculator />} /> 
                        <Route path="/csshelper" element={<CSSHelper />} /> 



            



           

           
        </Routes>

      </main>
      <Footer />
    </Router>
  );
}

export default App;
