import Link from 'next/link';

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex w-full bg-[#f8fafb]">
      {/* Left Section - Image & Overlay */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-[#004778] flex-col justify-between p-16">
        <img 
          src="https://images.unsplash.com/photo-1582967277409-66953ca07920?q=80&w=1470" 
          alt="Coastal landscape" 
          className="absolute inset-0 w-full h-full object-cover mix-blend-multiply opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#004778]/80 via-[#004778]/20 to-transparent"></div>
        
        {/* Top Logo */}
        <div className="relative z-10">
          <span className="text-white text-3xl font-extrabold tracking-tight">PILAR</span>
        </div>
        
        {/* Left Heading & Copy */}
        <div className="relative z-10 text-white flex flex-col gap-6 mb-16">
          <h1 className="text-[72px] font-extrabold leading-tight">
            Mulai Aksi <br/> Nyatamu.
          </h1>
          <p className="text-[18px] font-normal leading-[29px] max-w-md">
            Bergabunglah dengan ribuan penjaga samudra untuk memulihkan ekosistem pesisir dan melindungi keanekaragaman hayati laut Indonesia.
          </p>
          
          {/* Volunteers Counter */}
          <div className="flex items-center gap-6 mt-6">
             <div className="flex -space-x-4">
                <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=100" alt="Avatar 1" className="w-[72px] h-[72px] rounded-full border-4 border-[#004778] object-cover shadow-md z-10" />
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100" alt="Avatar 2" className="w-[72px] h-[72px] rounded-full border-4 border-[#004778] object-cover shadow-md z-20" />
                <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=100" alt="Avatar 3" className="w-[72px] h-[72px] rounded-full border-4 border-[#004778] object-cover shadow-md z-30" />
                <div className="w-[72px] h-[72px] rounded-full border-4 border-[#004778] bg-[#e1e3e4] text-[#004778] flex items-center justify-center font-bold text-sm shadow-md z-40">
                   +2k
                </div>
             </div>
             <p className="text-white text-sm font-medium w-48">
               Relawan telah bergabung bulan ini
             </p>
          </div>
        </div>
      </div>

      {/* Right Section - Register Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-[#f8fafb] relative">
        <div className="w-full max-w-[448px] flex flex-col">
          
          {/* Header */}
          <div className="flex flex-col gap-2 mb-8">
            <h2 className="text-[30px] font-bold text-[#191c1d]">Buat Akun Baru</h2>
            <p className="text-[#414750] text-[16px] font-normal">Langkah awal untuk kontribusi bagi laut kita.</p>
          </div>

          {/* Form */}
          <form className="flex flex-col gap-6">
            
            {/* Nama Lengkap */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold text-[#414750] uppercase tracking-wide">Nama Lengkap</label>
              <div className="relative">
                 <input 
                   type="text" 
                   className="w-full py-4 px-5 pl-12 rounded-full bg-[#E1E3E4]/50 border-none focus:ring-2 focus:ring-[#004778] outline-none text-[#191c1d]"
                   placeholder="John Doe"
                 />
                 <svg className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
              </div>
            </div>

            {/* Email */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold text-[#414750] uppercase tracking-wide">Email</label>
              <div className="relative">
                 <input 
                   type="email" 
                   className="w-full py-4 px-5 pl-12 rounded-full bg-[#E1E3E4]/50 border-none focus:ring-2 focus:ring-[#004778] outline-none text-[#191c1d]"
                   placeholder="nama@email.com"
                 />
                 <svg className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
              </div>
            </div>
            
            {/* Password */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold text-[#414750] uppercase tracking-wide">Password</label>
              <div className="relative">
                 <input 
                   type="password" 
                   className="w-full py-4 px-5 pl-12 pr-12 rounded-full bg-[#E1E3E4]/50 border-none focus:ring-2 focus:ring-[#004778] outline-none text-[#191c1d]"
                   placeholder="••••••••"
                 />
                 <svg className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
                 <button type="button" className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                 </button>
              </div>
            </div>

            {/* Konfirmasi Password */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold text-[#414750] uppercase tracking-wide">Konfirmasi Password</label>
              <div className="relative">
                 <input 
                   type="password" 
                   className="w-full py-4 px-5 pl-12 pr-12 rounded-full bg-[#E1E3E4]/50 border-none focus:ring-2 focus:ring-[#004778] outline-none text-[#191c1d]"
                   placeholder="••••••••"
                 />
                 <svg className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
                 <button type="button" className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                 </button>
              </div>
            </div>

            {/* Checkbox */}
            <div className="flex items-start gap-4 mt-2">
               <input type="checkbox" className="mt-1 w-5 h-5 border-gray-300 rounded text-[#004778] focus:ring-[#004778]" />
               <label className="text-sm font-normal text-[#414750] leading-tight">
                  Saya menyetujui <span className="font-semibold text-[#004778] cursor-pointer hover:underline">Syarat & Ketentuan</span> serta <span className="font-semibold text-[#004778] cursor-pointer hover:underline">Kebijakan Privasi</span> PILAR.
               </label>
            </div>

            {/* Button */}
            <button 
              type="submit" 
              className="mt-6 w-full flex justify-center py-4 px-4 rounded-full text-white bg-gradient-to-r from-[#004778] to-[#005f9e] shadow-[0_10px_15px_-3px_rgba(0,71,120,0.2)] text-[16px] font-bold hover:opacity-90 transition"
            >
              Daftar Sekarang
            </button>
            
            {/* Footer Form */}
            <div className="flex items-center justify-center gap-2 mt-4">
               <span className="text-[14px] text-[#414750]">Sudah punya akun?</span>
               <Link href="/login" className="text-[14px] font-semibold text-[#004778] hover:underline">
                  Masuk
               </Link>
            </div>
            
          </form>
          
          {/* Copyright Subfooter */}
          <div className="mt-16 text-center">
             <p className="text-[12px] text-[#717781] uppercase tracking-tight">
                © 2024 PILAR. Penjaga Samudra, Masa Depan Bangsa.
             </p>
          </div>
          
        </div>
      </div>
    </div>
  );
}
