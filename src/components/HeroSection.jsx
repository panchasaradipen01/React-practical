const HeroSection = () => (
    <section className="relative w-full max-w-7xl mx-auto px-6 lg:px-12 py-12 lg:py-20" dir="rtl">
        <div className="absolute -top-40 -left-40 lg:-top-60 lg:-left-60">
            <div className="absolute w-[800px] h-[800px] rounded-full border border-[#E5E7EB]" />
            <div className="absolute w-[700px] h-[700px] rounded-full border border-[#E5E7EB] top-[50px] left-[50px]" />
            <div className="absolute w-[600px] h-[600px] rounded-full border border-[#E5E7EB] top-[100px] left-[100px]" />

            <div className="absolute top-[200px] left-[200px] lg:top-[300px] lg:left-[300px] w-64 h-64 z-10 rotate-[30deg] origin-center">
                <svg viewBox="0 0 200 200" className="w-full h-full">
                    <path d="M20 50 L180 100 L20 150 Z" fill="#FF3F8F" />
                </svg>
            </div>

            <div className="absolute top-[300px] left-[650px] lg:top-[350px] lg:left-[650px] w-20 h-14 bg-white rounded-xl shadow-lg flex items-center justify-center z-20">
                <span className="text-xs font-extrabold tracking-wider text-gray-900">DOCX</span>
            </div>

            <div className="absolute top-[520px] left-[580px] lg:top-[600px] lg:left-[580px] w-14 h-14 bg-white rounded-xl shadow-lg flex items-center justify-center z-20">
                <svg className="w-7 h-7 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
            </div>

            <div className="absolute top-[600px] left-[200px] lg:top-[680px] lg:left-[200px] w-16 h-14 bg-white rounded-xl shadow-lg flex items-center justify-center z-20">
                <svg className="w-7 h-7 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
            </div>

            <div className="absolute top-[300px] left-[150px] lg:top-[350px] lg:left-[150px] w-14 h-14 bg-white rounded-xl shadow-lg flex items-center justify-center z-20">
                <svg className="w-7 h-7 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
            </div>
        </div>

        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
            <div className="w-full lg:w-1/2 flex flex-col items-end text-right space-y-6">
                <div className="flex items-center justify-end w-full">
                    <div className="inline-flex items-center gap-2 rounded-full bg-[#FFE9F5] px-5 py-2 border border-[#FF3F8F]/20 text-xs font-medium text-[#FF3F8F]">
                        פלטפורמת AI לתהליכים בירוקרטיים
                    </div>
                </div>

                <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight w-full">
                    <span className="text-[#161634]">פחות בירוקרטיה,</span>
                    <br />
                    <span className="text-[#FF3F8F]">יותר כסף</span>{" "}
                    <span className="bg-gradient-to-l from-[#3093FF] to-[#C252FF] bg-clip-text text-transparent">בכיס שלך.</span>
                </h1>

                <p className="text-base lg:text-lg text-[#303042] leading-relaxed max-w-lg w-full">
                    בירוקליק מאחדת את כל הכלים שיעזרו לך לקבל את מה שמגיע לך – פשוט, חכם ובמינימום מאמץ.
                </p>

                <div className="flex justify-end w-full pt-2">
                    <button className="rounded-lg bg-[#FF3F8F] px-8 py-3 text-sm font-semibold text-white hover:bg-[#ff227c] transition-colors shadow-lg">
                        התחילו עכשיו
                    </button>
                </div>
            </div>
        </div>
    </section>
);

export default HeroSection;

