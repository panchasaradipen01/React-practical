const reasons = [
  {
    title: "טכנולוגיה",
    description: "בינה מלאכותית שעובדת בשבילכם, לא להפך.",
  },
  {
    title: "חיסכון",
    description: "בזמן, באנרגיה ובכסף שמגיע לכם.",
  },
  {
    title: "פשטות",
    description: "הופכים תהליכים בירוקרטיים מסובכים לקלים וברורים.",
  },
];

const ReasonsSection = () => (
  <section className="relative w-full max-w-7xl mx-auto px-6 lg:px-12 py-16 lg:py-24" dir="rtl">
    <div className="text-center mb-12 lg:mb-16">
      <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold text-center">
        <span className="text-[#161634]">כל הסיבות</span>{" "}
        <span className="bg-gradient-to-l from-[#FF3F8F] to-[#C252FF] bg-clip-text text-transparent">לבחור בנו</span>
      </h2>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
      {reasons.map((reason) => (
        <div key={reason.title} className="flex flex-col items-center text-center space-y-4">
          <div className="w-16 h-16 rounded-xl bg-[#FF3F8F] flex items-center justify-center">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          <h3 className="text-xl lg:text-2xl font-bold text-[#161634]">{reason.title}</h3>
          <p className="text-base text-[#303042] leading-relaxed">{reason.description}</p>
        </div>
      ))}
    </div>
  </section>
);

export default ReasonsSection;

