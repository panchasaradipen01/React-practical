const Header = () => (
  <header className="relative z-20 w-full px-6 lg:px-12 py-6" dir="rtl">
    <div className="flex items-center justify-between max-w-7xl mx-auto">
      <div className="flex flex-col items-end text-right">
        <h1 className="text-xl font-bold text-[#FF3F8F]">בירוקליק</h1>
        <p className="text-xs text-[#FF3F8F]/70 mt-0.5">בירוקרטיה בקליק</p>
      </div>

      <nav className="hidden md:flex items-center gap-8 text-sm text-[#161634] absolute left-1/2 -translate-x-1/2">
        <button className="hover:text-[#FF3F8F] transition-colors">ראשי</button>
        <button className="flex items-center gap-1 hover:text-[#FF3F8F] transition-colors">
          הכלים שלנו
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
        <button className="hover:text-[#FF3F8F] transition-colors">הבלוג שלנו</button>
        <button className="hover:text-[#FF3F8F] transition-colors">תקנון שימוש</button>
      </nav>

      <button className="rounded-lg bg-[#FF3F8F] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#ff227c] transition-colors shadow-sm">
        התחילו עכשיו
      </button>
    </div>
  </header>
);

export default Header;

