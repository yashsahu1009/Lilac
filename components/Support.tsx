import Image from "next/image"

export default function SupportSection() {
  return (
    <section className="bg-[#D6D4DD]">
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[85vh]">

        {/* LEFT IMAGE */}
        <div className="relative min-h-[420px] lg:min-h-full">
          <Image
            src="/support.jpg"
            alt="Woman sitting calmly"
            fill
            priority
            className="object-cover"
          />
        </div>

        {/* RIGHT CONTENT */}
        <div className="flex flex-col justify-center px-8 sm:px-16 lg:px-24 py-20 text-[#1F3A1F]">

          <h2 className="font-serif text-4xl sm:text-5xl leading-tight mb-8">
            You don’t have to do this <br /> all alone.
          </h2>

          <p className="text-base sm:text-lg mb-8">
            If you are facing any of these, there’s hope:
          </p>

          <ul className="space-y-4 text-base sm:text-lg list-disc list-inside mb-10">
            <li>Persistent feelings of sadness or hopelessness</li>
            <li>Trouble focusing or making decisions</li>
            <li>Difficulty maintaining relationships</li>
            <li>Feeling constantly exhausted or unmotivated</li>
            <li>A pervasive sense of being overwhelmed</li>
          </ul>

          <p className="text-base sm:text-lg mb-14 max-w-xl">
            With empathy and guidance, we’ll work together to navigate
            the challenges life throws your way.
          </p>

          {/* CTA */}
          <div className="border-t border-[#1F3A1F]/40 pt-8">
            <button className="text-sm tracking-wide font-medium uppercase hover:opacity-70 transition">
              WORK WITH ME →
            </button>
          </div>

        </div>
      </div>
    </section>
  )
}
