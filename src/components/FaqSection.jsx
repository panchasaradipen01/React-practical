import { useState } from "react";

const faqs = [
    {
        question: "האם השירות באמת חינם?",
        answer:
            "כן. חלק מהכלים מוצעים בחינם, וחלק במחיר סמלי כדי לכסות עלויות עבודה.",
    },
    {
        question: "איך אני יודע שהמידע שלי בטוח?",
        answer:
            "אנחנו משתמשים בסטנדרטים הגבוהים ביותר של אבטחת מידע והצפנה, והפרטים שלך לא מועברים לאף גורם ללא אישורך.",
    },
    {
        question: "כמה זמן זה לוקח לתהליכים שאני מבצע דרך בירוקליק?",
        answer:
            "רוב התהליכים לוקחים בין 3 ל–10 דקות של מילוי פרטים, ואנחנו עושים את השאר מאחורי הקלעים.",
    },
    {
        question: "האם אפשר לעשות את זה מהנייד?",
        answer:
            "בטח. המערכת מותאמת גם למחשב וגם למובייל, ומאפשרת לכם להשלים את התהליך מכל מקום.",
    },
    {
        question: "איך אני מקבל את המסמכים?",
        answer:
            "בתום התהליך תקבלו את המסמך מוכן כקובץ שניתן להוריד, להדפיס או לשלוח בדוא\"ל.",
    },
    {
        question: "האם יש נציג אנושי אם אני צריך עזרה?",
        answer:
            "כן. אפשר לפנות אלינו בצ'אט או במייל, ואחד מאנשי הצוות שלנו ישמח לעזור.",
    },
    {
        question: "מה קורה אם אני צריך עזרה נוספת אחרי התהליך?",
        answer:
            "אנחנו כאן ללוות אתכם גם אחרי שליחת המסמך, וניתן לחזור אלינו בכל שאלה.",
    },
];

const FaqSection = () => {
    const [openIndex, setOpenIndex] = useState(0);

    const handleToggle = (index) => {
        setOpenIndex((prev) => (prev === index ? null : index));
    };

    return (
        <section className="bg-[#FFF7FD] py-20 lg:py-24" dir="ltr">
            <div className="w-full max-w-5xl mx-auto px-4">
                <h2 className="text-center text-3xl lg:text-4xl font-bold mb-10 lg:mb-12">
                    <span className="bg-gradient-to-l from-[#FF3F8F] via-[#C252FF] to-[#3093FF] bg-clip-text text-transparent">
                        שאלות
                    </span>
                    <span className="text-[#161634]">שאולי יש לכם </span>
                </h2>

                <div className="space-y-3">
                    {faqs.map((item, index) => {
                        const isOpen = openIndex === index;

                        return (
                            <button
                                key={item.question}
                                type="button"
                                onClick={() => handleToggle(index)}
                                className="w-full text-right"
                            >
                                <div className="flex items-stretch rounded-[22px] bg-white shadow-sm hover:shadow-md transition-shadow">
                                    <div className="flex items-center justify-center px-8 min-w-[80px]">
                                        <div className="relative w-5 h-5">
                                            <span
                                                className={`absolute left-1/2 top-1/2 h-5 w-[2px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF3F8F] transition-opacity ${isOpen ? "opacity-0" : "opacity-100"}`}
                                            />
                                            <span className="absolute left-1/2 top-1/2 h-[2px] w-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF3F8F]" />
                                        </div>
                                    </div>

                                    <div className="flex-1 py-4 lg:py-5 pr-0 pl-6 border-r border-[#F4E6F2]">
                                        <p className="text-base lg:text-lg font-medium text-[#161634] mb-1">{item.question}</p>
                                        <div className={`overflow-hidden transition-[max-height,opacity] duration-300 ${isOpen ? "max-h-40 opacity-100" : "max-h-0 opacity-0"}`}>
                                            <p className="text-sm lg:text-base text-[#6B6B80] mt-1">{item.answer}</p>
                                        </div>
                                    </div>
                                </div>
                            </button>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default FaqSection;
