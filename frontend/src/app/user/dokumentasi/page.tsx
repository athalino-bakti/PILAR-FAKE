'use client';

export default function UnggahDokumentasiPage() {
  return (
    <div className="w-full max-w-[1024px] mx-auto space-y-12 pb-16">
      
      {/* Page Header */}
      <div className="flex flex-col gap-2">
        <h1 className="text-[36px] font-bold text-[#004778] tracking-[-0.89px] leading-[40px]">
          Selesaikan Kontribusimu
        </h1>
        <p className="text-[16px] font-normal text-[#414750] leading-[26px] max-w-[672px]">
          Terima kasih telah berpartisipasi! Unggah bukti dokumentasi dan data sampah yang telah dikumpulkan untuk memvalidasi kehadiran serta mendapatkan poin kontribusi.
        </p>
      </div>

      {/* Main Form Content */}
      <div className="flex flex-col lg:flex-row gap-8 items-start">
        
        {/* Left Column */}
        <div className="w-full lg:w-[547px] flex flex-col gap-8">
          
          {/* Event Selection Card */}
          <div className="bg-white p-8 rounded-[32px] shadow-sm flex flex-col gap-4 border border-gray-100">
            <h2 className="text-[18px] font-bold text-[#004778] leading-[28px]">
              Pilih Event Terakhir
            </h2>
            
            <div className="flex flex-col gap-3">
              {/* Option 1 (Active) */}
              <label className="flex items-center p-4 border border-[#004778]/20 bg-blue-50/30 rounded-[48px] cursor-pointer hover:bg-blue-50 transition">
                 <input type="radio" name="event_choice" className="w-5 h-5 accent-[#004778]" defaultChecked />
                 <div className="ml-4 flex flex-col">
                    <span className="text-[16px] font-semibold text-[#191C1D]">Pembersihan Pantai Kuta - Bali</span>
                    <span className="text-[12px] font-normal text-[#414750]">3 April 2026 • 08:00 WITA</span>
                 </div>
              </label>

              {/* Option 2 */}
              <label className="flex items-center p-4 border border-gray-200 rounded-[48px] cursor-pointer hover:bg-gray-50 transition">
                 <input type="radio" name="event_choice" className="w-5 h-5 accent-[#004778]" />
                 <div className="ml-4 flex flex-col">
                    <span className="text-[16px] font-semibold text-[#191C1D]">Restorasi Mangrove Teluk Benoa</span>
                    <span className="text-[12px] font-normal text-[#414750]">7 Oktober 2023 • 07:30 WITA</span>
                 </div>
              </label>
            </div>
          </div>

          {/* Notes Card */}
          <div className="bg-white p-8 rounded-[32px] shadow-sm flex flex-col gap-4 border border-gray-100">
            <h2 className="text-[18px] font-bold text-[#004778] leading-[28px]">
              Catatan Singkat
            </h2>
            <div className="relative">
               <textarea 
                  rows={4}
                  className="w-full bg-[#E1E3E4]/50 border-none rounded-xl p-5 pl-12 text-[#191C1D] placeholder:text-gray-500 focus:ring-2 focus:ring-[#004778] outline-none"
                  placeholder="Ceritakan pengalaman singkat Anda atau kendala yang ditemukan di lapangan..."
               ></textarea>
               <svg className="absolute left-4 top-5 w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="w-full lg:w-[381px] flex flex-col gap-8">
           
           {/* Drag & Drop Area */}
           <div className="bg-white p-1 rounded-[32px] border-2 border-dashed border-gray-300 shadow-sm flex flex-col items-center cursor-pointer hover:border-[#004778]/50 transition group">
              <div className="bg-gray-50 w-full h-full p-8 rounded-[28px] flex flex-col items-center text-center group-hover:bg-blue-50/30 transition">
                 <div className="w-16 h-16 bg-[#004778]/10 flex items-center justify-center rounded-full mb-6">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#004778" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></svg>
                 </div>
                 <h3 className="text-[20px] font-bold text-[#191C1D] mb-2">Unggah Dokumentasi</h3>
                 <p className="text-[14px] text-[#414750] mb-4">Seret dan lepas foto kegiatan Anda di sini,<br/> atau klik untuk memilih file dari galeri.</p>
                 <span className="text-[10px] font-semibold text-[#717781] uppercase tracking-[1px]">Maks. 5 Foto • JPG, PNG</span>
              </div>
           </div>

           {/* Gallery Preview */}
           <div className="bg-white/40 backdrop-blur-md p-6 rounded-[32px] flex flex-col gap-6 shadow-sm border border-gray-100">
              <div className="flex justify-between items-center">
                 <h3 className="text-[16px] font-bold text-[#191C1D]">Preview Foto (3)</h3>
                 <button type="button" className="text-[14px] font-semibold text-[#004778] hover:underline">Hapus Semua</button>
              </div>

              {/* Grid 1 Large + 2 Small */}
              <div className="grid grid-cols-2 gap-3 h-[330px]">
                 <div className="col-span-1 rounded-2xl overflow-hidden shadow-sm">
                    <img src="https://images.unsplash.com/photo-1618477388954-780b6f09a15f?q=80&w=400" alt="Preview 1" className="w-[158px] h-[158px] object-cover mb-3 rounded-2xl" />
                    <img src="https://images.unsplash.com/photo-1544644181-1484b3f8c85e?q=80&w=400" alt="Preview 2" className="w-[158px] h-[158px] object-cover rounded-2xl" />
                 </div>
                 <div className="col-span-1 border rounded-2xl overflow-hidden shadow-sm">
                    <img src="https://images.unsplash.com/photo-1621451537084-482c73073e0f?q=80&w=600" alt="Preview 3" className="w-full h-full object-cover" />
                 </div>
              </div>
           </div>

           {/* Submit Button */}
           <button 
             type="button" 
             className="w-full flex items-center justify-center gap-3 py-5 rounded-full text-white bg-gradient-to-r from-[#004778] to-[#005f9e] shadow-[0_10px_25px_-5px_rgba(0,71,120,0.2)] hover:opacity-90 transition"
           >
             <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></svg>
             <span className="text-[18px] font-bold">Unggah Dokumentasi</span>
           </button>

        </div>
      </div>
    </div>
  );
}
