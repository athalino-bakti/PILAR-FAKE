'use client';
import Link from 'next/link';

// ==============================
// 👤 Syifa Rizani (Event User)
// ==============================
// PBI #7: Daftar event
// PBI #8: Detail event
// PBI #9: Daftar event (List)

export default function UserEventsPage() {
  const events = [
    {
      id: "1",
      date: "6 April 2026",
      title: "Pantai Kuta",
      location: "Badung, Bali",
      quota: 50,
      description: "Pembersihan pesisir difokuskan pada penanganan sampah kiriman laut untuk menjaga kebersihan kawasan wisata dan ekosistem pantai.",
      joined: "+12",
      imgUrl: "https://images.unsplash.com/photo-1544644181-1484b3f8c85e?q=80&w=600"
    },
    {
      id: "2",
      date: "8 April 2026",
      title: "Pantai Parang Tritis",
      location: "Bantul, Yogyakarta",
      quota: 45,
      description: "Kegiatan ini berfokus pada pengelolaan sampah serta peningkatan kesadaran terhadap pencemaran lingkungan pesisir.",
      joined: "+5",
      imgUrl: "https://images.unsplash.com/photo-1627914488340-9b578c7bc786?q=80&w=600"
    },
    {
      id: "3",
      date: "9 April 2026",
      title: "Pantai Losari",
      location: "Makassar, Sulawesi Selatan",
      quota: 25,
      description: "Pembersihan pantai dilakukan untuk menjaga kebersihan kawasan publik dan meningkatkan kualitas lingkungan pesisir.",
      joined: "+7",
      imgUrl: "https://images.unsplash.com/photo-1596484552834-6a58f850e0a1?q=80&w=600"
    },
    {
      id: "4",
      date: "10 April 2026",
      title: "Pantai Ancol",
      location: "Jakarta Utara, DKI Jakarta",
      quota: 35,
      description: "Kegiatan difokuskan pada pengurangan pencemaran laut melalui pengumpulan sampah di area pesisir.",
      joined: "+13",
      imgUrl: "https://images.unsplash.com/photo-1610486806509-34dc3d3b76d0?q=80&w=600"
    }
  ];

  return (
    <div className="w-full max-w-6xl mx-auto space-y-8 pb-16">
      
      {/* Heading Section */}
      <div className="bg-gradient-to-r from-[#004778] to-[#005f9e] rounded-3xl p-10 text-white relative overflow-hidden shadow-lg mt-4">
        <div className="relative z-10 w-full md:w-2/3">
           <h1 className="text-4xl font-extrabold leading-tight mb-2">Mari Bergabung Menjaga <br className="hidden md:block" /> Ekosistem Pesisir</h1>
           <p className="text-white/80 text-lg">Pilih lokasi terdekat Anda dan mulailah berdampak.</p>
        </div>
        {/* Decorative circle */}
        <div className="absolute right-[-10%] top-[-50%] w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
      </div>

      {/* Grid Events */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
        {events.map((evt) => (
          <div key={evt.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition border border-gray-100 flex flex-col group">
            {/* Image & Badge */}
            <div className="relative h-[256px] overflow-hidden">
               <img src={evt.imgUrl} alt={evt.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
               <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm">
                  <span className="text-[#004778] font-bold text-sm tracking-wide">{evt.date}</span>
               </div>
            </div>
            
            {/* Content */}
            <div className="p-6 flex flex-col flex-grow">
               <div className="flex justify-between items-start mb-2">
                 <h2 className="text-2xl font-bold text-[#191C1D]">{evt.title}</h2>
                 <div className="flex items-center gap-1 bg-blue-50 px-2 py-1 rounded-md text-[#004778]">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
                    <span className="text-sm font-bold">{evt.quota}</span>
                 </div>
               </div>
               
               <p className="text-[#717781] text-sm mb-4 font-medium flex items-center gap-2">
                 <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                 {evt.location}
               </p>
               
               <p className="text-[#414750] text-sm leading-relaxed mb-6 flex-grow">
                 {evt.description}
               </p>
               
               <div className="flex items-center justify-between mt-auto">
                 {/* Volunteers display */}
                 <div className="flex -space-x-3 items-center">
                    <div className="w-8 h-8 rounded-full border-2 border-white bg-gray-200"></div>
                    <div className="w-8 h-8 rounded-full border-2 border-white bg-gray-300"></div>
                    <div className="w-8 h-8 rounded-full border-2 border-white bg-gray-400"></div>
                    <div className="w-8 h-8 rounded-full border-2 border-white bg-gray-100 flex items-center justify-center text-[10px] font-bold text-[#414750] z-10">
                       {evt.joined}
                    </div>
                 </div>
                 
                 <Link href={`#daftar-${evt.id}`}>
                    <div className="bg-[#004778] hover:bg-[#00385F] text-white px-5 py-2.5 rounded-full text-sm font-bold shadow-sm transition">
                       Daftar Sekarang
                    </div>
                 </Link>
               </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination / Load More */}
      <div className="flex flex-col items-center gap-4 mt-8 pt-8 border-t border-gray-200">
         <p className="text-[#717781] text-sm font-medium">Menampilkan 4 dari 48 Event di seluruh Indonesia</p>
         <button className="px-6 py-3 border-2 border-[#004778] text-[#004778] hover:bg-[#004778] hover:text-white rounded-full font-bold text-sm transition">
            Lihat Lebih Banyak
         </button>
      </div>

    </div>
  );
}
