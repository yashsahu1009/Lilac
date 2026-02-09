import Image from "next/image"

export default function AboutLilac() {
  return (
    <section className="bg-[#EFEAE2]">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-16 py-24 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

        {/* LEFT CONTENT */}
        <div className="max-w-xl">
          <h2 className="font-serif text-[#1F3A1F] text-4xl sm:text-5xl mb-8">
            Hi, I’m Lilac.
          </h2>

          <p className="text-[#1F3A1F] text-base sm:text-lg leading-relaxed mb-10">
            I'm committed to providing a safe and supportive environment
            where we can explore your thoughts, feelings, and behaviors.
            With empathy and guidance, we'll work together to navigate the
            challenges life throws your way.
          </p>

          <button className="inline-flex items-center gap-2 border border-[#1F3A1F] px-8 py-4 text-sm tracking-wide text-[#1F3A1F] hover:bg-[#1F3A1F] hover:text-white transition">
            LET’S CHAT <span>→</span>
          </button>
        </div>

        {/* RIGHT IMAGES */}
        <div className="relative flex justify-center lg:justify-end">

          {/* Main Arch Image */}
          <div className="relative w-[300px] h-[420px] sm:w-[360px] sm:h-[520px] rounded-t-full overflow-hidden">
            <Image
                src="/back.jpg"
              alt="Lilac flowers"
              fill
            //   className="object-cover"
              priority
            />
          </div>

          {/* Overlapping Circle Image */}
          <div className="absolute -bottom-10 -right-6 w-[160px] h-[160px] sm:w-[200px] sm:h-[200px] rounded-full overflow-hidden border-4 border-[#EFEAE2]">
            <Image
              src="/image5.jpg"
              alt="White flowers"
              fill
              className="object-cover"
            />
          </div>

        </div>
      </div>
    </section>
  )
}
