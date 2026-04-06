import Link from 'next/link';

export default function VerifyOtpPage() {
  return (
    <div className="min-h-screen flex flex-col w-full bg-[#f8fafb]">
      {/* Main Content Area */}
      <main className="flex-grow flex w-full max-w-[1280px] mx-auto min-h-[calc(100vh-80px)]">
        
        {/* Left Section - Image & Overlay */}
        <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-[#004778] flex-col justify-between p-16">
          <img 
            src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1473" 
            alt="Coastal landscape" 
            className="absolute inset-0 w-full h-full object-cover mix-blend-multiply opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#004778]/80 via-[#004778]/40 to-transparent"></div>
          
          <div className="relative z-10 flex flex-col h-full justify-between">
            {/* Top Empty Space or Spacer */}
            <div></div>
            
            {/* Left Heading & Copy */}
            <div className="text-white flex flex-col gap-6 mb-16">
              <h1 className="text-[64px] font-extrabold leading-[72px]">
                Langkah Terakhir <br/> Menuju Aksi <br/> Nyata
              </h1>
              <p className="text-[18px] font-normal leading-[29px] max-w-[448px]">
                Keamanan akun Anda adalah prioritas kami dalam menjaga integritas data konservasi ekosistem laut Indonesia.
              </p>
            </div>

            {/* Bottom Logo */}
            <div className="text-white text-3xl font-extrabold tracking-tight">
              PILAR
            </div>
          </div>
        </div>

        {/* Right Section - OTP Form */}
        <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-[#f8fafb]">
          <div className="w-full max-w-[390px] flex flex-col">
            
            {/* Header */}
            <div className="flex flex-col gap-2 mb-8">
              <h2 className="text-[30px] font-bold text-[#191c1d] leading-[36px]">Verifikasi Akun</h2>
              <p className="text-[#414750] text-[16px] font-normal leading-[24px]">
                Masukkan kode OTP yang dikirimkan ke nomor Anda untuk melanjutkan langkah keamanan.
              </p>
            </div>

            {/* OTP Inputs */}
            <div className="flex flex-col gap-6">
              <div className="flex justify-between items-center gap-3">
                 <input type="text" maxLength={1} className="w-[60px] h-[60px] border border-gray-300 rounded-[16px] bg-white text-center text-2xl font-bold text-[#191C1D] focus:ring-2 focus:ring-[#004778] outline-none" />
                 <input type="text" maxLength={1} className="w-[60px] h-[60px] border border-gray-300 rounded-[16px] bg-white text-center text-2xl font-bold text-[#191C1D] focus:ring-2 focus:ring-[#004778] outline-none" />
                 <input type="text" maxLength={1} className="w-[60px] h-[60px] border border-[#004778] rounded-[16px] bg-blue-50 text-center text-2xl font-bold text-[#191C1D] focus:ring-2 focus:ring-[#004778] outline-none" />
                 <input type="text" maxLength={1} className="w-[60px] h-[60px] border border-gray-300 rounded-[16px] bg-[#E1E3E4]/30 text-center text-2xl font-bold text-[#191C1D] focus:ring-2 focus:ring-[#004778] outline-none" />
                 <input type="text" maxLength={1} className="w-[60px] h-[60px] border border-gray-300 rounded-[16px] bg-[#E1E3E4]/30 text-center text-2xl font-bold text-[#191C1D] focus:ring-2 focus:ring-[#004778] outline-none" />
              </div>

              {/* Countdown Timer */}
              <div className="flex justify-center items-center gap-2">
                 <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                 <span className="text-[#414750] text-[14px] font-medium">Kirim Ulang Kode dalam <span className="text-[#004778] font-bold">01:59</span></span>
              </div>

              {/* Submit Button */}
              <button 
                type="button" 
                className="mt-4 w-full flex justify-center py-4 px-4 rounded-full text-white bg-gradient-to-r from-[#004778] to-[#005f9e] shadow-[0_10px_15px_-3px_rgba(0,71,120,0.2)] text-[16px] font-bold hover:opacity-90 transition"
              >
                Verifikasi
              </button>
            </div>
            
            {/* Footer Links & Back */}
            <div className="mt-8 flex flex-col items-center gap-4">
               <div className="flex items-center justify-center gap-2">
                  <span className="text-[14px] text-[#414750] font-normal">Punya Masalah?</span>
                  <Link href="#" className="flex items-center gap-1 text-[14px] font-semibold text-[#004778] hover:underline">
                     Butuh bantuan? Hubungi CS
                     <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                  </Link>
               </div>
               
               <div className="w-10 h-[2px] bg-gray-200"></div>
               
               <Link href="/register" className="flex items-center gap-2 text-[14px] font-semibold text-[#414750] hover:text-[#004778] transition">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
                  Kembali
               </Link>
            </div>

          </div>
        </div>
      </main>

      {/* Very Bottom Footer */}
      <footer className="w-full flex-shrink-0 bg-white border-t border-gray-200 py-6 px-10 flex flex-col md:flex-row justify-between items-center gap-4">
         <div className="text-[20px] font-bold text-[#004778]">PILAR</div>
         <div className="text-[14px] text-[#717781]">© 2024 PILAR Peduli Laut & Pesisir.</div>
         <div className="flex gap-6 text-[14px] font-semibold text-[#414750]">
            <Link href="#" className="hover:text-[#004778]">Bantuan</Link>
            <Link href="#" className="hover:text-[#004778]">Privasi</Link>
            <Link href="#" className="hover:text-[#004778]">Syarat & Ketentuan</Link>
         </div>
      </footer>
    </div>
  );
}
