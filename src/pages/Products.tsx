// src/pages/Products.tsx
import { useState } from "react";
import { useInventory } from "../hooks/useInventory";
import { Link } from "react-router-dom";

const Products = () => {
  const { products, addProduct, updateQuantity, deleteProduct } = useInventory();
  const [searchTerm, setSearchTerm] = useState("");
  
  const [newName, setNewName] = useState("");
  const [newPrice, setNewPrice] = useState("");
  const [newQty, setNewQty] = useState("");

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newPrice || !newQty) return;
    addProduct(newName, Number(newPrice), Number(newQty));
    setNewName(""); setNewPrice(""); setNewQty("");
  };

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold">Inventory Management</h1>
        <Link to="/" className="text-blue-600 hover:underline">← กลับหน้า Dashboard</Link>
      </div>

      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm mb-8 grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
        <div>
          <label className="block text-xs font-bold text-gray-500 mb-1 uppercase">ชื่อสินค้า</label>
          <input type="text" value={newName} onChange={(e)=>setNewName(e.target.value)} className="w-full border-gray-300 border p-2.5 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" placeholder="เช่น มาม่า" required />
        </div>
        <div>
          <label className="block text-xs font-bold text-gray-500 mb-1 uppercase">ราคา (บาท)</label>
          <input type="number" value={newPrice} onChange={(e)=>setNewPrice(e.target.value)} className="w-full border-gray-300 border p-2.5 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" placeholder="0.00" required />
        </div>
        <div>
          <label className="block text-xs font-bold text-gray-500 mb-1 uppercase">จำนวน</label>
          <input type="number" value={newQty} onChange={(e)=>setNewQty(e.target.value)} className="w-full border-gray-300 border p-2.5 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" placeholder="0" required />
        </div>
        <button className="bg-black text-white p-3 rounded-xl font-bold hover:bg-gray-800 transition active:scale-95">เพิ่มเข้าสต๊อก</button>
      </form>

      <div className="mb-6">
        <input 
          type="text" 
          placeholder="🔍 ค้นหาชื่อสินค้า..." 
          className="w-full md:w-1/2 border border-gray-300 p-3 rounded-2xl shadow-sm focus:ring-2 focus:ring-blue-500 outline-none"
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredProducts.map(p => (
          <div key={p.id} className={`p-5 rounded-2xl border transition-all duration-300 ${p.quantity === 0 ? 'bg-red-50 border-red-200 scale-[0.98]' : 'bg-white border-gray-200 hover:shadow-md'}`}>
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="font-bold text-lg text-gray-800">{p.name}</h3>
                <p className="text-sm text-gray-500">ราคาชิ้นละ ฿{p.price.toLocaleString()}</p>
              </div>
              {p.quantity === 0 && <span className="bg-red-600 text-white text-[10px] px-2 py-1 rounded-full font-black uppercase">Out of Stock</span>}
            </div>
            
            <div className="flex items-center justify-between mt-6">
              <div className="flex items-center gap-3 bg-gray-100 p-1 rounded-xl">
                <button onClick={() => updateQuantity(p.id, -1)} className="w-8 h-8 flex items-center justify-center bg-white rounded-lg shadow-sm hover:bg-red-50 hover:text-red-600 transition">-</button>
                <span className="font-bold w-8 text-center">{p.quantity}</span>
                <button onClick={() => updateQuantity(p.id, 1)} className="w-8 h-8 flex items-center justify-center bg-white rounded-lg shadow-sm hover:bg-green-50 hover:text-green-600 transition">+</button>
              </div>
              <button onClick={() => deleteProduct(p.id)} className="text-gray-400 hover:text-red-600 transition text-sm font-bold">ลบทิ้ง</button>
            </div>
          </div>
        ))}
      </div>
      
      {filteredProducts.length === 0 && (
        <div className="text-center py-20 text-gray-400 font-medium">ไม่พบรายการสินค้าที่คุณค้นหา</div>
      )}
    </div>
  );
};

export default Products;