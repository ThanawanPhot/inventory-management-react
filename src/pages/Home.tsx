// src/pages/Home.tsx
import { useInventory } from "../hooks/useInventory";
import { Link } from "react-router-dom";

const Home = () => {
  const { products } = useInventory();

  const totalItems = products.length;
  const totalValue = products.reduce((sum, p) => sum + (p.price * p.quantity), 0);
  const outOfStockCount = products.filter(p => p.quantity === 0).length;

  return (
    <div className="p-8 max-w-4xl mx-auto animate-in fade-in duration-500">
      <h1 className="text-3xl font-bold mb-8 text-gray-800 text-center">Stock Overview</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="p-6 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition">
          <p className="text-sm text-gray-500 uppercase font-bold tracking-wider">รายการสินค้า</p>
          <p className="text-4xl font-black text-blue-600">{totalItems}</p>
        </div>
        
        <div className="p-6 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition">
          <p className="text-sm text-gray-500 uppercase font-bold tracking-wider">มูลค่าสต๊อกรวม</p>
          <p className="text-4xl font-black text-green-600">฿{totalValue.toLocaleString()}</p>
        </div>

        <div className="p-6 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition">
          <p className="text-sm text-gray-500 uppercase font-bold tracking-wider">สินค้าหมด</p>
          <p className="text-4xl font-black text-red-600">{outOfStockCount}</p>
        </div>
      </div>

      <div className="text-center">
        <Link to="/products" className="inline-block bg-blue-600 text-white px-10 py-4 rounded-xl font-bold hover:bg-blue-700 hover:-translate-y-1 transition-all active:scale-95 shadow-lg shadow-blue-200">
          จัดการสต๊อกสินค้า
        </Link>
      </div>
    </div>
  );
};

export default Home;