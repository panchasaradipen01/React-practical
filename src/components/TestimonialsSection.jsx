const testimonials = [
  {
    name: "הלני זר",
    role: "הכינה מכתב לתביעה קטנה",
    quote:
      "לא ידעתי איך בכלל להתחיל לכתוב מכתב לתביעה קטנה. בירוקליק הנחתה אותי שלב אחרי שלב וייצרה בשבילי מכתב שנראה כאילו נכתב על ידי עורך דין.",
    avatar: "https://i.pravatar.cc/80?img=47",
  },
  {
    name: "דניאל מתיתיהו",
    role: "קיבל החזר מחברת ביטוח",
    quote:
      "המערכת של בירוקליק חסכה לי שעות של ניסיונות להבין איך לנוסח מכתב לביטוח. כמה שאלות קצרות ובום, יצא מכתב מוכן לשליחה.",
    avatar: "https://i.pravatar.cc/80?img=12",
  },
  {
    name: "סהר מזרחי",
    role: "הכין מכתב לבית משפט",
    quote:
      "במקום לשבת שעות מול דף ריק, נכנסתי לבירוקליק ותוך דקות היה לי מכתב מסודר וברור להגשה לבית המשפט. השפה מקצועית אבל מובנת.",
    avatar: "https://i.pravatar.cc/80?img=33",
  },
];

const stats = [
  { value: "1.2 מיליון ₪", label: "כסף שנכנס ללקוחות בירוקליק" },
  { value: "4 דקות", label: "זמן ממוצע בתהליך" },
  { value: "130", label: "תהליכים שהושלמו בהצלחה" },
];

const TestimonialsSection = () => (
  <section className="w-full max-w-7xl mx-auto px-6 lg:px-12 py-20 lg:py-24" dir="ltr">
    <div className="flex flex-col gap-10 lg:gap-14">
      <div className="grid grid-cols-1 lg:grid-cols-[2fr_1.1fr] gap-6 lg:gap-10 items-stretch">
        <div className="bg-[#FFF9FD] rounded-[28px] shadow-md px-8 lg:px-16 py-8 lg:py-10 text-right flex flex-col justify-between">
          <div className="flex justify-end items-center gap-4 mb-6">
            <div>
              <div className="text-sm font-semibold text-[#161634]">{testimonials[0].name}</div>
              <div className="text-xs text-[#8A8A9C]">{testimonials[0].role}</div>
            </div>
            <img src={testimonials[0].avatar} alt={testimonials[0].name} className="w-10 h-10 rounded-full object-cover" />
          </div>
          <p className="text-base leading-relaxed text-[#303042]">{testimonials[0].quote}</p>
        </div>
        <div className="bg-[#FF3F8F] rounded-[28px] shadow-md px-8 lg:px-10 py-8 lg:py-10 text-right text-white flex flex-col justify-center">
          <div className="text-4xl lg:text-5xl font-extrabold leading-tight mb-2">{stats[0].value}</div>
          <div className="text-sm lg:text-base font-medium">{stats[0].label}</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_2fr] gap-6 lg:gap-10 items-stretch">
        <div className="bg-[#FF3F8F] rounded-[28px] shadow-md px-8 lg:px-10 py-10 text-right text-white flex flex-col justify-center">
          <div className="text-5xl lg:text-6xl font-extrabold leading-tight mb-2">{stats[1].value}</div>
          <div className="text-sm lg:text-base font-medium">{stats[1].label}</div>
        </div>
        <div className="bg-[#FFF9FD] rounded-[28px] shadow-md px-8 lg:px-16 py-8 lg:py-10 text-right flex flex-col justify-between">
          <div className="flex justify-end items-center gap-4 mb-6">
            <div>
              <div className="text-sm font-semibold text-[#161634]">{testimonials[1].name}</div>
              <div className="text-xs text-[#8A8A9C]">{testimonials[1].role}</div>
            </div>
            <img src={testimonials[1].avatar} alt={testimonials[1].name} className="w-10 h-10 rounded-full object-cover" />
          </div>
          <p className="text-base leading-relaxed text-[#303042]">{testimonials[1].quote}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[2fr_1.1fr] gap-6 lg:gap-10 items-stretch">
        <div className="bg-[#FFF9FD] rounded-[28px] shadow-md px-8 lg:px-16 py-8 lg:py-10 text-right flex flex-col justify-between">
          <div className="flex justify-end items-center gap-4 mb-6">
            <div>
              <div className="text-sm font-semibold text-[#161634]">{testimonials[2].name}</div>
              <div className="text-xs text-[#8A8A9C]">{testimonials[2].role}</div>
            </div>
            <img src={testimonials[2].avatar} alt={testimonials[2].name} className="w-10 h-10 rounded-full object-cover" />
          </div>
          <p className="text-base leading-relaxed text-[#303042]">{testimonials[2].quote}</p>
        </div>
        <div className="bg-[#FF3F8F] rounded-[28px] shadow-md px-8 lg:px-10 py-8 lg:py-10 text-right text-white flex flex-col justify-center">
          <div className="text-5xl lg:text-6xl font-extrabold leading-tight mb-2">{stats[2].value}</div>
          <div className="text-sm lg:text-base font-medium">{stats[2].label}</div>
        </div>
      </div>
    </div>
  </section>
);

export default TestimonialsSection;

