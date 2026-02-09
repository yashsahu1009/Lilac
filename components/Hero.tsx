import Image from "next/image"

export default function Hero() {
  return (
    <section className="bg-[#FBF7F2]">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-16">

          {/* IMAGE */}
          <div className="flex justify-center lg:justify-start">
            <div className="relative 
  w-[320px] h-[460px] 
  sm:w-[420px] sm:h-[700px] 
  lg:w-[520px] lg:h-[700px] 
  overflow-hidden rounded-t-full">
  
  <Image
    src="/Hero.jpg"
    alt="Lilac flowers"
    fill
    className="object-cover"
    priority
  />
</div>

          </div>

          {/* TEXT */} 
          
          <div className="text-center lg:text-left lg:pl-20 xl:pl-32 -mt-20 lg:-mt-32">

  <h1 className="text-[#1F3A1F] text-5xl sm:text-6xl lg:text-7xl leading-tight font-serif">
    Live your life <br /> in full bloom
  </h1>

  <p className="mt-8 text-[#1F3A1F] text-lg sm:text-xl">
    Therapy for Adults in Minneapolis, MN.
  </p>

  <div className="mt-12">
    <button className="inline-flex items-center gap-2 border border-[#1F3A1F] px-10 py-5 text-base tracking-wide text-[#1F3A1F] hover:bg-[#1F3A1F] hover:text-white transition">
      CONNECT WITH ME <span>→</span>
    </button>
  </div>
</div>

        </div>
      </div>
    </section>
  )
}
