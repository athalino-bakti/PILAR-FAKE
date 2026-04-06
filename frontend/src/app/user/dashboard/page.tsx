'use client';
import React from 'react';

// ==============================
// 👤 M. Haiqal Akbar (Profil User / Relawan - Dashboard)
// ==============================
// PBI #4: Dashboard relawan melihat status pendaftarannya

export default function UserDashboardPage() {
  return (
    <div className="w-full max-w-[1152px] mx-auto flex flex-col gap-10 pb-16">
      
      {/* Page Heading Info */}
      <div className="flex flex-col gap-4">
        <h1 className="text-[36px] font-extrabold text-[#004778] font-['Manrope'] leading-[45px]">
          Penanaman Mangrove Teluk Benoa
        </h1>
        <div className="flex items-center gap-6 text-[#414750] text-[14px]">
           <div className="flex items-center gap-2">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
              <span>12 April 2026</span>
           </div>
           <div className="flex items-center gap-2">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
              <span>Denpasar, Bali</span>
           </div>
        </div>
      </div>

      {/* Main Status Tracker Card */}
      <div className="w-full bg-white rounded-[32px] shadow-[0_1px_2px_rgba(0,0,0,0.05)] p-8 lg:p-12 flex flex-col gap-16 relative overflow-hidden">
        
        {/* Tracker Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
           {/* Left text */}
           <div className="flex flex-col gap-3">
              <span className="text-[14px] text-[#414750] uppercase font-semibold tracking-[1.4px]">Status Pendaftaran</span>
              <div className="flex items-center gap-2 bg-[#FEF3C7] text-[#B45309] px-5 py-2.5 rounded-full shadow-sm w-fit">
                 <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                 <span className="text-[18px] font-bold font-['Manrope']">Menunggu Verifikasi</span>
              </div>
           </div>
           
           {/* Right text */}
           <div className="flex flex-col items-start md:items-end w-full md:w-auto">
              <span className="text-[16px] text-[#414750]">Status Anda saat ini:</span>
              <span className="text-[18px] font-bold text-[#004778] text-right">Admin sedang meninjau pendaftaran Anda</span>
           </div>
        </div>

        {/* Vertical Tracker Graphic */}
        <div className="relative flex flex-col pl-6 pb-4">
           {/* Line */}
           <div className="absolute left-[38px] top-6 bottom-4 w-1 bg-[#E6E8E9] rounded-full z-0">
             {/* Active Line Overwrite (only covers step 1) */}
             <div className="w-full h-[50px] bg-[#004778] rounded-full"></div>
           </div>
           
           {/* Step 1 (Active) */}
           <div className="relative flex items-start gap-8 z-10 mb-16">
              <div className="w-16 h-16 rounded-full bg-[#004778] flex items-center justify-center shrink-0 shadow-[0_10px_25px_-5px_rgba(0,71,120,0.3)]">
                 <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
              </div>
              <div className="flex flex-col mt-2">
                 <h3 className="text-[20px] font-bold text-[#004778] font-['Manrope']">Menunggu Verifikasi</h3>
                 <p className="text-[15px] text-[#414750] mt-1 pr-4">Dokumen Anda sedang diproses oleh tim koordinator.</p>
                 <div className="mt-3 bg-[#004778]/10 text-[#004778] text-[12px] font-bold px-3 py-1 rounded-full w-fit uppercase tracking-tight">
                    Langkah Saat Ini
                 </div>
              </div>
           </div>

           {/* Step 2 (Inactive) */}
           <div className="relative flex items-start gap-8 z-10 mb-16 opacity-50">
              <div className="w-16 h-16 rounded-full bg-[#E6E8E9] border-[4px] border-white flex items-center justify-center shrink-0 text-[#414750]">
                 <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5"></path></svg>
              </div>
              <div className="flex flex-col mt-2">
                 <h3 className="text-[20px] font-bold text-[#191C1D] font-['Manrope']">Terdaftar</h3>
                 <p className="text-[15px] text-[#414750] mt-1 pr-4">Pendaftaran disetujui. Anda resmi menjadi bagian dari tim.</p>
              </div>
           </div>

           {/* Step 3 (Inactive) */}
           <div className="relative flex items-start gap-8 z-10 mb-16 opacity-50">
              <div className="w-16 h-16 rounded-full bg-[#E6E8E9] border-[4px] border-white flex items-center justify-center shrink-0 text-[#414750]">
                 <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
              </div>
              <div className="flex flex-col mt-2">
                 <h3 className="text-[20px] font-bold text-[#191C1D] font-['Manrope']">Hadir</h3>
                 <p className="text-[15px] text-[#414750] mt-1 pr-4">Konfirmasi kehadiran di lokasi kegiatan.</p>
              </div>
           </div>

           {/* Step 4 (Inactive) */}
           <div className="relative flex items-start gap-8 z-10 opacity-50">
              <div className="w-16 h-16 rounded-full bg-[#E6E8E9] border-[4px] border-white flex items-center justify-center shrink-0 text-[#414750]">
                 <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="7"></circle><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline></svg>
              </div>
              <div className="flex flex-col mt-2">
                 <h3 className="text-[20px] font-bold text-[#191C1D] font-['Manrope']">Selesai</h3>
                 <p className="text-[15px] text-[#414750] mt-1 pr-4">Kegiatan selesai dan sertifikat diterbitkan.</p>
              </div>
           </div>

        </div>

        {/* Decorative blur blob */}
        <div className="absolute right-[-100px] bottom-[-100px] w-80 h-80 bg-[#004778]/5 rounded-full blur-3xl mix-blend-multiply pointer-events-none"></div>
      </div>

      {/* Bottom Layout details (Left: info, Right: guide) */}
      <div className="flex flex-col lg:flex-row items-stretch gap-8 w-full mt-2">
         
         {/* Detail Pendaftaran (Left) */}
         <div className="w-full lg:w-2/3 bg-[#F2F4F5] rounded-[32px] p-8 flex flex-col justify-between hover:shadow-sm transition">
            <div>
               <div className="flex items-center gap-3 mb-8">
                  <div className="w-8 h-8 rounded-full bg-[#004778] flex items-center justify-center text-white shrink-0">
                     <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="10" r="3"></circle><path d="M7 20.662V19a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1.662"></path></svg>
                  </div>
                  <h3 className="text-xl font-bold font-['Manrope'] text-[#004778]">Detail Pendaftaran</h3>
               </div>
               
               <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-8">
                  <div className="flex flex-col gap-1">
                     <span className="text-[12px] text-[#414750] font-medium tracking-wide uppercase">ID Pendaftaran</span>
                     <span className="text-[16px] font-bold text-[#191C1D] font-['Manrope']">PILAR-2023-MGR01</span>
                  </div>
                  <div className="flex flex-col gap-1">
                     <span className="text-[12px] text-[#414750] font-medium tracking-wide uppercase">Tanggal Daftar</span>
                     <span className="text-[16px] font-bold text-[#191C1D] font-['Manrope']">11 April 2026, 14:20 WITA</span>
                  </div>
                  <div className="flex flex-col gap-1">
                     <span className="text-[12px] text-[#414750] font-medium tracking-wide uppercase">Posisi Relawan</span>
                     <span className="text-[16px] font-bold text-[#191C1D] font-['Manrope']">Penanam (Planting Team)</span>
                  </div>
                  <div className="flex flex-col gap-1">
                     <span className="text-[12px] text-[#414750] font-medium tracking-wide uppercase">Kontak Koordinator</span>
                     <span className="text-[16px] font-bold text-[#191C1D] font-['Manrope']">Bli Gede (+62 812-3456-7890)</span>
                  </div>
               </div>
            </div>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-4 mt-6">
               <button className="flex-1 w-full bg-[#E1E3E4] hover:bg-gray-300 transition text-[#191C1D] rounded-full py-4 text-center font-bold text-[16px] flex items-center justify-center gap-2">
                 Lihat Status Pendaftaran
               </button>
               <button className="flex-1 w-full bg-[#FFDAD6] hover:bg-red-200 transition text-[#93000A] rounded-full py-4 text-center font-bold text-[16px] flex items-center justify-center gap-2">
                 <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>
                 Batalkan Pendaftaran
               </button>
            </div>
         </div>

         {/* Apa Selanjutnya (Right) */}
         <div className="w-full lg:w-1/3 bg-[#005F9E] text-white rounded-[32px] p-8 flex flex-col gap-6 relative overflow-hidden">
            <h3 className="text-xl font-bold font-['Manrope'] z-10 relative">Apa selanjutnya?</h3>
            <p className="text-[14px] leading-[23px] text-[#DBEAFE] z-10 relative">
               Tim koordinator kami memvalidasi pendaftaran dalam waktu maksimal 2x24 jam. Pastikan Anda telah mengunggah kartu identitas yang valid.
            </p>
            <ul className="flex flex-col gap-6 mt-4 z-10 relative">
               <li className="flex items-start gap-3">
                  <svg className="shrink-0 text-[#BFDBFE] mt-1" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 11 12 14 22 4"></polyline><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path></svg>
                  <span className="text-[14px] leading-snug font-medium">Cek email berkala untuk notifikasi persetujuan.</span>
               </li>
               <li className="flex items-start gap-3">
                  <svg className="shrink-0 text-[#BFDBFE] mt-1" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M8 14s1.5 2 4 2 4-2 4-2"></path><line x1="9" y1="9" x2="9.01" y2="9"></line><line x1="15" y1="9" x2="15.01" y2="9"></line></svg>
                  <span className="text-[14px] leading-snug font-medium">Bergabung ke grup WhatsApp relawan (Link tersedia setelah terverifikasi).</span>
               </li>
               <li className="flex items-start gap-3">
                  <svg className="shrink-0 text-[#BFDBFE] mt-1" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                  <span className="text-[14px] leading-snug font-medium">Persiapkan perlengkapan lapangan (sepatu karet & baju ganti).</span>
               </li>
            </ul>
            {/* Background glowing blob */}
            <div className="absolute top-[-50px] right-[-50px] w-64 h-64 bg-white/10 rounded-full blur-[40px]"></div>
         </div>

      </div>
    </div>
  );
}
