import Link from 'next/link';
import { ReactNode } from 'react';

export default function UserLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[#F8FAFB] flex flex-col w-full">
      {/* Top Header - Matching Locofy 'event-0c-frame-header-top-pb' */}
      <header className="w-full h-[72px] bg-white border-b border-gray-200 shadow-sm flex items-center justify-between px-8 sticky top-0 z-50">
        <div className="flex items-center">
           <Link href="/" className="text-2xl font-bold text-[#004778] tracking-tight">PILAR</Link>
        </div>
        
        <div className="flex items-center gap-6">
           <button className="text-gray-500 hover:text-[#004778] transition relative">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>
              {/* Notification dot */}
              <span className="absolute max-h-3 max-w-3 top-0 right-0 p-[5px] bg-red-500 rounded-full border-2 border-white"></span>
           </button>
           
           <button className="text-gray-500 hover:text-[#004778] transition">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
           </button>
           
           <div className="flex items-center gap-3 pl-4 border-l border-gray-200 cursor-pointer">
              <img src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=264" alt="Bruno Mars Avatar" className="w-10 h-10 rounded-full object-cover border-2 border-transparent hover:border-[#004778] transition" />
              <div className="hidden md:flex flex-col">
                 <span className="text-sm font-bold text-[#191C1D]">Relawan Bruno</span>
                 <span className="text-xs font-medium text-gray-500">Anggota Aktif</span>
              </div>
           </div>
        </div>
      </header>

      <div className="flex flex-1 w-full overflow-hidden">
        {/* Sidebar - Matching Locofy 'event-0c-frame-aside-side-ok' */}
        <aside className="w-[280px] bg-white border-r border-gray-100 shadow-sm flex flex-col justify-between shrink-0 h-[calc(100vh-72px)] sticky top-[72px] overflow-y-auto pb-6">
          <nav className="flex flex-col gap-2 px-4 py-8">
            <Link href="/user/dashboard" className="flex items-center gap-3 px-4 py-3 rounded-full hover:bg-blue-50 text-gray-600 hover:text-[#004778] transition">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>
              <span className="font-semibold text-sm">Dashboard</span>
            </Link>
            
            <Link href="/user/events" className="flex items-center gap-3 px-4 py-3 rounded-full hover:bg-blue-50 text-gray-600 hover:text-[#004778] transition shadow-sm">
              <svg width="20" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
              <span className="font-semibold text-sm">Event</span>
            </Link>
            
            <Link href="/user/dokumentasi" className="flex items-center gap-3 px-4 py-3 rounded-full hover:bg-blue-50 text-gray-600 hover:text-[#004778] transition">
              <svg width="18" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></svg>
              <span className="font-semibold text-sm">Unggah Dokumentasi</span>
            </Link>

            <Link href="/user/sertifikat" className="flex items-center gap-3 px-4 py-3 rounded-full hover:bg-blue-50 text-gray-600 hover:text-[#004778] transition">
               <svg width="22" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 15l-3 3-3-3v-8h6v8z"></path><circle cx="12" cy="7" r="4"></circle></svg>
              <span className="font-semibold text-sm">Sertifikat</span>
            </Link>

            <Link href="/user/profile" className="flex items-center gap-3 px-4 py-3 rounded-full hover:bg-blue-50 text-gray-600 hover:text-[#004778] transition">
               <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
              <span className="font-semibold text-sm">Profil</span>
            </Link>
          </nav>
          
          <div className="mx-4 mt-8 bg-blue-50/50 backdrop-blur-sm rounded-2xl p-4 border border-blue-100 flex flex-col gap-4">
             <div className="flex items-center gap-3">
                <img src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=264" alt="user" className="w-8 h-8 rounded-full border border-gray-200 object-cover" />
                <div className="flex flex-col">
                   <span className="text-[12px] font-bold text-[#0C4A6E] font-['Inter'] leading-none">Zaidan Abdullah</span>
                   <span className="text-[10px] text-gray-500 font-['Inter'] mt-1">Admin Coordinator</span>
                </div>
             </div>
             <button className="w-full py-2 bg-red-50 hover:bg-red-100 text-[#BA1A1A] text-[10px] font-bold font-['Inter'] rounded-full transition">
               LOGOUT
             </button>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 w-full flex flex-col p-8 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
