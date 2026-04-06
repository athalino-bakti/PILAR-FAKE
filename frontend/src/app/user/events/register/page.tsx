'use client';
import React from 'react';
import Link from 'next/link';

export default function EventRegisterPage() {
  return (
    <div className="w-full max-w-[1024px] mx-auto flex flex-col gap-12 pb-16">
      
      {/* Page Header */}
      <div className="flex flex-col gap-4">
        <h1 className="text-[36px] font-extrabold text-[#004573] font-['Manrope'] leading-[40px]">
          Pendaftaran Relawan Baru
        </h1>
        <p className="text-[16px] text-[#414750] font-['Manrope'] leading-[26px] max-w-[672px]">
          Bergabunglah dengan misi kami untuk menjaga ekosistem laut Indonesia. Mohon lengkapi formulir di bawah ini dengan data yang sebenar-benarnya.
        </p>
      </div>

      <div className="flex flex-col gap-12">
        {/* Section 1: Identitas Relawan */}
        <div className="bg-white rounded-[32px] p-8 md:p-10 flex flex-col gap-8 shadow-[0_20px_40px_rgba(23,28,31,0.04)] border border-gray-100">
           <div className="flex items-center gap-4">
              <div className="rounded-full bg-[#D0E4FF] p-3 text-[#004573]">
                 <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
              </div>
              <h2 className="text-[24px] font-bold text-[#171C1F] font-['Manrope']">Identitas Relawan</h2>
           </div>
           
           <div className="flex flex-col gap-6 w-full">
              {/* Nama */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 md:gap-4 w-full">
                 <label className="text-[14px] font-semibold text-[#414750] font-['Manrope'] w-[180px]">Nama Lengkap</label>
                 <div className="flex-1">
                    <input type="text" readOnly defaultValue="Bruno Mars" className="w-full bg-[#F0F4F7] text-[#171C1F] rounded-2xl px-6 py-4 outline-none font-['Manrope'] opacity-70 cursor-not-allowed" />
                 </div>
              </div>
              {/* Email */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 md:gap-4 w-full">
                 <label className="text-[14px] font-semibold text-[#414750] font-['Manrope'] w-[180px]">Email</label>
                 <div className="flex-1">
                    <input type="email" readOnly defaultValue="bruno.mars@example.com" className="w-full bg-[#F0F4F7] text-[#171C1F] rounded-2xl px-6 py-4 outline-none font-['Manrope'] opacity-70 cursor-not-allowed" />
                 </div>
              </div>
               {/* No WA */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 md:gap-4 w-full">
                 <label className="text-[14px] font-semibold text-[#414750] font-['Manrope'] w-[180px]">Nomor WhatsApp</label>
                 <div className="flex-1">
                    <input type="text" placeholder="08xx-xxxx-xxxx" className="w-full bg-[#F0F4F7] text-[#171C1F] rounded-2xl px-6 py-4 outline-none focus:ring-2 focus:ring-[#004573] font-['Manrope'] placeholder:text-gray-400" />
                 </div>
              </div>
              {/* Jenis Kelamin */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 md:gap-4 w-full">
                 <label className="text-[14px] font-semibold text-[#414750] font-['Manrope'] w-[180px]">Jenis Kelamin</label>
                 <div className="flex-1 w-full md:max-w-[400px]">
                    <div className="relative">
                       <select className="w-full bg-[#F0F4F7] text-[#171C1F] rounded-2xl px-6 py-4 appearance-none outline-none focus:ring-2 focus:ring-[#004573] font-['Manrope']">
                          <option>Laki-laki</option>
                          <option>Perempuan</option>
                       </select>
                       <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">
                          <svg width="14" height="8" viewBox="0 0 14 8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="1 1 7 7 13 1"></polyline></svg>
                       </div>
                    </div>
                 </div>
              </div>
              {/* Tanggal Lahir */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 md:gap-4 w-full">
                 <label className="text-[14px] font-semibold text-[#414750] font-['Manrope'] w-[180px]">Tanggal Lahir</label>
                 <div className="flex-1 w-full md:max-w-[400px]">
                    <input type="date" className="w-full bg-[#F0F4F7] text-[#171C1F] rounded-2xl px-6 py-4 outline-none focus:ring-2 focus:ring-[#004573] font-['Manrope']" />
                 </div>
              </div>
           </div>
        </div>

        {/* Section 2: Informasi Umum */}
        <div className="bg-[#F0F4F7] rounded-[32px] p-8 md:p-10 flex flex-col gap-8 shadow-sm">
           <div className="flex items-center gap-4">
              <div className="rounded-full bg-[#92F1FE] p-3 text-[#006972]">
                 <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
              </div>
              <h2 className="text-[24px] font-bold text-[#171C1F] font-['Manrope']">Informasi Umum</h2>
           </div>
           
           <div className="flex flex-col gap-6 w-full">
              {/* Domisili */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 md:gap-4 w-full">
                 <label className="text-[14px] font-semibold text-[#414750] font-['Manrope'] w-[220px]">Domisili (Kota/Kabupaten)</label>
                 <div className="flex-1">
                    <input type="text" placeholder="Contoh: Denpasar, Bali" className="w-full bg-white text-[#171C1F] rounded-2xl px-6 py-4 outline-none focus:ring-2 focus:ring-[#004573] font-['Manrope'] placeholder:text-gray-400" />
                 </div>
              </div>
               {/* Status */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 md:gap-4 w-full">
                 <label className="text-[14px] font-semibold text-[#414750] font-['Manrope'] w-[220px]">Status Pekerjaan/Pendidikan</label>
                 <div className="flex-1 relative">
                    <select className="w-full bg-white text-[#171C1F] rounded-2xl px-6 py-4 appearance-none outline-none focus:ring-2 focus:ring-[#004573] font-['Manrope']">
                       <option>Mahasiswa</option>
                       <option>Pekerja Swasta</option>
                       <option>Pegawai Negeri</option>
                       <option>Wiraswasta</option>
                       <option>Lainnya</option>
                    </select>
                    <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">
                       <svg width="14" height="8" viewBox="0 0 14 8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="1 1 7 7 13 1"></polyline></svg>
                    </div>
                 </div>
              </div>
           </div>
        </div>

        {/* Section 3: Motivasi & Komitmen */}
        <div className="bg-white rounded-[32px] p-8 md:p-10 flex flex-col gap-8 shadow-[0_20px_40px_rgba(23,28,31,0.04)] border border-gray-100">
           <div className="flex items-center gap-4">
              <div className="rounded-full bg-[#94F990] p-3 text-[#004E11]">
                 <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
              </div>
              <h2 className="text-[24px] font-bold text-[#171C1F] font-['Manrope']">Motivasi & Komitmen</h2>
           </div>
           
           <div className="flex flex-col gap-8 w-full block">
              {/* Motivasi */}
              <div className="flex flex-col gap-3 w-full">
                 <label className="text-[14px] font-semibold text-[#414750] font-['Manrope']">Apa motivasi Anda bergabung menjadi relawan?</label>
                 <textarea rows={4} placeholder="Ceritakan alasan Anda..." className="w-full bg-[#F0F4F7] text-[#171C1F] rounded-[16px] px-6 py-4 outline-none focus:ring-2 focus:ring-[#004573] font-['Manrope'] placeholder:text-gray-400"></textarea>
              </div>
               {/* Komitmen */}
              <div className="flex flex-col gap-3 w-full">
                 <label className="text-[14px] font-semibold text-[#414750] font-['Manrope']">Ketersediaan Waktu (Komitmen)</label>
                 <div className="flex flex-col gap-3">
                    <label className="flex items-center gap-3 bg-[#F0F4F7] px-5 py-4 rounded-2xl cursor-pointer hover:bg-gray-200 transition">
                       <input type="radio" name="waktu" className="w-5 h-5 accent-[#004573]" />
                       <span className="text-[14px] font-medium text-[#171C1F] font-['Manrope']">Akhir Pekan Saja</span>
                    </label>
                    <label className="flex items-center gap-3 bg-[#F0F4F7] px-5 py-4 rounded-2xl cursor-pointer hover:bg-gray-200 transition">
                       <input type="radio" name="waktu" className="w-5 h-5 accent-[#004573]" />
                       <span className="text-[14px] font-medium text-[#171C1F] font-['Manrope']">Hari Kerja</span>
                    </label>
                    <label className="flex items-center gap-3 bg-[#F0F4F7] px-5 py-4 rounded-2xl cursor-pointer hover:bg-gray-200 transition">
                       <input type="radio" name="waktu" className="w-5 h-5 accent-[#004573]" />
                       <span className="text-[14px] font-medium text-[#171C1F] font-['Manrope']">Fleksibel</span>
                    </label>
                 </div>
              </div>
           </div>
        </div>

        {/* Section 4: Kesehatan & Keselamatan */}
        <div className="bg-[#FFDAD6]/20 border border-[#BA1A1A]/10 rounded-[32px] p-8 md:p-10 flex flex-col gap-8 shadow-sm">
           <div className="flex items-center gap-4">
              <div className="rounded-full bg-[#FFDAD6] p-3 text-[#BA1A1A]">
                 <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
              </div>
              <h2 className="text-[24px] font-bold text-[#171C1F] font-['Manrope']">Kesehatan & Keselamatan</h2>
           </div>
           
           <div className="flex flex-col gap-6 w-full">
              {/* Riwayat Alergi */}
              <div className="flex flex-col gap-3 w-full">
                 <label className="text-[14px] font-semibold text-[#414750] font-['Manrope']">Apakah Anda memiliki riwayat alergi atau penyakit tertentu?</label>
                 <input type="text" placeholder="Tuliskan jika ada, atau '-' jika tidak ada" className="w-full bg-white text-[#171C1F] rounded-2xl px-6 py-4 outline-none focus:ring-2 focus:ring-[#BA1A1A] font-['Manrope'] placeholder:text-gray-400" />
              </div>
               {/* Kontak Darurat */}
              <div className="flex flex-col gap-3 w-full">
                 <label className="text-[14px] font-semibold text-[#414750] font-['Manrope']">Kontak Darurat (Nama & Nomor HP)</label>
                 <input type="text" placeholder="Contoh: Ibu Siti - 0812xxxx" className="w-full bg-white text-[#171C1F] rounded-2xl px-6 py-4 outline-none focus:ring-2 focus:ring-[#BA1A1A] font-['Manrope'] placeholder:text-gray-400" />
              </div>
           </div>
        </div>

        {/* Section 5: Izin & Persetujuan */}
        <div className="bg-[#F0F4F7] rounded-[32px] p-8 md:p-10 flex flex-col gap-8 shadow-sm">
           <div className="flex items-center gap-4">
              <div className="rounded-full bg-[#D0E4FF] p-3 text-[#004573]">
                 <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
              </div>
              <h2 className="text-[24px] font-bold text-[#171C1F] font-['Manrope']">Izin & Persetujuan</h2>
           </div>
           
           <div className="flex flex-col gap-4 w-full">
              <label className="flex items-start gap-4 cursor-pointer group rounded-2xl p-4 transition hover:bg-gray-200">
                 <input type="checkbox" className="w-6 h-6 shrink-0 mt-1 accent-[#004573]" />
                 <div className="flex flex-col">
                    <span className="text-[16px] font-bold text-[#171C1F] font-['Manrope']">Izin Dokumentasi</span>
                    <span className="text-[14px] text-[#414750] font-['Manrope'] mt-1">Saya bersedia untuk didokumentasikan dalam bentuk foto atau video selama kegiatan berlangsung untuk kepentingan publikasi PILAR.</span>
                 </div>
              </label>
              
              <label className="flex items-start gap-4 cursor-pointer group rounded-2xl p-4 transition hover:bg-gray-200">
                 <input type="checkbox" className="w-6 h-6 shrink-0 mt-1 accent-[#004573]" />
                 <div className="flex flex-col">
                    <span className="text-[16px] font-bold text-[#171C1F] font-['Manrope']">Persetujuan Syarat & Ketentuan</span>
                    <span className="text-[14px] text-[#414750] font-['Manrope'] mt-1">Saya menyatakan bahwa semua informasi yang saya berikan adalah benar dan saya bersedia mengikuti segala peraturan yang berlaku di PILAR.</span>
                 </div>
              </label>
           </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end items-center gap-4 pt-4 pb-12">
           <button type="button" className="px-10 py-4 bg-[#DFE3E6] hover:bg-gray-300 transition text-[#171C1F] font-bold text-[16px] font-['Manrope'] rounded-full">
             Batalkan
           </button>
           <button type="button" className="px-12 py-4 bg-gradient-to-r from-[#004573] to-[#005D99] shadow-[0_10px_25px_-5px_rgba(0,0,0,0.1)] hover:opacity-90 transition text-white font-bold text-[16px] font-['Manrope'] rounded-full">
             Kirim Pendaftaran
           </button>
        </div>

      </div>
    </div>
  );
}
