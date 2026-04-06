import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Top Navigation Bar from Locofy Figma Export */}
      <nav className="w-full flex justify-center sticky top-0 z-50 bg-[#F8FAFC]/70 backdrop-blur-[24px] border-b border-gray-100 shadow-[0_1px_2px_0_rgba(30,58,138,0.05)]">
        <div className="w-full max-w-[1280px] flex items-center justify-between px-8 py-4 min-h-[103px]">
          {/* Logo */}
          <div>
            <h1 className="text-[#1E40AF] text-[24px] font-bold font-['Plus_Jakarta_Sans'] tracking-[-0.6px]">
              PILAR
            </h1>
          </div>
          
          {/* Action Buttons */}
          <div className="flex items-center gap-4">
             {/* Bell Icon */}
             <button className="p-2 rounded-full hover:bg-gray-200/50 transition">
                <svg width="16" height="20" viewBox="0 0 16 20" fill="none" stroke="#64748B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                   <path d="M14 14V8c0-3.3-2.7-6-6-6S2 4.7 2 8v6l-2 2v1h16v-1l-2-2zM8 19a2 2 0 002-2H6a2 2 0 002 2z"/>
                </svg>
             </button>
             
             {/* Info Icon */}
             <button className="p-2 rounded-full hover:bg-gray-200/50 transition">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="#64748B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                   <circle cx="10" cy="10" r="9"/><path d="M10 14v-4M10 6h.01"/>
                </svg>
             </button>

             {/* Masuk Button */}
             <Link href="/login">
               <div className="bg-[#004778] hover:bg-[#00385F] transition w-[58px] h-[27px] rounded-[10px] flex items-center justify-center cursor-pointer">
                  <span className="text-white text-[12px] font-bold font-['Plus_Jakarta_Sans'] leading-[36px]">Masuk</span>
               </div>
             </Link>
          </div>
        </div>
      </nav>

      {/* Main Hero Section */}
      <div className="flex-1 flex flex-col items-center justify-center text-center p-4 pt-20 pb-32 relative">
        <div className="absolute inset-0 bg-[#004778]/5 z-0" />
        
        <div className="relative z-10">
           <div className="bg-white/60 p-2 rounded-full inline-flex mb-4 border border-blue-100 shadow-sm">
              <span className="text-sm font-semibold text-blue-800 px-4 py-1">Sistem Terpadu Pantai & Pesisir</span>
           </div>
           
           <h1 className="text-6xl max-w-4xl font-extrabold text-[#004778] mb-6 tracking-tight leading-tight">
             Mari Bergabung Menjaga <br/> Ekosistem Pesisir
           </h1>
           <p className="text-xl text-[#004778]/80 mb-10 max-w-2xl mx-auto">
             Platform peduli laut dan pesisir. Temukan event pembersihan pantai, gabung komunitas, dan unggah dokumentasi aksi nyatamu.
           </p>
           
           <div className="flex justify-center gap-4 flex-wrap">
             <Link href="/login" className="px-8 py-3 bg-[#004778] text-white font-bold rounded-xl shadow-lg hover:-translate-y-1 transition transform duration-200">
               Mulai Perjalanan
             </Link>
             <Link href="/user/events" className="px-8 py-3 bg-white text-[#004778] font-bold border-2 border-[#004778]/20 rounded-xl shadow-sm hover:bg-gray-50 transition">
               Lihat Event Terdekat
             </Link>
           </div>
        </div>
      </div>
    </div>
  );
}
