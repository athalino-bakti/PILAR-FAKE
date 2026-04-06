import Link from 'next/link';

export default function LoginPage() {
  return (
    <div className="min-h-screen flex w-full bg-[#f8fafb]">
      {/* Left Section - Image & Overlay */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-[#004778] flex-col justify-between p-20">
        <img 
          src="https://images.unsplash.com/photo-1615886754753-2ce52ffb7625?q=80&w=1470" 
          alt="Coastal landscape" 
          className="absolute inset-0 w-full h-full object-cover mix-blend-multiply opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#004778]/60 to-transparent"></div>
        
        {/* Logo or Icon top left */}
        <div className="relative z-10 flex gap-3 items-center">
          <div className="bg-gradient-to-br from-[#004778] to-[#005f9e] w-12 h-12 rounded-full flex items-center justify-center shadow-2xl">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
          </div>
          <span className="text-white text-3xl font-extrabold tracking-tight">PILAR</span>
        </div>
        
        {/* Left Heading */}
        <div className="relative z-10 text-white flex flex-col gap-6">
          <h1 className="text-[48px] font-extrabold mb-4 leading-[60px] max-w-md">Jernihkan Masa Depan Laut Kita.</h1>
          <p className="text-[18px] font-medium leading-[29px] max-w-md">Mari bergabung dalam platform manajemen partisipasi relawan dan pelaporan sampah pesisir.</p>
          
          <div className="flex gap-10 mt-10">
             <div className="flex flex-col">
                <span className="text-3xl font-bold">4K+</span>
                <span className="text-sm font-normal">Relawan Aktif</span>
             </div>
             <div className="flex flex-col">
                <span className="text-3xl font-bold">120+</span>
                <span className="text-sm font-normal">Pantai Dibersihkan</span>
             </div>
          </div>
        </div>
      </div>

      {/* Right Section - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-white relative">
        <div className="w-full max-w-[448px] flex flex-col gap-10">
          
          {/* Header */}
          <div className="flex flex-col gap-2">
            <h2 className="text-[30px] font-bold text-[#191c1d]">Selamat Datang Kembali</h2>
            <p className="text-[#414750] text-[16px] font-medium">Masuk untuk melanjutkan aktivitas Anda.</p>
          </div>

          {/* Tab Match from CSS (.login-se-frame-tab-switcher0w) */}
          <div className="flex gap-8 border-b border-gray-200">
             <button className="pb-4 text-[#004778] text-[14px] font-semibold border-b-2 border-[#004778] tracking-wide relative">
                Relawan
             </button>
             <button className="pb-4 text-[#414750] text-[14px] font-semibold tracking-wide">
                Admin
             </button>
          </div>

          {/* Form */}
          <form className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold text-[#414750]">Alamat Email</label>
              <div className="relative">
                 <input 
                   type="email" 
                   className="w-full py-[18px] px-5 pl-12 rounded-[48px] bg-[#E1E3E4]/50 border-none focus:ring-2 focus:ring-[#004778] outline-none text-[#191c1d]"
                   placeholder="Masukkan email Anda"
                 />
                 <svg className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
              </div>
            </div>
            
            <div className="flex flex-col gap-2 relative">
              <div className="flex justify-between items-center w-full">
                <label className="text-xs font-semibold text-[#414750]">Kata Sandi</label>
                <Link href="#" className="text-xs font-semibold text-[#004778] hover:underline">Lupa password?</Link>
              </div>
              <div className="relative">
                 <input 
                   type="password" 
                   className="w-full py-[18px] px-5 pl-12 rounded-[48px] bg-[#E1E3E4]/50 border-none focus:ring-2 focus:ring-[#004778] outline-none text-[#191c1d]"
                   placeholder="Masukkan kata sandi"
                 />
                 <svg className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
              </div>
            </div>

            <div className="flex items-center gap-3">
               <input type="checkbox" className="w-5 h-5 border-gray-300 rounded text-[#004778] focus:ring-[#004778]" />
               <label className="text-sm font-medium text-[#414750]">Ingat saya selama 30 hari</label>
            </div>

            <button 
              type="submit" 
              className="mt-4 w-full flex justify-center py-4 px-4 rounded-[9999px] text-white bg-gradient-to-r from-[#004778] to-[#005f9e] shadow-[0_10px_15px_-3px_rgba(0,71,120,0.2)] text-[16px] font-semibold hover:opacity-90 transition"
            >
              Masuk
            </button>
            
            <div className="flex flex-col items-center gap-8 mt-2">
               <div className="flex items-center justify-between w-full">
                  <div className="h-[1px] bg-gray-200 flex-1"></div>
                  <span className="px-4 text-xs font-semibold text-[#717781] tracking-[1.2px] uppercase">Atau Masuk Dengan</span>
                  <div className="h-[1px] bg-gray-200 flex-1"></div>
               </div>
               
               <div className="flex gap-4 w-full">
                  <button type="button" className="flex-1 flex justify-center items-center py-3 px-12 border border-gray-200 rounded-full hover:bg-gray-50 transition">
                     <span className="font-semibold text-[#191c1d]">Google</span>
                  </button>
                  <button type="button" className="flex-1 flex justify-center items-center py-3 px-12 border border-gray-200 rounded-full hover:bg-gray-50 transition">
                     <span className="font-semibold text-[#191c1d]">Facebook</span>
                  </button>
               </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
