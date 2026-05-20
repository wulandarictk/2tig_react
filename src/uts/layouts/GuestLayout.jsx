// Lokasi: src/uts/layouts/GuestLayout.jsx
import { Outlet, Link } from "react-router-dom";
import { FaConciergeBell } from "react-icons/fa";

export default function GuestLayout() {
  return (
    <div className="min-h-screen flex flex-col font-sans text-slate-800 bg-[#fffbf7] overflow-x-hidden">
      
      {/* --- HEADER / NAVBAR --- */}
      <nav className="bg-transparent py-6 px-8 max-w-7xl mx-auto w-full flex justify-between items-center absolute top-0 left-0 right-0 z-50">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="bg-orange-500 p-2 rounded-full text-white">
            <FaConciergeBell className="text-2xl" />
          </div>
          <h1 className="text-2xl font-black tracking-tight">SEDAP</h1>
        </div>
        
        {/* Menu Navigasi Tengah (Sesuai dengan gambar referensi QuickEat) */}
        <div className="hidden lg:flex space-x-8 text-slate-800 font-medium">
          <a href="#home" className="text-orange-500 border-b-2 border-orange-500 pb-1">Home</a>
          <a href="#how-it-works" className="hover:text-orange-500 transition pb-1">About Us</a>
          <a href="#products" className="hover:text-orange-500 transition pb-1">Restaurants</a>
          <a href="#testimonials" className="hover:text-orange-500 transition pb-1">Pages</a>
          <a href="#footer" className="hover:text-orange-500 transition pb-1">Contacts</a>
        </div>

        {/* Tombol Pesan Kanan */}
        <div className="hidden md:flex items-center space-x-4">
          <Link to="/login" className="px-6 py-3 bg-orange-500 text-white font-bold rounded-lg hover:bg-orange-600 transition shadow-md">
            ORDER NOW
          </Link>
        </div>
      </nav>

      {/* --- KONTEN HALAMAN GUEST --- */}
      <main className="flex-grow pt-24">
        <Outlet /> 
      </main>

      {/* --- FOOTER --- */}
      <footer id="footer" className="bg-[#2b2b2b] text-white pt-20 pb-10 px-8 mt-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 border-b border-slate-700 pb-12 mb-8">
          {/* Footer Col 1 */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="bg-orange-500 p-2 rounded-full text-white">
                <FaConciergeBell className="text-xl" />
              </div>
              <h2 className="text-2xl font-black tracking-tight">SEDAP</h2>
            </div>
            <h3 className="text-4xl font-bold leading-tight">
              Sajikan Menu <br /> Terbaik di Rumahmu
            </h3>
          </div>
          
          {/* Footer Col 2 */}
          <div>
            <h4 className="font-bold text-slate-400 mb-6 uppercase tracking-wider">Menu Tautan</h4>
            <ul className="space-y-4 font-medium">
              <li><a href="#home" className="hover:text-orange-500 transition">Home</a></li>
              <li><a href="#how-it-works" className="hover:text-orange-500 transition">About Us</a></li>
              <li><a href="#products" className="hover:text-orange-500 transition">Restaurants</a></li>
              <li><a href="#testimonials" className="hover:text-orange-500 transition">Pages</a></li>
            </ul>
          </div>
          
          {/* Footer Col 3 */}
          <div>
             <h4 className="font-bold text-slate-400 mb-6 uppercase tracking-wider">Contacts</h4>
             <ul className="space-y-4 font-medium text-slate-300">
               <li>Jl. Riau No. 123, Pekanbaru, Indonesia</li>
               <li className="pt-4 border-t border-slate-700">halo@sedap.com</li>
               <li>+62 812 3456 7890</li>
             </ul>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto text-center text-sm text-slate-500 font-medium">
          © 2026 Sedap App. All Rights Reserved.
        </div>
      </footer>
      
    </div>
  );
}