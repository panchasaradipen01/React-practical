const ContactSection = () => (
  <section className="w-full max-w-5xl mx-auto px-4 lg:px-0 py-16 lg:py-20" dir="rtl">
    <h2 className="text-center text-3xl lg:text-5xl font-bold text-[#0D0B2E] leading-snug mb-4">
      נשמח לדבר אתכם, השאירו
      <br className="hidden lg:block" />
      פרטים ונחזור אליכם בהקדם.
    </h2>

    <p className="text-center text-sm lg:text-base text-[#4B4B63] max-w-3xl mx-auto">
      אנחנו מייצרים עבורכם את כל הטפסים בעזרת מערכת חכמה וחדשנית וחוסכים לכם את כל הכאב ראש והבירוקרטיה
    </p>

    <form className="mt-8 flex flex-col lg:flex-row items-stretch gap-3 lg:gap-4">
      <input
        type="text"
        placeholder="שם"
        className="flex-1 rounded-full bg-white border border-[#E5E5F0] px-6 lg:px-8 py-3.5 lg:py-4 text-right text-sm lg:text-base outline-none focus:border-[#FF3F8F] focus:ring-1 focus:ring-[#FF3F8F]"
      />
      <input
        type="tel"
        placeholder="טלפון"
        className="flex-1 rounded-full bg-white border border-[#E5E5F0] px-6 lg:px-8 py-3.5 lg:py-4 text-right text-sm lg:text-base outline-none focus:border-[#FF3F8F] focus:ring-1 focus:ring-[#FF3F8F]"
      />
      <button
        type="submit"
        className="lg:w-[160px] rounded-lg bg-[#FF3F8F] px-6 py-5 text-sm font-semibold text-white hover:bg-[#ff227c] transition-colors shadow-sm"
      >
        שליחה
      </button>
    </form>
  </section>
);

export default ContactSection;

