import Image from "next/image";

export default function AboutSection() {
  return (
    <section className="bg-[#EDE8E2]">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2">

        {/* LEFT CONTENT */}
        <div className="px-6 lg:px-20 py-20 flex flex-col  ">
          <h2 className="font-serif text-[#1F3A1F] text-4xl sm:text-5xl leading-tight">
            Live a fulfilling life.
          </h2>

          <p className="mt-8 text-[#1F3A1F] text-lg max-w-xl">
            Life can be challenging—especially when you're trying to balance
            your personal and professional life.
          </p>

          <p className="mt-6 text-[#1F3A1F] text-lg max-w-xl">
            It's easy to feel like you're alone in facing these challenges,
            but I want you to know that I'm here to help.
          </p>

          <div className="mt-16 pt-6 border-t border-[#1F3A1F]/40">
            <button className="inline-flex items-center gap-2 text-sm tracking-wide text-[#1F3A1F] hover:opacity-70 transition">
              GET IN TOUCH <span>→</span>
            </button>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="relative w-full max-w-[780px] aspect-[3/4] lg:aspect-auto lg:h-full">
  <Image
    src="/Hero1.jpg"
    alt="Lifestyle flatlay"
    fill
    className="object-cover"
    priority
  />
</div>


      </div>
    </section>
  );
}
