'use client';
import React from 'react';

// ==============================
// 👤 M. Haiqal Akbar (Profil User / Relawan - Dashboard)
// ==============================
// PBI #4: Dashboard relawan profil lengkap

export default function UserProfilePage() {
  return (
    <div className="w-full flex flex-col items-center gap-12 pb-16 relative">
      
      {/* 
        ========================================
        HERO SECTION (Banner + Profile Info)
        ========================================
      */}
      <div className="w-full max-w-[1024px] mt-[100px] relative">
         
         {/* Background Banner */}
         <div className="w-full h-[192px] rounded-[32px] overflow-hidden relative shadow-sm border border-gray-200 p-8"
              style={{
                 background: 'linear-gradient(to right, #64748B, rgba(0, 71, 120, 0.4))'
              }}>
            {/* Cone pattern overlay effect */}
            <div className="absolute inset-0 opacity-[0.15] bg-[conic-gradient(from_90deg_at_50%_0%,_white_6deg,_transparent_6deg)]"></div>
         </div>

         {/* Profile Picture Overlaying the Banner */}
         <div className="w-full px-8 absolute top-[100px] flex flex-col items-start lg:flex-row lg:items-end gap-6 justify-between">
            <div className="flex flex-col sm:flex-row items-center sm:items-end gap-6">
               <div className="relative">
                  <img src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=264" alt="Bruno Mars" className="w-[160px] h-[160px] rounded-[32px] border-[4px] border-white shadow-[0_20px_25px_-5px_rgba(0,0,0,0.1)] object-cover bg-white" />
                  <div className="absolute bottom-[-10px] right-[-10px] bg-[#126C40] p-2 rounded-full border-[4px] border-white">
                     <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                  </div>
               </div>
               
               <div className="flex flex-col items-center sm:items-start gap-1 mb-4">
                  <h1 className="text-[30px] font-extrabold text-[#0C4A6E] font-['Manrope']">Bruno Mars</h1>
                  <div className="flex items-center gap-4 text-[#414750] text-[16px] font-medium font-['Inter']">
                     <div className="flex items-center gap-2">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
                        Relawan Penjaga Samudra
                     </div>
                     <span className="w-1 h-1 rounded-full bg-gray-400"></span>
                     <div className="flex items-center gap-2">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
                        Jakarta, ID
                     </div>
                  </div>
               </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-3 mb-4 w-full justify-center sm:w-auto">
               <button className="px-6 py-2.5 bg-white border border-gray-200 shadow-sm rounded-full text-[#0C4A6E] font-bold text-[14px] font-['Inter'] hover:bg-gray-50 transition">
                 Edit Profil
               </button>
               <button className="px-6 py-2.5 bg-[#004778] shadow-md rounded-full text-white font-bold text-[14px] font-['Inter'] hover:bg-[#005d9e] transition relative hover:shadow-lg">
                 Bagikan Aksi
               </button>
            </div>
         </div>
      </div>

      {/* Spacing for absolute overflow */}
      <div className="h-[150px] lg:h-[80px]"></div>

      {/* 
        ========================================
        STATISTICS ROW
        ========================================
      */}
      <div className="w-full max-w-[1024px] grid grid-cols-1 md:grid-cols-3 gap-6">
         {/* Stat 1 */}
         <div className="bg-white rounded-[32px] shadow-sm border border-gray-100 p-8 flex flex-col justify-center h-[216px] relative hover:shadow-md transition">
            <div className="w-12 h-12 bg-[#F0F9FF] rounded-full flex items-center justify-center absolute top-8 left-8 text-[#0284C7]">
               <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>
            </div>
            <div className="mt-12 flex flex-col gap-1">
               <span className="text-[36px] font-extrabold text-[#0C4A6E] font-['Inter']">24</span>
               <span className="text-[14px] font-semibold text-[#414750] uppercase tracking-wide">Total Aksi Bersih</span>
            </div>
         </div>

         {/* Stat 2 */}
         <div className="bg-white rounded-[32px] shadow-sm border border-gray-100 p-8 flex flex-col justify-center h-[216px] relative hover:shadow-md transition">
            <div className="w-12 h-12 bg-[#ECFDF5] rounded-full flex items-center justify-center absolute top-8 left-8 text-[#059669]">
               <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
            </div>
            <div className="mt-12 flex flex-col gap-1">
               <div className="flex items-end gap-1">
                  <span className="text-[36px] font-extrabold text-[#0C4A6E] font-['Inter'] leading-none">15</span>
                  <span className="text-[18px] font-bold text-[#0C4A6E] pb-1">kg</span>
               </div>
               <span className="text-[14px] font-semibold text-[#414750] uppercase tracking-wide">Sampah Terangkat</span>
            </div>
         </div>

         {/* Stat 3 (Elite Card) */}
         <div className="bg-[#004778] rounded-[32px] shadow-[0_20px_25px_-5px_rgba(12,74,110,0.2)] p-8 flex flex-col justify-center h-[216px] relative overflow-hidden transition hover:-translate-y-1">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center absolute top-8 left-8 text-white">
               <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
            </div>
            {/* bg logo huge opacity */}
            <div className="absolute right-[-40px] bottom-[-20px] opacity-10">
               <svg width="150" height="150" viewBox="0 0 24 24" fill="white"><path d="M12 2L2 22h20L12 2z"/></svg>
            </div>
            <div className="mt-12 flex flex-col z-10">
               <span className="text-[20px] font-extrabold text-white font-['Inter'] leading-tight">Ocean Guardian</span>
               <span className="text-[30px] font-black text-[#A1F5BC] font-['Inter'] leading-tight">ELITE</span>
            </div>
         </div>
      </div>

      {/* 
        ========================================
        BOTTOM SECTION (History, Account Details & Bio)
        ========================================
      */}
      <div className="w-full max-w-[1024px] grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-6 mt-8">
         
         {/* Left Column (Riwayat + Detail Akun) */}
         <div className="flex flex-col gap-10">
            
            {/* Riwayat Event Terakhir */}
            <div className="flex flex-col gap-6">
               <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                     <div className="w-1.5 h-6 bg-[#004778] rounded-full"></div>
                     <h2 className="text-[20px] font-bold text-[#0C4A6E] font-['Manrope']">Riwayat Event Terakhir</h2>
                  </div>
                  <button className="text-[14px] font-bold text-[#004778] font-['Inter'] hover:underline">
                     Lihat Semua
                  </button>
               </div>

               <div className="flex flex-col gap-4">
                  
                  {/* Event History 1 */}
                  <div className="bg-white rounded-[32px] p-4 border border-gray-100 flex items-center gap-4 hover:shadow-md transition cursor-pointer">
                     <img src="https://images.unsplash.com/photo-1596489370009-807d9de200d7?q=80&w=200" alt="event history" className="w-[80px] h-[80px] sm:w-[96px] sm:h-[96px] rounded-3xl object-cover shrink-0" />
                     <div className="flex-1 flex flex-col gap-2">
                        <div className="flex items-start justify-between w-full">
                           <div className="flex flex-col">
                              <span className="text-[10px] font-bold text-[#126C40] tracking-widest uppercase">Pantai & Pesisir</span>
                              <span className="text-[16px] font-bold text-[#0C4A6E] leading-tight mt-1">Pembersihan Pantai Ancol</span>
                           </div>
                           <span className="text-[10px] font-bold text-gray-400">3 April 2026</span>
                        </div>
                        <div className="flex items-center gap-4 mt-1">
                           <div className="flex items-center gap-1.5 opacity-70 border border-gray-200 px-2.5 py-1 rounded-full bg-gray-50">
                              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-8.5"></path><polyline points="10 21 10 13 14 13 14 21"></polyline><path d="M15 3h6v6"></path><path d="M10 14L21 3"></path></svg>
                              <span className="text-[12px] font-medium text-gray-600">12kg Sampah</span>
                           </div>
                           <div className="flex items-center gap-1.5 opacity-70 border border-gray-200 px-2.5 py-1 rounded-full bg-gray-50">
                              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                              <span className="text-[12px] font-medium text-gray-600">4 Jam</span>
                           </div>
                        </div>
                     </div>
                     <div className="w-10 h-10 border border-gray-200 rounded-full flex items-center justify-center shrink-0 hidden sm:flex text-gray-400 group-hover:bg-blue-50 group-hover:text-[#0C4A6E] transition">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
                     </div>
                  </div>

                  {/* Event History 2 */}
                  <div className="bg-white rounded-[32px] p-4 border border-gray-100 flex items-center gap-4 hover:shadow-md transition cursor-pointer group">
                     <img src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=200" alt="event history" className="w-[80px] h-[80px] sm:w-[96px] sm:h-[96px] rounded-3xl object-cover shrink-0" />
                     <div className="flex-1 flex flex-col gap-2">
                        <div className="flex items-start justify-between w-full">
                           <div className="flex flex-col">
                              <span className="text-[10px] font-bold text-[#126C40] tracking-widest uppercase">Reboisasi Laut</span>
                              <span className="text-[16px] font-bold text-[#0C4A6E] leading-tight mt-1">Penanaman Mangrove PIK</span>
                           </div>
                           <span className="text-[10px] font-bold text-gray-400">27 Desember 2025</span>
                        </div>
                        <div className="flex items-center gap-4 mt-1">
                           <div className="flex items-center gap-1.5 opacity-70 border border-gray-200 px-2.5 py-1 rounded-full bg-gray-50">
                              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
                              <span className="text-[12px] font-medium text-gray-600">25 Bibit</span>
                           </div>
                           <div className="flex items-center gap-1.5 opacity-70 border border-gray-200 px-2.5 py-1 rounded-full bg-gray-50">
                              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                              <span className="text-[12px] font-medium text-gray-600">6 Jam</span>
                           </div>
                        </div>
                     </div>
                     <div className="w-10 h-10 border border-gray-200 rounded-full flex items-center justify-center shrink-0 hidden sm:flex text-gray-400 group-hover:bg-blue-50 group-hover:text-[#0C4A6E] transition">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
                     </div>
                  </div>

               </div>
            </div>

         </div>

         {/* Right Form Col (Detail and Bio) */}
         <div className="flex flex-col gap-10">

            {/* Detail Akun */}
            <div className="flex flex-col gap-6">
               <div className="flex items-center gap-3">
                  <div className="w-1.5 h-6 bg-[#004778] rounded-full"></div>
                  <h2 className="text-[20px] font-bold text-[#0C4A6E] font-['Manrope']">Detail Akun</h2>
               </div>

               <div className="bg-[#F2F4F5] rounded-[32px] p-8 flex flex-col gap-6 w-full">
                  <div className="flex flex-col gap-1 w-full border-b border-gray-300 pb-4">
                     <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Alamat Email</span>
                     <span className="text-[16px] font-bold text-[#0C4A6E]">bruno.mars@pilar.org</span>
                  </div>
                  <div className="flex flex-col gap-1 w-full border-b border-gray-300 pb-4">
                     <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Tanggal Bergabung</span>
                     <span className="text-[16px] font-bold text-[#0C4A6E]">Januari 2023</span>
                  </div>
                  <div className="flex flex-col gap-1 w-full">
                     <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">Status Keanggotaan</span>
                     <div className="flex items-center gap-2 bg-[#A1F5BC] text-[#1C7245] px-4 py-1.5 rounded-full w-fit">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                        <span className="text-[12px] font-bold">Terverifikasi</span>
                     </div>
                  </div>
               </div>
            </div>

            {/* Bio Singkat */}
            <div className="bg-white rounded-[32px] p-8 border border-gray-100 flex flex-col gap-6 shadow-sm w-full relative overflow-hidden">
               {/* Decorative background glow for Bio */}
               <div className="absolute inset-0 bg-gradient-to-br from-transparent to-[#F0F9FF] opacity-50 z-0"></div>
               <div className="relative z-10 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#004778]/10 flex items-center justify-center text-[#004778]">
                     <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
                  </div>
                  <h3 className="text-[20px] font-bold text-[#191C1D] font-['Manrope']">Bio Singkat</h3>
               </div>
               <p className="text-[18px] text-[#414750] leading-relaxed relative z-10 font-italic italic">
                 "Pecinta laut."
               </p>
            </div>

         </div>

      </div>

      {/* 
        ========================================
        FOOTER
        ========================================
      */}
      <div className="w-full max-w-[1280px] mt-16 pt-8 border-t border-gray-200 flex flex-col sm:flex-row justify-between items-center px-8 gap-4 px-8 lg:px-[128px]">
         <div className="flex flex-col items-center sm:items-start gap-1">
            <h4 className="text-[18px] font-bold text-[#0C4A6E]">PILAR</h4>
            <span className="text-[12px] text-gray-500">© 2024 PILAR. Penjaga Samudra, Masa Depan Bangsa.</span>
         </div>
         <div className="flex items-center gap-6 text-[12px] text-gray-500 cursor-pointer">
            <span className="hover:text-[#0C4A6E] transition">Tentang Kami</span>
            <span className="hover:text-[#0C4A6E] transition">Kebijakan Privasi</span>
            <span className="hover:text-[#0C4A6E] transition">Kontak</span>
            <span className="hover:text-[#0C4A6E] transition">Bantuan</span>
         </div>
      </div>
    </div>
  );
}
