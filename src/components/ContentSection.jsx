const articles = [
    {
        id: 1,
        tag: "ביטוח",
        tagColor: "bg-[#FFEBAF]",
        readTime: "זמן קריאה: 8 דקות",
        title: "מדריך מקיף: זכויות צרכנים בתביעות 2024",
        description:
            "כל מה שצריך לדעת על הזכויות שלכם, חוק ההגנה לצרכן והגשת תביעות.",
    },
    {
        id: 2,
        tag: "טיפים",
        tagColor: "bg-[#F8C3FF]",
        readTime: "זמן קריאה: 8 דקות",
        title: "מדריך מקיף: זכויות צרכנים בתביעות 2024",
        description:
            "כל מה שצריך לדעת על הזכויות שלכם, חוק ההגנה לצרכן והגשת תביעות.",
    },
    {
        id: 3,
        tag: "טיפים",
        tagColor: "bg-[#F8C3FF]",
        readTime: "זמן קריאה: 8 דקות",
        title: "מדריך מקיף: זכויות צרכנים בתביעות 2024",
        description:
            "כל מה שצריך לדעת על הזכויות שלכם, חוק ההגנה לצרכן והגשת תביעות.",
    },
];

const ContentSection = () => (
    <section className="w-full max-w-7xl mx-auto px-4 lg:px-12 py-16 lg:py-24" dir="rtl">
        <h2 className="text-center text-3xl lg:text-4xl font-bold mb-12">
            <span className="text-[#161634]">קצת תוכן </span>
            <span className="bg-gradient-to-l from-[#FF3F8F] via-[#C252FF] to-[#3093FF] bg-clip-text text-transparent">שבטוח</span>
            <span className="text-[#161634]"> יעניין אתכם</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {articles.map((article) => (
                <div key={article.id} className="flex flex-col rounded-[28px] bg-white shadow-[0_18px_40px_rgba(15,23,42,0.10)] overflow-hidden">
                    <div className="h-56 lg:h-64 w-full overflow-hidden">
                        <img
                            src="https://images.pexels.com/photos/7643749/pexels-photo-7643749.jpeg?auto=compress&cs=tinysrgb&w=1200"
                            alt={article.title}
                            className="w-full h-full object-cover"
                        />
                    </div>

                    <div className="flex flex-col flex-1 px-8 pt-5 pb-7 text-right">
                        <div className="mb-4 flex justify-between" dir="ltr">
                            <p className="text-xs text-[#B0B0C2] mb-3">{article.readTime}</p>
                            <span className={`inline-flex items-center justify-center rounded-full px-5 py-1 text-xs font-semibold text-[#161634] ${article.tagColor}`}>
                                {article.tag}
                            </span>
                        </div>

                        <h3 className="text-lg lg:text-xl font-bold text-[#161634] leading-snug mb-3">{article.title}</h3>
                        <p className="text-sm lg:text-base text-[#55556B] leading-relaxed">{article.description}</p>
                    </div>
                </div>
            ))}
        </div>
    </section>
);

export default ContentSection;
