import Image from "next/image"

export default function Specialties() {
  return (
    <section className="bg-[#FBF7F2] py-24">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">

        {/* Heading */}
        <h2 className="text-center font-serif text-[#1F3A1F] text-4xl sm:text-5xl mb-20">
          My Specialties
        </h2>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          
          {/* Card 1 */}
          <div className="border border-[#1F3A1F]/60 bg-[#EFEAE3] p-8 flex flex-col">
            <h3 className="font-serif text-[#1F3A1F] text-xl mb-4">
              Self-Esteem
            </h3>

            <p className="text-[#1F3A1F] text-sm leading-relaxed mb-10">
              Building a strong sense of self-worth is key to living a fulfilled
              life. Let&apos;s work together to bolster your self-esteem.
            </p>

            <div className="relative mx-auto mt-auto w-56 h-56 rounded-full overflow-hidden">
              <Image
                src="/image1.png"
                alt="Self esteem"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Card 2 */}
          <div className="border border-[#1F3A1F]/60 bg-[#EFEAE3] p-8 flex flex-col">
            <h3 className="font-serif text-[#1F3A1F] text-xl mb-4">
              Relationships
            </h3>

            <p className="text-[#1F3A1F] text-sm leading-relaxed mb-10">
              Navigating relationships can be complex. I'm here to guide you
              through these complexities to help you form healthier connections.
            </p>

            <div className="relative mx-auto mt-auto w-56 h-56 rounded-full overflow-hidden">
              <Image
                src="/image2.png"
                alt="Relationships"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Card 3 */}
          <div className="border border-[#1F3A1F]/60 bg-[#EFEAE3] p-8 flex flex-col">
            <h3 className="font-serif text-[#1F3A1F] text-xl mb-4">
              Burnout
            </h3>

            <p className="text-[#1F3A1F] text-sm leading-relaxed mb-10">
              Feeling overwhelmed by your career is more common than you think.
              Together, we’ll identify strategies to manage and prevent burnout.
            </p>

            <div className="relative mx-auto mt-auto w-56 h-56 rounded-full overflow-hidden">
              <Image
                src="/image3.png"
                alt="Burnout"
                fill
                className="object-cover"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
