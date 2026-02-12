"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

export default function AdminPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [pass, setPass] = useState("");
  const [products, setProducts] = useState<any[]>([]);
  const [imgData, setImgData] = useState("");
  
  // Edit State
  const [editingId, setEditingId] = useState<number | null>(null);

  // Load products on mount
  useEffect(() => {
    const saved = localStorage.getItem("products");
    if (saved) {
      setProducts(JSON.parse(saved));
    }
  }, []);

  const handleLogin = (e: any) => {
    e.preventDefault();
    if (pass === "admin123") setIsLoggedIn(true);
    else alert("Ghalat Password!");
  };

  const handleFile = (e: any) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event: any) => {
        const img = new Image();
        img.src = event.target.result;
        img.onload = () => {
          const canvas = document.createElement("canvas");
          const ctx = canvas.getContext("2d");
          const maxWidth = 400; 
          const scale = maxWidth / img.width;
          canvas.width = maxWidth;
          canvas.height = img.height * scale;
          ctx?.drawImage(img, 0, 0, canvas.width, canvas.height);
          const compressed = canvas.toDataURL("image/jpeg", 0.7); 
          setImgData(compressed);
        };
      };
      reader.readAsDataURL(file);
    }
  };

  const saveProd = (e: any) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = fd.get("n") as string;
    const price = fd.get("p") as string;
    const cat = fd.get("c") as string;

    let updatedProducts;

    if (editingId) {
      // EDIT LOGIC
      updatedProducts = products.map((p) =>
        p.id === editingId 
          ? { ...p, name, price, cat, img: imgData || p.img } 
          : p
      );
      setEditingId(null);
      alert("Product Update Ho Gayi!");
    } else {
      // ADD LOGIC
      const newP = {
        id: Date.now(),
        name,
        price,
        cat,
        img: imgData,
      };
      updatedProducts = [...products, newP];
      alert("Product Add Ho Gayi!");
    }

    setProducts(updatedProducts);
    localStorage.setItem("products", JSON.stringify(updatedProducts));
    e.currentTarget.reset();
    setImgData("");
  };

  const startEdit = (p: any) => {
    setEditingId(p.id);
    setImgData(""); // Nayi image optional rakhte hain
    // Form fill karne ke liye hum window focus ya state use kar sakte hain
    // filhal simple scroll up karwa dete hain
    window.scrollTo({ top: 0, behavior: 'smooth' });
    alert("Upar Form Mein Details Change Karein!");
  };

  const deleteProd = (id: number) => {
    if(confirm("Kya aap delete karna chahte hain?")) {
      const filtered = products.filter(p => p.id !== id);
      setProducts(filtered);
      localStorage.setItem("products", JSON.stringify(filtered));
    }
  };

  if (!isLoggedIn) return (
    <div className="h-screen flex items-center justify-center bg-gray-100 p-4">
      <form onSubmit={handleLogin} className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-sm">
        <h2 className="text-2xl font-black text-center mb-6 text-blue-800">ADMIN LOGIN</h2>
        <input type="password" placeholder="Password (admin123)" className="border-2 border-gray-200 p-3 mb-4 block w-full rounded-xl focus:border-blue-500 outline-none" onChange={e => setPass(e.target.value)} />
        <button className="bg-blue-600 hover:bg-blue-700 text-white w-full py-3 rounded-xl font-bold transition">Login</button>
      </form>
    </div>
  );

  return (
    <div className="p-4 md:p-8 max-w-6xl mx-auto font-sans bg-white min-h-screen">
      <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-4">
        <div>
          <h1 className="text-3xl font-black text-gray-900 tracking-tighter">STORE <span className="text-blue-600">DASHBOARD</span></h1>
          <p className="text-gray-500 text-sm font-medium">Manage your Sargodha Premium products</p>
        </div>
        <Link href="/" className="bg-gray-100 hover:bg-gray-200 px-6 py-2 rounded-full text-sm font-bold transition flex items-center gap-2">
          ← Back to Shop
        </Link>
      </div>
      
      {/* FORM SECTION - For both Add and Edit */}
      <div className="bg-blue-50 p-6 rounded-3xl mb-12 border border-blue-100 shadow-inner">
        <h2 className="text-lg font-black mb-4 text-blue-900">
          {editingId ? "📝 EDIT PRODUCT" : "✨ ADD NEW PRODUCT"}
        </h2>
        <form onSubmit={saveProd} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <input name="n" placeholder="Product Name" className="p-3 border rounded-xl outline-none focus:ring-2 ring-blue-400" required />
          <input name="p" placeholder="Price (Rs.)" className="p-3 border rounded-xl outline-none focus:ring-2 ring-blue-400" required />
          <select name="c" className="p-3 border rounded-xl outline-none bg-white">
            <option>Ladies</option>
            <option>Gents</option>
            <option>Kids</option>
          </select>
          <div className="flex flex-col gap-1">
            <input type="file" onChange={handleFile} accept="image/*" className="text-xs mt-2" />
            <p className="text-[10px] text-blue-600 italic">Optional for Edit</p>
          </div>
          <button className={`${editingId ? 'bg-orange-500' : 'bg-blue-600'} text-white font-black p-3 rounded-xl md:col-span-2 lg:col-span-4 hover:opacity-90 transition shadow-lg`}>
            {editingId ? "UPDATE PRODUCT" : "UPLOAD TO STORE"}
          </button>
          {editingId && (
            <button type="button" onClick={() => setEditingId(null)} className="bg-gray-400 text-white p-2 rounded-xl md:col-span-2 lg:col-span-4">Cancel Edit</button>
          )}
        </form>
      </div>

      {/* PRODUCTS DISPLAY SECTION */}
      <h2 className="text-2xl font-black mb-6 border-b-4 border-blue-600 w-fit">INVENTORY</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.length === 0 && <p className="text-gray-400 italic">Koi products nahi hain...</p>}
        {products.map(p => (
          <div key={p.id} className="group bg-white border border-gray-100 rounded-2xl p-4 shadow-sm hover:shadow-md transition">
            <div className="relative h-40 w-full mb-3 rounded-xl overflow-hidden bg-gray-50">
               <img src={p.img} className="w-full h-full object-cover group-hover:scale-110 transition duration-500" alt={p.name} />
               <div className="absolute top-2 right-2 bg-blue-600 text-white text-[10px] font-bold px-2 py-1 rounded-lg shadow-md uppercase">
                 {p.cat}
               </div>
            </div>
            <h3 className="font-black text-gray-800 uppercase tracking-tighter truncate">{p.name}</h3>
            <p className="text-blue-700 font-bold mb-4">Rs. {p.price}</p>
            
            <div className="grid grid-cols-2 gap-2">
              <button onClick={() => startEdit(p)} className="bg-gray-100 hover:bg-blue-100 text-blue-700 text-xs font-black py-2 rounded-lg transition">EDIT</button>
              <button onClick={() => deleteProd(p.id)} className="bg-gray-100 hover:bg-red-100 text-red-600 text-xs font-black py-2 rounded-lg transition">DELETE</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}