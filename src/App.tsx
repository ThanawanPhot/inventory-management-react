// src/App.tsx
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Products from "./pages/Products";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
        {/* Navigation Bar */}
        <nav className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-200 px-6 py-4 flex justify-between items-center">
          <Link to="/" className="text-xl font-black tracking-tighter hover:opacity-80 transition">
            📦 INVENTORY<span className="text-blue-600">PRO</span>
          </Link>
          <div className="flex gap-8 font-bold text-sm">
            <Link to="/" className="hover:text-blue-600 transition">DASHBOARD</Link>
            <Link to="/products" className="hover:text-blue-600 transition">PRODUCTS</Link>
          </div>
        </nav>

        {/* Page Content */}
        <main className="animate-in fade-in slide-in-from-bottom-4 duration-700">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;