const awards = [
  '/Нагороди/av1.jpg.pagespeed.ce.aQKRQpy8Ha.jpg',
  '/Нагороди/av2.jpg.pagespeed.ce.DIeRCMXRYJ.jpg',
  '/Нагороди/av3.jpg.pagespeed.ce.e9a2G-VhBx.jpg',
  '/Нагороди/av4.jpg.pagespeed.ce.e8uTvAF7I1.jpg',
  '/Нагороди/av5.jpg.pagespeed.ce.jWU0rdiMSm.jpg',
  '/Нагороди/av6.jpg.pagespeed.ce.SfrEhbLRO4.jpg',
  '/Нагороди/av7.jpg.pagespeed.ce.yUDJn1rPOs.jpg',
]

export default function AwardsSection() {
  return (
    <section className="py-16 bg-white">
      <div className="container-wide">
        <div className="flex items-center gap-6 mb-10">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#315EFB] whitespace-nowrap">
            Нагороди та досягнення
          </span>
          <div className="h-px flex-1 bg-gray-100" />
        </div>

        {/* Mobile: marquee */}
        <div className="block md:hidden overflow-hidden">
          <div className="flex gap-3 animate-marquee">
            {[...awards, ...awards].map((src, i) => (
              <div
                key={i}
                className="flex-shrink-0 w-28 h-28 bg-white border border-gray-100 rounded-xl flex items-center justify-center p-3"
              >
                <img src={src} alt="" className="w-full h-full object-contain" />
              </div>
            ))}
          </div>
        </div>

        {/* Desktop: grid */}
        <div className="hidden md:block rounded-xl overflow-hidden border border-gray-100">
          <div className="grid grid-cols-7 gap-px bg-gray-100">
            {awards.map((src, i) => (
              <div
                key={i}
                className="bg-white flex items-center justify-center p-5 aspect-square"
              >
                <img
                  src={src}
                  alt=""
                  className="w-full h-full object-contain transition-all duration-300"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
