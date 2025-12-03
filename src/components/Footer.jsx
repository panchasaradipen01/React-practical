const Footer = () => (
    <footer dir="rtl" className="bg-white w-full border-t border-[#F2F2FA]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-14">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-12 text-right">
                <div className="flex flex-col items-start space-y-2">
                    <div className="flex items-center gap-2">
                        <span className="text-2xl font-extrabold text-[#FF3F8F]">בירוקליק</span>
                        <span className="text-sm text-[#6A6A85]">↗</span>
                    </div>
                    <p className="text-sm text-[#6A6A85]">בירוקרטיה בקליק</p>
                </div>

                <div>
                    <h4 className="text-sm font-semibold text-[#161634] mb-3">ניווט</h4>
                    <ul className="space-y-2 text-sm text-[#3E3E57]">
                        <li className="hover:text-[#FF3F8F] cursor-pointer">ראשי</li>
                        <li className="hover:text-[#FF3F8F] cursor-pointer">איך זה עובד?</li>
                        <li className="hover:text-[#FF3F8F] cursor-pointer">הכלים שלנו</li>
                        <li className="hover:text-[#FF3F8F] cursor-pointer">לקוחות משתפים</li>
                        <li className="hover:text-[#FF3F8F] cursor-pointer">שאלות תשובות</li>
                    </ul>
                </div>

                <div>
                    <h4 className="text-sm font-semibold text-[#161634] mb-3">פרטיות</h4>
                    <ul className="space-y-2 text-sm text-[#3E3E57]">
                        <li className="hover:text-[#FF3F8F] cursor-pointer">תקנון שימוש</li>
                        <li className="hover:text-[#FF3F8F] cursor-pointer">מדיניות פרטיות</li>
                        <li className="hover:text-[#FF3F8F] cursor-pointer">עוגיות</li>
                        <li className="hover:text-[#FF3F8F] cursor-pointer font-semibold">בירוקליק 2025 · כל הזכויות שמורות</li>
                    </ul>
                </div>

                <div>
                    <h4 className="text-sm font-semibold text-[#161634] mb-3">יצירת קשר</h4>
                    <p className="text-sm text-[#3E3E57]">shushanran@gmail.com</p>
                </div>
            </div>
        </div>
    </footer>
);

export default Footer;
