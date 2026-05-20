// Lokasi: src/uts/pages/Guest.jsx
import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

// --- DATA JSON ---
const topProducts = [
  { id: 1, name: "Burger Beef Sedap", category1: "Cepat Saji", category2: "Daging", desc: "Nikmati burger daging sapi premium dengan saus rahasia khas Sedap. Disajikan hangat dengan kentang goreng.", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=200&h=200&fit=crop" },
  { id: 2, name: "Nasi Goreng Spesial", category1: "Nusantara", category2: "Pedas", desc: "Nasi goreng dengan bumbu rempah pilihan, dilengkapi telur mata sapi, ayam suwir, dan kerupuk renyah.", image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=200&h=200&fit=crop" },
  { id: 3, name: "Ayam Bakar Madu", category1: "Nusantara", category2: "Manis", desc: "Ayam bakar pilihan yang dilumuri madu asli, dibakar perlahan hingga meresap sempurna ke dalam daging.", image: "https://images.unsplash.com/photo-1598514982205-f36b96d1e8d4?w=200&h=200&fit=crop" },
  { id: 4, name: "Mie Goreng Sedap", category1: "Mie", category2: "Seafood", desc: "Mie goreng kenyal dengan udang, cumi, dan sayuran segar, dimasak dengan wok hei yang sempurna.", image: "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=200&h=200&fit=crop" }
];

const testimonialsData = [
  { id: 1, name: "Arta Lita", role: "Pelanggan Setia", text: "Aplikasi Sedap sangat membantu! Proses pesannya super cepat dan makanannya selalu datang dalam keadaan hangat. Pilihan menunya juga sangat beragam." }
];

export default function Guest() {
  
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <div className="w-full font-sans">
      
      {/* 1. HERO SECTION */}
      <section id="home" className="max-w-7xl mx-auto px-8 py-16 flex flex-col-reverse md:flex-row items-center gap-12 relative">
        {/* Latar Belakang Gradien Halus */}
        <div className="absolute top-0 right-0 w-2/3 h-[600px] bg-gradient-to-l from-orange-50 to-transparent -z-10 rounded-full blur-3xl"></div>
        
        {/* Kiri: Teks */}
        <div className="md:w-1/2 space-y-8" data-aos="fade-right">
          <h1 className="text-6xl md:text-7xl font-extrabold text-slate-800 leading-[1.1]">
            Menu Restoran <br /> Terbaik di <br /> Rumahmu
          </h1>
          <p className="text-lg text-slate-500 font-medium max-w-md">
            Pesan menu favorit dari restoran terbaik kami. Cepat, mudah, dan langsung diantar ke depan pintumu.
          </p>
          
          {/* Input Pilih Menu & Tombol (Gaya QuickEat) */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <select className="px-6 py-4 bg-white border border-slate-200 rounded-lg text-slate-500 font-medium shadow-sm outline-none w-full sm:w-auto flex-grow appearance-none cursor-pointer">
              <option>Pilih Menu Favoritmu...</option>
              <option>Burger Beef Sedap</option>
              <option>Nasi Goreng Spesial</option>
            </select>
            <button className="px-8 py-4 bg-orange-500 text-white font-bold rounded-lg shadow-md hover:bg-orange-600 transition whitespace-nowrap">
              PESAN SEKARANG
            </button>
          </div>
        </div>
        
        {/* Kanan: Gambar Hero Kurir (Gaya QuickEat Rounded Square) */}
        <div className="md:w-1/2 relative flex justify-center" data-aos="fade-left">
           {/* Blob Oranye Belakang */}
           <div className="absolute inset-0 bg-orange-500 rounded-[60px] rounded-tl-[120px] rounded-br-[120px] transform rotate-3 scale-95 -z-10"></div>
           
           {/* Gambar Kurir/Makanan */}
           <img 
             src="https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=800&auto=format&fit=crop" 
             alt="Delivery Sedap" 
             className="rounded-[60px] rounded-tl-[120px] rounded-br-[120px] object-cover w-full max-w-[450px] h-[550px] shadow-2xl border-4 border-white"
           />
           
           {/* Floating Badge 1 */}
           <div className="absolute top-20 -right-8 bg-white p-4 rounded-xl shadow-xl flex items-center gap-4 animate-bounce" style={{ animationDuration: '4s' }}>
              <div className="w-4 h-4 bg-orange-500 rounded-full"></div>
              <div>
                <p className="font-extrabold text-slate-800">12 Restoran</p>
                <p className="text-xs text-slate-500 font-medium">di Kotamu</p>
              </div>
           </div>

           {/* Floating Badge 2 */}
           <div className="absolute bottom-16 -left-8 bg-white p-4 rounded-xl shadow-xl flex gap-4 max-w-[200px]">
              <img src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=50&h=50&fit=crop" className="w-12 h-12 rounded-lg object-cover" alt="burger"/>
              <div>
                <p className="text-[10px] text-slate-400 font-bold uppercase">Menu Terlaris</p>
                <p className="font-extrabold text-slate-800 text-sm leading-tight">Burger Beef</p>
              </div>
           </div>
        </div>
      </section>

      {/* 2. HOW IT WORKS */}
      <section id="how-it-works" className="max-w-7xl mx-auto px-8 py-24 text-center">
        <h2 className="text-4xl font-extrabold text-slate-800 mb-4" data-aos="fade-up">Cara Kerjanya</h2>
        <p className="text-slate-500 font-medium max-w-2xl mx-auto mb-16" data-aos="fade-up" data-aos-delay="100">
          Proses pemesanan sangat mudah dan cepat. Ikuti tiga langkah sederhana di bawah ini untuk menikmati hidanganmu.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            { num: "01", title: "Pilih Menu", desc: "Pilih menu lezat dari daftar hidangan terbaik yang tersedia di aplikasi Sedap." },
            { num: "02", title: "Lakukan Pembayaran", desc: "Selesaikan pembayaran dengan berbagai metode aman yang kami sediakan." },
            { num: "03", title: "Tunggu Pesanan", desc: "Kurir kami akan segera mengantarkan pesanan hangat langsung ke tanganmu." }
          ].map((step, idx) => (
            <div key={idx} className="flex flex-col items-center text-center" data-aos="fade-up" data-aos-delay={idx * 150}>
              <div className="w-48 h-32 bg-slate-100 rounded-2xl mb-6 flex items-center justify-center text-slate-300">
                <span className="text-5xl">📱</span> {/* Placeholder Ilustrasi */}
              </div>
              <h3 className="text-2xl font-bold text-slate-800 mb-3 flex items-center gap-2">
                <span className="text-slate-300 text-3xl font-black">{step.num}</span> {step.title}
              </h3>
              <p className="text-slate-500 font-medium">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. TOP PRODUCTS (12 Best Restaurants UI Grid) */}
      <section id="products" className="bg-[#fffbf7] py-24">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-left mb-12 max-w-md" data-aos="fade-right">
            <h2 className="text-4xl font-extrabold text-slate-800 mb-4 leading-tight">Menu Terpopuler di Sedap</h2>
            <p className="text-slate-500 font-medium">Jelajahi hidangan yang paling disukai oleh pelanggan setia kami setiap harinya.</p>
          </div>
          
          {/* Grid 2 Kolom ala QuickEat */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {topProducts.map((item, idx) => (
              <div key={item.id} className="bg-white p-6 md:p-8 rounded-[30px] shadow-sm border border-slate-100 flex flex-col sm:flex-row gap-6 hover:shadow-lg transition" data-aos="fade-up" data-aos-delay={idx * 100}>
                {/* Gambar Kiri */}
                <img src={item.image} alt={item.name} className="w-24 h-24 sm:w-32 sm:h-32 rounded-2xl object-cover bg-slate-100 flex-shrink-0" />
                {/* Konten Kanan */}
                <div>
                  <h3 className="text-2xl font-extrabold text-slate-800 mb-3">{item.name}</h3>
                  <div className="flex gap-2 mb-4">
                    <span className="px-3 py-1 border border-orange-200 text-orange-500 rounded-full text-xs font-bold">{item.category1}</span>
                    <span className="px-3 py-1 border border-orange-200 text-orange-500 rounded-full text-xs font-bold">{item.category2}</span>
                  </div>
                  <p className="text-slate-500 text-sm font-medium leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-12 text-center" data-aos="fade-up">
            <button className="px-8 py-3 border-2 border-orange-500 text-orange-500 font-bold rounded-lg hover:bg-orange-500 hover:text-white transition uppercase text-sm">
              Lihat Semua
            </button>
          </div>
        </div>
      </section>

      {/* 4. MID BANNER */}
      <section className="max-w-7xl mx-auto px-8 py-24 flex flex-col md:flex-row items-center gap-12">
         <div className="md:w-1/2 relative" data-aos="zoom-in">
            {/* Orange Triangle Blob */}
            <div className="absolute inset-0 bg-orange-500 rounded-[100px] rounded-br-[200px] transform -rotate-12 scale-90 -z-10"></div>
            <img src="https://images.unsplash.com/photo-1484723091791-c0e7e53c979a?q=80&w=800&auto=format&fit=crop" alt="Food Delivery" className="rounded-[40px] shadow-2xl object-cover w-full h-[400px]" />
         </div>
         <div className="md:w-1/2 space-y-6" data-aos="fade-left">
            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-800 leading-tight">
              Makanan dari <br /> restoran favoritmu <br /> ke mejamu
            </h2>
            <p className="text-lg text-slate-500 font-medium">
              Aplikasi Sedap memastikan setiap pesanan ditangani dengan hati-hati dan diantar tepat waktu agar kamu bisa makan enak tanpa repot.
            </p>
            <button className="px-8 py-4 bg-orange-500 text-white font-bold rounded-lg shadow-md hover:bg-orange-600 transition mt-4">
              PESAN SEKARANG
            </button>
         </div>
      </section>

      {/* 5. STATS & TESTIMONIALS */}
      <section id="testimonials" className="max-w-7xl mx-auto px-8 py-24">
        {/* Baris Statistik */}
        <div className="flex flex-col lg:flex-row items-center gap-12 mb-24">
          <h2 className="text-4xl font-extrabold text-slate-800 lg:w-1/3 leading-tight" data-aos="fade-right">
            Layanan <br /> terbukti lezat.
          </h2>
          <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
            {[
              { num: "976", label: "Pelanggan Puas" },
              { num: "12", label: "Restoran Terbaik" },
              { num: "1K+", label: "Pesanan Diantar" }
            ].map((stat, idx) => (
              <div key={idx} className="bg-white p-8 rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.05)] text-center flex flex-col justify-center items-center h-32" data-aos="fade-up" data-aos-delay={idx * 150}>
                 <h3 className="text-4xl font-black text-orange-500 mb-1">{stat.num}</h3>
                 <p className="text-slate-500 font-semibold text-sm leading-tight">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Baris Ulasan (JSON + Avatar API) */}
        <div className="flex flex-col md:flex-row items-center gap-16">
           <div className="md:w-1/2" data-aos="fade-right">
              <h2 className="text-4xl font-extrabold text-slate-800 mb-8">Apa kata pelanggan tentang kami</h2>
              {testimonialsData.map((testi) => (
                <div key={testi.id}>
                  <p className="text-xl text-slate-500 font-medium italic mb-8 leading-relaxed">
                    "{testi.text}"
                  </p>
                  <div className="flex items-center gap-4">
                    <img 
                      src={`https://avatar-placeholder.iran.liara.run/public/girl?username=${testi.name}`} 
                      alt={testi.name} 
                      className="w-16 h-16 rounded-full border border-slate-200"
                    />
                    <div>
                      <h4 className="font-bold text-slate-800">{testi.name}</h4>
                      <p className="text-slate-500 text-sm">{testi.role}</p>
                    </div>
                  </div>
                </div>
              ))}
           </div>
           
           {/* Gambar Kanan dengan Offset Border Oranye */}
           <div className="md:w-1/2 relative" data-aos="zoom-in">
              <div className="absolute inset-0 border-4 border-orange-500 rounded-[60px] transform translate-x-6 translate-y-6 -z-10"></div>
              <img src="https://images.unsplash.com/photo-1516321497487-e288fb19713f?q=80&w=800&auto=format&fit=crop" alt="Customer" className="rounded-[60px] w-full h-[450px] object-cover bg-white" />
           </div>
        </div>
      </section>

      {/* 6. JOIN PARTNERSHIP */}
      <section className="bg-[#2b2b2b] py-24 text-center mt-12">
        <h2 className="text-4xl font-extrabold text-white mb-16" data-aos="fade-up">Ingin Bergabung Menjadi Mitra?</h2>
        <div className="max-w-5xl mx-auto px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Join Courier */}
          <div className="relative rounded-[30px] overflow-hidden group h-80" data-aos="fade-right">
            <div className="absolute inset-2 border-2 border-orange-500 rounded-[24px] z-20 pointer-events-none transition-transform group-hover:scale-95"></div>
            <img src="https://images.unsplash.com/photo-1617469165786-8007eda3caa7?q=80&w=800&auto=format&fit=crop" className="absolute inset-0 w-full h-full object-cover opacity-60" alt="Courier" />
            <div className="absolute inset-0 bg-black bg-opacity-40"></div>
            <div className="relative z-10 flex flex-col h-full justify-end p-10 text-left">
              <h3 className="text-3xl font-extrabold text-white mb-4">Gabung Kurir</h3>
              <div>
                <button className="px-6 py-2 bg-orange-500 text-white font-bold rounded-md hover:bg-orange-600 transition uppercase text-sm tracking-wide">
                  Pelajari
                </button>
              </div>
            </div>
          </div>

          {/* Join Merchant */}
          <div className="relative rounded-[30px] overflow-hidden group h-80" data-aos="fade-left">
            <div className="absolute inset-2 border-2 border-orange-500 rounded-[24px] z-20 pointer-events-none transition-transform group-hover:scale-95"></div>
            <img src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=800&auto=format&fit=crop" className="absolute inset-0 w-full h-full object-cover opacity-60" alt="Merchant" />
            <div className="absolute inset-0 bg-black bg-opacity-40"></div>
            <div className="relative z-10 flex flex-col h-full justify-end p-10 text-left">
              <h3 className="text-3xl font-extrabold text-white mb-4">Gabung Restoran</h3>
              <div>
                <button className="px-6 py-2 bg-orange-500 text-white font-bold rounded-md hover:bg-orange-600 transition uppercase text-sm tracking-wide">
                  Pelajari
                </button>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 7. SUBSCRIBE SECTION */}
      <section className="max-w-7xl mx-auto px-8 py-24 flex flex-col md:flex-row items-center gap-12">
        <div className="md:w-1/2 flex justify-center" data-aos="fade-right">
           <div className="w-80 h-80 bg-slate-100 rounded-full flex items-center justify-center text-8xl">
              🔔
           </div>
        </div>
        <div className="md:w-1/2 space-y-6" data-aos="fade-left">
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-800 leading-tight">
            Dapatkan promo menu <br /> dari restoran favoritmu <br /> setiap hari
          </h2>
          <div className="flex bg-white rounded-lg shadow-lg overflow-hidden max-w-md border border-slate-100 p-2">
            <input type="email" placeholder="Masukkan alamat email" className="w-full px-4 py-3 outline-none text-slate-600 font-medium" />
            <button className="px-8 py-3 bg-orange-500 text-white font-bold rounded-md hover:bg-orange-600 transition uppercase text-sm">
              LANGGANAN
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}