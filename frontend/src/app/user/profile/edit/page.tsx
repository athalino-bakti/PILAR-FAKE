'use client';
import React from 'react';
import Link from 'next/link';

export default function EditProfilePage() {
  return (
    <div className="w-full max-w-[1024px] mx-auto flex flex-col gap-16 pb-16 relative">
      
      {/* Decorative top-right Glow */}
      <div className="absolute top-[100px] right-[-100px] w-[600px] h-[400px] pointer-events-none opacity-20 hidden md:block">
         <div className="w-full h-[250px] mt-[150px] bg-gradient-to-b from-[#84CFFD] to-transparent blur-3xl"></div>
      </div>

      {/* Page Header */}
      <div className="flex flex-col gap-4 relative z-10">
        <h1 className="text-[48px] font-extrabold text-[#004778] font-['Manrope'] leading-tight">
          Edit Profil
        </h1>
        <p className="text-[18px] text-[#414750] font-['Inter'] leading-[28px] max-w-[576px]">
          Perbarui identitas Anda untuk tetap terhubung dengan komunitas pelestari ekosistem laut.
        </p>
      </div>

      <div className="w-full flex flex-col gap-12 relative z-10">
         
         {/* Photo Upload Card */}
         <div className="w-full bg-white rounded-[32px] p-10 flex flex-col items-center justify-center shadow-[0_30px_50px_rgba(0,71,120,0.04)] border border-gray-100 relative">
            
            <div className="relative mb-6">
               {/* Avatar border gradient */}
               <div className="p-1.5 rounded-full bg-gradient-to-br from-[#004778] to-[#005F9E] shadow-[0_20px_25px_-5px_rgba(0,0,0,0.1)] outline outline-[4px] outline-white outline-offset-[-4px]">
                  <img src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=264" alt="user photo" className="w-[144px] h-[144px] rounded-full object-cover bg-[#ECEEEF]" />
               </div>
               
               {/* Camera icon badge */}
               <div className="absolute bottom-0 right-0 w-12 h-12 rounded-full bg-gradient-to-br from-[#004778] to-[#005F9E] shadow-sm flex items-center justify-center border-2 border-white cursor-pointer hover:scale-105 transition">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path><circle cx="12" cy="13" r="4"></circle></svg>
               </div>
            </div>

            <h2 className="text-[20px] font-bold text-[#191C1D] font-['Manrope'] mb-1">Bruno Mars</h2>
            <span className="text-[14px] text-[#414750] font-['Inter'] mb-6">Relawan Aktif sejak 2023</span>

            <div className="flex flex-col items-center gap-3 w-full max-w-[220px]">
               <button className="w-full py-2.5 bg-[#E6E8E9] hover:bg-gray-300 transition text-[#191C1D] text-[14px] font-bold font-['Inter'] rounded-full">
                  Ganti Foto
               </button>
               <span className="text-[11px] text-[#414750] font-['Inter'] text-center leading-[16.5px]">
                  Format: JPG, PNG. Maksimal 2MB.<br/>Gunakan foto yang memperlihatkan<br/>wajah dengan jelas.
               </span>
            </div>

         </div>

         {/* Info Form */}
         <div className="w-full flex flex-col gap-8">
            <h3 className="text-[18px] font-bold text-[#004778] font-['Manrope']">Informasi</h3>
            
            <div className="flex flex-col gap-6 w-full">
               {/* Nama */}
               <div className="flex flex-col gap-2">
                  <label className="text-[12px] font-bold text-[#414750] font-['Inter'] uppercase tracking-wide ml-2">Nama Lengkap</label>
                  <input type="text" defaultValue="Bruno Mars" className="w-full bg-[#E1E3E4] text-[#191C1D] rounded-full px-6 py-4 font-['Inter'] text-[16px] outline-none focus:ring-2 focus:ring-[#004778] transition" />
               </div>

               {/* Email */}
               <div className="flex flex-col gap-2">
                  <label className="text-[12px] font-bold text-[#414750] font-['Inter'] uppercase tracking-wide ml-2">Email</label>
                  <input type="email" defaultValue="bruno.mars.bumi@pilar.org" className="w-full bg-[#E1E3E4] text-[#191C1D] rounded-full px-6 py-4 font-['Inter'] text-[16px] outline-none focus:ring-2 focus:ring-[#004778] transition" />
               </div>

               {/* Telepon */}
               <div className="flex flex-col gap-2">
                  <label className="text-[12px] font-bold text-[#414750] font-['Inter'] uppercase tracking-wide ml-2">Nomor Telepon / Kontak</label>
                  <input type="text" defaultValue="+62 812 3456 7890" className="w-full bg-[#E1E3E4] text-[#191C1D] rounded-full px-6 py-4 font-['Inter'] text-[16px] outline-none focus:ring-2 focus:ring-[#004778] transition" />
               </div>
            </div>
         </div>

         {/* Bio Form */}
         <div className="w-full flex flex-col gap-6 pt-4">
            <h3 className="text-[18px] font-bold text-[#004778] font-['Manrope']">Tentang Saya</h3>
            
            <div className="flex flex-col gap-2">
               <label className="text-[12px] font-bold text-[#414750] font-['Inter'] uppercase tracking-wide ml-2">Bio Singkat</label>
               <textarea 
                  rows={4} 
                  defaultValue="Sangat mencintai ekosistem laut dan pesisir. Berkomitmen untuk berkontribusi dalam setiap aksi penanaman mangrove dan pembersihan pantai demi masa depan samudra yang lebih baik." 
                  className="w-full bg-[#E1E3E4] text-[#191C1D] rounded-[32px] px-6 py-5 font-['Inter'] text-[16px] outline-none focus:ring-2 focus:ring-[#004778] transition resize-none leading-[24px]">
               </textarea>
               <span className="text-[10px] text-[#414750] font-['Inter'] text-right mt-1 px-4">Sisa karakter: 124</span>
            </div>
         </div>

         {/* Action Buttons */}
         <div className="flex justify-end gap-2 mt-4">
            <Link href="/user/profile" className="px-10 py-4 text-[#414750] font-bold text-[16px] font-['Inter'] rounded-full hover:bg-gray-100 transition shadow-sm bg-white">
              Batal
            </Link>
            <button className="px-12 py-4 bg-gradient-to-br from-[#004778] to-[#005F9E] text-white font-bold text-[16px] font-['Inter'] rounded-full hover:opacity-90 transition shadow-[0_10px_15px_-3px_rgba(0,71,120,0.2)] hover:shadow-lg">
              Simpan Perubahan
            </button>
         </div>

      </div>
    </div>
  );
}
