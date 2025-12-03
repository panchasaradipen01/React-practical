const logos = Array.from({ length: 8 });

const LogoCarousel = () => (
  <section className="relative w-full py-12 lg:py-16 overflow-hidden bg-white mt-12">
    <div className="relative">
      <div className="absolute right-0 top-0 bottom-0 w-40 bg-gradient-to-l from-white via-white to-transparent z-20 pointer-events-none" />
      <div className="absolute left-0 top-0 bottom-0 w-40 bg-gradient-to-r from-white via-white to-transparent z-20 pointer-events-none" />

      <div className="overflow-hidden">
        <div className="flex gap-8 will-change-transform" style={{ animation: "logoScroll 25s linear infinite" }}>
          {[0, 1].map((setIndex) => (
            <div className="flex gap-8 shrink-0" key={`logo-set-${setIndex}`}>
              {logos.map((_, index) => (
                <div
                  key={`logo-${setIndex}-${index}`}
                  className="w-32 h-20 bg-gray-200 rounded-lg flex items-center justify-center shrink-0 opacity-90 hover:opacity-100 transition-opacity"
                >
                  <span className="text-gray-400 text-xs">Logo {index + 1}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default LogoCarousel;

