"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

export default function Home() {
  const [prods, setProds] = useState<any[]>([]);
  const [cat, setCat] = useState("All");
  const [cart, setCart] = useState<number>(0);

  useEffect(() => {
    const saved = localStorage.getItem("products");
    const adminProducts = saved ? JSON.parse(saved) : [];
    setProds(adminProducts);
  }, []);

  const addToCart = () => setCart(prev => prev + 1);
  const getProdsByCat = (category: string) => prods.filter(p => p.cat === category);

  return (
    <div className="bg-gray-50 min-h-screen font-sans scroll-smooth">
      {/* Top bar */}
      <div className="bg-blue-800 text-white py-2 text-center text-[10px] font-black tracking-widest uppercase">
        🚀 FAST DELIVERY IN SARGODHA | QUALITY GUARANTEED
      </div>

      {/* Navbar */}
      <header className="bg-white/70 backdrop-blur-xl p-3 sticky top-0 z-[100] border-b border-blue-100 shadow-lg">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-2">
          <div className="flex items-center space-x-3 group cursor-pointer">
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-cyan-400 rounded-full blur opacity-40 group-hover:opacity-100 animate-spin duration-1000"></div>
              <div className="relative bg-blue-700 w-10 h-10 rounded-lg flex items-center justify-center text-white font-black text-xl shadow-inner transform transition-transform duration-1000 group-hover:rotate-[360deg]">A</div>
            </div>
            <div className="flex flex-col">
              <h1 className="text-xl md:text-2xl font-black italic tracking-tighter text-blue-800 leading-none">ALI <span className="text-gray-900">STORE</span></h1>
              <span className="text-[8px] font-bold tracking-[0.2em] text-blue-500 uppercase">Sargodha Premium</span>
            </div>
          </div>
          <nav className="hidden lg:flex items-center bg-gray-100/80 p-1 rounded-2xl border border-gray-200 shadow-inner">
            {["All", "Ladies", "Gents", "Kids"].map((item) => (
              <button key={item} onClick={() => setCat(item)} className={`px-6 py-2 rounded-xl text-[11px] font-black transition-all duration-300 relative group overflow-hidden ${cat === item ? "bg-blue-600 text-white shadow-md scale-105" : "text-gray-500 hover:text-blue-700"}`}>
                <span className="relative z-10 uppercase tracking-widest">{item}</span>
              </button>
            ))}
          </nav>
          <div className="flex items-center space-x-3 md:space-x-5">
            <div className="relative cursor-pointer group p-2">
              <span className="absolute top-0 right-0 bg-red-600 text-white text-[9px] w-5 h-5 flex items-center justify-center rounded-full font-bold border-2 border-white animate-bounce">{cart}</span>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
            </div>
            <Link href="/admin" className="bg-gray-900 text-white px-5 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest">Admin</Link>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto pb-20">
        {/* LADIES SECTION */}
        {(cat === "All" || cat === "Ladies") && (
          <SectionWrapper title="LADIES" img="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1000&q=80" color="from-pink-600" tag="Elegance">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {[
                { n: "Silk Suit", p: "5500", i: "https://images.unsplash.com/photo-1585073199198-5e27e28420e6?auto=format&fit=crop&w=500&q=80" },
                { n: "Printed Kurti", p: "2800", i: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=500&q=80" },
                { n: "Party Frock", p: "8500", i: "https://images.unsplash.com/photo-1568306302830-22f306282093?auto=format&fit=crop&w=500&q=80" },
                { n: "Lawn 3pc", p: "4200", i: "https://images.unsplash.com/photo-1621184414184-0155f0ce6ef3?auto=format&fit=crop&w=500&q=80" },
                { n: "Designer Shawl", p: "1500", i: "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?auto=format&fit=crop&w=500&q=80" },
                { n: "Winter Wrap", p: "3500", i: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=500&q=80" }
              ].map((item, idx) => (
                <ProductCard key={idx} name={item.n} price={item.p} img={item.i} onAdd={addToCart} themeColor="hover:bg-pink-600" />
              ))}
              {getProdsByCat("Ladies").map((p, i) => <ProductCard key={i} name={p.name} price={p.price} img={p.img} onAdd={addToCart} themeColor="hover:bg-pink-600" />)}
            </div>
          </SectionWrapper>
        )}

        {/* GENTS SECTION */}
        {(cat === "All" || cat === "Gents") && (
          <SectionWrapper title="GENTS" img="https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?auto=format&fit=crop&w=1000&q=80" color="from-blue-900" tag="Style">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {[
                { n: "Cotton Kurta", p: "3200", i: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=500&q=80" },
                { n: "Formal Shirt", p: "2500", i: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=500&q=80" },
                { n: "Denim Shirt", p: "2900", i: "https://images.unsplash.com/photo-1588359348347-9bc6cbb6cf97?auto=format&fit=crop&w=500&q=80" },
                { n: "Waistcoat", p: "4500", i: "https://images.unsplash.com/photo-1617130608977-063e2c6e6d2b?auto=format&fit=crop&w=500&q=80" },
                { n: "Polo Tee", p: "1800", i: "https://images.unsplash.com/photo-1581655353564-df123a1eb820?auto=format&fit=crop&w=500&q=80" },
                { n: "Shalwar Kameez", p: "5000", i: "https://images.unsplash.com/photo-1627580314013-1002324f15dc?auto=format&fit=crop&w=500&q=80" }
              ].map((item, idx) => (
                <ProductCard key={idx} name={item.n} price={item.p} img={item.i} onAdd={addToCart} themeColor="hover:bg-blue-800" />
              ))}
              {getProdsByCat("Gents").map((p, i) => <ProductCard key={i} name={p.name} price={p.price} img={p.img} onAdd={addToCart} themeColor="hover:bg-blue-800" />)}
            </div>
          </SectionWrapper>
        )}

        {/* KIDS SECTION */}
        {(cat === "All" || cat === "Kids") && (
          <SectionWrapper title="KIDS" img="https://images.unsplash.com/photo-1514090458221-65bb69cf63e6?auto=format&fit=crop&w=1000&q=80" color="from-yellow-600" tag="Comfort">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {[
                { n: "Floral Dress", p: "2200", i: "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&w=500&q=80" },
                { n: "Shorts Set", p: "1500", i: "https://images.unsplash.com/photo-1519457431-75514b72306b?auto=format&fit=crop&w=500&q=80" },
                { n: "Baby Onesie", p: "1200", i: "https://images.unsplash.com/photo-1522771935876-249711cdca02?auto=format&fit=crop&w=500&q=80" },
                { n: "Party Suit", p: "3800", i: "https://images.unsplash.com/photo-1503919919749-646740623b11?auto=format&fit=crop&w=500&q=80" },
                { n: "Graphic Hoodie", p: "2500", i: "https://images.unsplash.com/photo-1556950961-8c0119c7f281?auto=format&fit=crop&w=500&q=80" },
                { n: "Denim Overalls", p: "2100", i: "https://images.unsplash.com/photo-1519239495442-f85f8475ad94?auto=format&fit=crop&w=500&q=80" }
              ].map((item, idx) => (
                <ProductCard key={idx} name={item.n} price={item.p} img={item.i} onAdd={addToCart} themeColor="hover:bg-yellow-600" />
              ))}
              {getProdsByCat("Kids").map((p, i) => <ProductCard key={i} name={p.name} price={p.price} img={p.img} onAdd={addToCart} themeColor="hover:bg-yellow-600" />)}
            </div>
          </SectionWrapper>
        )}
      </main>
    </div>
  );
}

// --- REUSABLE COMPONENTS (FIXED) ---

function SectionWrapper({ title, img, color, tag, children }: any) {
  return (
    <div className="mt-12 px-4">
      <div className="relative h-64 md:h-80 w-full rounded-[2rem] overflow-hidden mb-8 shadow-xl border-4 border-white">
        <img 
          src={img} 
          className="absolute inset-0 w-full h-full object-cover" 
          alt={title}
        />
        <div className={`absolute inset-0 bg-gradient-to-r ${color}/70 to-transparent flex items-center p-8`}>
          <div className="text-white relative z-10">
            <span className="text-[10px] font-black tracking-widest bg-white/20 px-2 py-1 rounded mb-2 block w-fit uppercase">{tag}</span>
            <h2 className="text-5xl font-black italic uppercase">{title}</h2>
          </div>
        </div>
      </div>
      {children}
    </div>
  );
}

function ProductCard({ name, price, img, onAdd, themeColor }: any) {
  return (
    <div className="group bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col hover:shadow-xl transition-all duration-300 overflow-hidden">
      <div className="h-48 w-full relative overflow-hidden bg-gray-200">
        <img 
          src={img} 
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition duration-500" 
          alt={name}
          // Error fallback: Agar image load na ho to ye color dikhaye ga
          onError={(e: any) => { e.target.style.display = 'none'; }} 
        />
      </div>
      <div className="p-3 flex flex-col flex-grow">
        <h3 className="text-[11px] font-bold text-gray-800 line-clamp-1 mb-1 uppercase tracking-tighter">{name}</h3>
        <p className="text-blue-700 font-black text-sm mb-3">Rs. {price}</p>
        <button onClick={onAdd} className={`mt-auto w-full bg-gray-900 text-white py-2 rounded-xl text-[10px] font-black uppercase transition duration-300 shadow-md ${themeColor}`}>
          Add to Cart
        </button>
      </div>
    </div>
  );
}