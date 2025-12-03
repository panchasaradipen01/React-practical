const tools = [
    {
        label: "חינם",
        title: "בדיקת החזר מחברת הביטוח",
        description: "בדיקה חכמה של כל ההחזרים והזכויות שמגיעים לכם. מסמך מיידי המבוסס על מידע שתזינו ושאלון קצר.",
    },
    {
        label: "חינם",
        title: "תהליך הגשת תביעה קטנה",
        description: "מסמך מיידי המבוסס על מידע שתזינו עם שאלון קצר של 3–5 דקות שמסביר צעד-אחר-צעד.",
    },
    {
        label: "50 ש\"ח",
        title: "הכנת מכתב לבנקים",
        description: "ניסוח מקצועי של מכתבים לבנקים ולגורמים נוספים בשפה ברורה ומדויקת.",
    },
    {
        label: "חינם",
        title: "בדיקת החזר כסף לשכירים",
        description: "בדיקה מהירה של זכאותכם להחזרי מס והטבות שונות, עם מסמך מסכם ברור.",
    },
];

const ToolsSection = () => (
    <section className="w-full max-w-7xl mx-auto px-6 lg:px-12 py-20 lg:py-24" dir="rtl">
        <div className="flex flex-col lg:flex-row-reverse items-start gap-12 lg:gap-16">
            <div className="w-full lg:w-[65%]">
                <div className="relative flex flex-col gap-10">
                    <div className="relative grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
                        {tools.slice(0, 2).map((tool) => (
                            <div key={tool.title} className="relative flex justify-center">
                                <div
                                    className="bg-white shadow-lg w-full max-w-[360px] h-[320px] px-10 pt-12 pb-10 flex flex-col items-center text-center"
                                    style={{ clipPath: "polygon(50% 0%, 100% 22%, 100% 78%, 50% 100%, 0% 78%, 0% 22%)", borderRadius: "32px" }}
                                >
                                    <span className="absolute top-6 rounded-full bg-[#F4F5FF] px-4 py-1 text-xs font-medium text-[#5C6AC4]">
                                        {tool.label}
                                    </span>
                                    <h3 className="mt-6 mb-3 text-lg lg:text-xl font-bold text-[#161634]">{tool.title}</h3>
                                    <p className="text-sm text-[#656577] leading-relaxed mb-6">{tool.description}</p>
                                    <button className="mt-auto text-sm font-semibold text-[#FF3F8F] flex items-center gap-1">
                                        <span>התחילו עכשיו</span>
                                        <span className="text-lg">←</span>
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="relative grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 lg:mt-4">
                        {tools.slice(2).map((tool, index) => (
                            <div key={tool.title} className={`relative flex justify-center lg:translate-y-6 ${index === 1 ? "" : ""}`}>
                                <div
                                    className="w-full max-w-[360px] h-[320px] bg-white px-10 pt-12 pb-10 flex flex-col items-center text-center shadow-[0_18px_50px_rgba(0,0,0,0.18)]"
                                    style={{ clipPath: "polygon(50% 0%, 100% 22%, 100% 78%, 50% 100%, 0% 78%, 0% 22%)", borderRadius: "32px" }}
                                >
                                    <span className={`absolute top-6 rounded-full px-4 py-1 text-xs font-medium ${tool.label === "50 ש\"ח" ? "bg-[#FFE9F2] text-[#FF3F8F]" : "bg-[#F4F5FF] text-[#5C6AC4]"}`}>
                                        {tool.label}
                                    </span>
                                    <h3 className="mt-6 mb-3 text-lg lg:text-xl font-bold text-[#161634]">{tool.title}</h3>
                                    <p className="text-sm text-[#656577] leading-relaxed mb-6">{tool.description}</p>
                                    <button className="mt-auto text-sm font-semibold text-[#FF3F8F] flex items-center gap-1">
                                        <span>התחילו עכשיו</span>
                                        <span className="text-lg">←</span>
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="w-full lg:w-[35%] text-right pt-4">
                <h2 className="text-2xl lg:text-3xl xl:text-4xl font-bold mb-4">
                    <span className="bg-gradient-to-l from-[#FF3F8F] via-[#C252FF] to-[#3093FF] bg-clip-text text-transparent">הכלים שלנו</span>
                </h2>
                <p className="lg:text-lg text-[#303042] leading-relaxed">
                    הכלים שלנו מייצרים עבורכם את כל מה שאתם צריכים בקלות ומהירות, כלים נוספים ייכנסו בהמשך.
                </p>
            </div>
        </div>
    </section>
);

export default ToolsSection;

