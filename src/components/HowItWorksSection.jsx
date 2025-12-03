const steps = [
  {
    title: "מילוי פרטים",
    description: "הזינו את פרטי התביעה ותתארו את המקרה בליווי בוט AI חכם שמנחה אתכם בכל שלב.",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
      />
    ),
  },
  {
    title: "צירוף מסמכים",
    description: "העלו מסמכים ותמונות בקלות ובמהירות.",
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
    ),
  },
  {
    title: "הגשה וסיום",
    description: "סקירה סופית ותשלום מאובטח והגשה מקוונת של התביעה.",
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    ),
  },
];

const HowItWorksSection = () => (
  <section className="relative w-full max-w-7xl mx-auto px-6 lg:px-12 py-16 lg:py-24" dir="ltr">
    <div className="mb-12 lg:mb-16 flex justify-end">
      <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold text-right">
        <span className="text-[#161634]">איך זה עובד?</span>{" "}
        <span className="bg-gradient-to-l from-[#FF3F8F] to-[#C252FF] bg-clip-text text-transparent">פשוט.</span>
      </h2>
    </div>

    <div className="flex flex-col lg:flex-row items-center lg:items-start justify-between gap-12 lg:gap-16">
      <div className="w-full lg:w-1/2 flex justify-center lg:justify-start mt-20">
        <div className="relative w-full max-w-[500px] aspect-square flex items-center justify-center">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="absolute w-[600px] h-[600px] rounded-full border border-[#E5E7EB]" />
            <div className="absolute w-[500px] h-[500px] rounded-full border border-[#E5E7EB]" />
            <div className="absolute w-[400px] h-[400px] rounded-full border border-[#E5E7EB]" />
          </div>

          <div className="relative z-10 w-[350px] h-[350px] rounded-full border-2 border-[#E5E7EB] bg-white flex items-center justify-center overflow-hidden shadow-lg">
            <img
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&h=600&fit=crop&crop=faces"
              alt="Woman using laptop"
              className="w-full h-full object-cover rounded-full"
              onError={(e) => {
                const img = e.currentTarget;
                img.src = "https://via.placeholder.com/600x600/E5E7EB/9CA3AF?text=Woman+with+Laptop";
              }}
            />
          </div>
        </div>
      </div>

      <div className="w-full lg:w-1/2 flex flex-col gap-8 items-end text-right" dir="rtl">
        {steps.map((step, index) => (
          <div key={step.title} className="flex flex-col items-end text-right space-y-3 mt-4">
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium text-[#FF3F8F]">שלב {index + 1}</span>
              <div className="w-12 h-12 rounded-2xl bg-purple-50 border border-purple-200 flex items-center justify-center">
                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {step.icon}
                </svg>
              </div>
            </div>
            <h3 className="text-xl lg:text-2xl font-bold text-[#161634] w-full">{step.title}</h3>
            <p className="text-base text-[#303042] leading-relaxed max-w-md">{step.description}</p>
          </div>
        ))}

        <div className="flex justify-end w-full mt-6">
          <button className="rounded-full bg-[#FF3F8F] px-10 py-3.5 text-sm font-semibold text-white shadow-[0_18px_40px_rgba(255,63,143,0.45)] hover:bg-[#ff227c] transition-colors">
            התחילו עכשיו
          </button>
        </div>
      </div>
    </div>
  </section>
);

export default HowItWorksSection;

