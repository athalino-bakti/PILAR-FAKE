'use client';
import React from 'react';

export default function SertifikatPage() {
  return (
    <div className="w-full max-w-[1024px] mx-auto flex flex-col gap-12 pb-16">
      
      {/* Page Header */}
      <div className="flex flex-col gap-2">
        <h1 className="text-[30px] font-extrabold text-[#004778] font-['Manrope'] leading-[36px]">
          Sertifikat Digital
        </h1>
        <p className="text-[16px] text-[#414750] font-['Inter'] leading-[24px] max-w-[672px]">
          Apresiasi atas kontribusi Anda dalam menjaga ekosistem laut. Kumpulkan sertifikat untuk meningkatkan level relawan Anda.
        </p>
      </div>

      <div className="flex flex-col xl:flex-row gap-12 items-start">
        
        {/* Left Column: Riwayat Kontribusi */}
        <div className="w-full xl:w-5/12 flex flex-col gap-6">
           <h2 className="text-[20px] font-bold text-[#191C1D] font-['Manrope']">Riwayat Kontribusi</h2>
           
           <div className="flex flex-col gap-4">
              {/* Card 1: Selesai */}
              <div className="bg-white rounded-[32px] p-6 flex flex-col gap-4 shadow-sm border border-gray-100">
                 <div className="flex items-start justify-between">
                    <div className="flex items-center gap-4">
                       <div className="w-12 h-12 rounded-full bg-[#A1F5BC] flex items-center justify-center shrink-0">
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1C7245" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                       </div>
                       <div className="flex flex-col">
                          <span className="text-[18px] font-bold text-[#191C1D] font-['Manrope'] leading-[28px]">Cleanup Pandawa</span>
                          <span className="text-[14px] text-[#414750]">12 Feb 2026</span>
                       </div>
                    </div>
                    <div className="px-3 py-1 bg-[#A1F5BC] text-[#1C7245] rounded-full text-[10px] font-bold uppercase tracking-wider">
                       Selesai
                    </div>
                 </div>
                 <button className="flex items-center justify-center gap-2 mt-2 w-max px-6 py-2.5 bg-[#004778] hover:bg-[#005f9e] transition text-white rounded-full text-[14px] font-bold font-['Inter']">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
                    Unduh Sertifikat
                 </button>
              </div>

              {/* Card 2: Hadir (Menunggu) */}
              <div className="bg-white/90 rounded-[32px] p-6 flex flex-col gap-4 shadow-sm border border-gray-100 border-l-[4px] border-l-[#FBBF24]">
                 <div className="flex items-start justify-between">
                    <div className="flex items-center gap-4">
                       <div className="w-12 h-12 rounded-full bg-[#ECEEEF] flex items-center justify-center shrink-0">
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#414750" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                       </div>
                       <div className="flex flex-col">
                          <span className="text-[18px] font-bold text-[#191C1D] font-['Manrope'] leading-[28px]">Mangrove Planting</span>
                          <span className="text-[14px] text-[#414750]">26 Maret 2026</span>
                       </div>
                    </div>
                    <div className="px-3 py-1 bg-[#FEF3C7] text-[#92400E] rounded-full text-[10px] font-bold uppercase tracking-wider">
                       Hadir
                    </div>
                 </div>
                 <span className="text-[12px] text-[#414750] mt-1">Menunggu verifikasi admin untuk penerbitan sertifikat.</span>
              </div>

              {/* Card 3: Terdaftar */}
              <div className="bg-white/60 rounded-[32px] p-6 flex flex-col gap-4 shadow-sm border border-gray-100">
                 <div className="flex items-start justify-between">
                    <div className="flex items-center gap-4">
                       <div className="w-12 h-12 rounded-full bg-[#ECEEEF] flex items-center justify-center shrink-0">
                          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#414750" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                       </div>
                       <div className="flex flex-col">
                          <span className="text-[18px] font-bold text-[#191C1D] font-['Manrope'] leading-[28px] break-words">Coral Reef Restoration</span>
                          <span className="text-[14px] text-[#414750]">6 April 2026</span>
                       </div>
                    </div>
                    <div className="px-3 py-1 bg-[#E6E8E9] text-[#414750] rounded-full text-[10px] font-bold uppercase tracking-wider">
                       Terdaftar
                    </div>
                 </div>
              </div>
           </div>
        </div>

        {/* Right Column: Preview Sertifikat */}
        <div className="w-full xl:w-7/12 flex flex-col gap-6">
           <h2 className="text-[20px] font-bold text-[#191C1D] font-['Manrope']">Preview Sertifikat</h2>
           
           <div className="flex flex-col items-center">
              {/* Certificate Graphic Card */}
              <div className="w-full aspect-[4/3] max-w-[650px] relative bg-white outline-[8px] outline-[#ECEEEF] rounded-[32px] overflow-hidden shadow-[0_25px_50px_-12px_rgba(12,74,110,0.1)] flex flex-col items-center justify-center p-8 sm:p-12 text-center">
                 
                 {/* Decorative Blobs */}
                 <div className="absolute top-[-72px] right-[-50px] w-64 h-64 bg-[#004778]/5 rounded-full blur-2xl"></div>
                 <div className="absolute bottom-[-100px] left-[-72px] w-64 h-64 bg-[#126C40]/5 rounded-full blur-2xl"></div>
                 
                 {/* Inner Content */}
                 <div className="relative z-10 w-full h-full border-2 border-[#004778]/10 flex flex-col items-center justify-between p-8">
                    
                    {/* Branding */}
                    <div className="flex flex-col items-center gap-2">
                       <svg width="44" height="42" viewBox="0 0 24 24" fill="#004778"><path d="M12 2L2 22h20L12 2z"/></svg>
                       <span className="text-[#004778] font-bold font-['Manrope'] text-[24px] tracking-[2.4px]">PILAR</span>
                    </div>

                    <div className="w-full flex justify-center mt-2 mb-4">
                       <h2 className="text-[#191C1D] text-[24px] sm:text-[30px] font-bold font-['Manrope'] uppercase tracking-wide">
                          Sertifikat Apresiasi
                       </h2>
                    </div>

                    <div className="w-[96px] h-1 bg-[#004778] mb-6"></div>

                    <span className="text-[#414750] text-[16px] mb-2 font-medium">Diberikan dengan hormat kepada:</span>
                    
                    <h3 className="text-[#004778] text-[36px] font-black font-['Manrope'] mb-6">Bruno Mars</h3>

                    <p className="text-[#414750] text-[14px] sm:text-[16px] leading-relaxed max-w-[450px]">
                       Atas partisipasi aktif dan dedikasi luar biasa dalam program konservasi pesisir <span className="text-[#191C1D] font-bold">Cleanup Bali 2026</span>. Kontribusi Anda membantu memulihkan ekosistem laut demi masa depan yang berkelanjutan.
                    </p>

                    {/* Footer / Signature */}
                    <div className="w-full flex justify-between items-end mt-8">
                       <div className="flex flex-col items-start gap-1">
                          <span className="text-[#414750] text-[10px] uppercase tracking-wider font-semibold">ID Sertifikat</span>
                          <span className="text-[#191C1D] text-[12px] font-bold font-mono">PLR-2024-EV001-BM</span>
                       </div>
                       
                       <div className="flex flex-col items-center">
                          <div className="text-[#004778] font-serif italic text-[16px] pb-2 border-b border-[#414750]/30 w-[128px] text-center opacity-70">
                             Direktur PILAR
                          </div>
                          <span className="text-[#191C1D] text-[10px] uppercase font-bold mt-2">CEO PILAR Ekosistem</span>
                       </div>

                       <div className="w-16 h-16 bg-gray-200 border border-gray-300 opacity-60 flex items-center justify-center">
                          <span className="text-[10px] text-gray-500 font-bold">QR</span>
                       </div>
                    </div>

                 </div>
              </div>

              {/* Action Button */}
              <button className="mt-10 px-12 py-4 bg-[#004778] shadow-[0_10px_25px_-5px_rgba(0,71,120,0.2)] hover:opacity-90 transition rounded-full flex items-center justify-center gap-3 text-white font-bold text-[18px] font-['Manrope']">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
                Unduh PDF Sekarang
              </button>
           </div>
        </div>

      </div>
    </div>
  );
}
