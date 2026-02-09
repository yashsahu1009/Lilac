 export default function GetStarted() {
  return (
    <section className="flex h-[50vh] items-center justify-center bg-[#7E7A46] px-6">
      <div className="mx-auto max-w-3xl text-center text-white">
        <h2 className="mb-6 text-4xl font-medium md:text-5xl">
          Get started today.
        </h2>

        <p className="mx-auto mb-12 max-w-2xl text-lg leading-relaxed text-white/90">
          Ready to take the first step towards a happier, healthier you?
          <br />
          Contact me to book your first session. I look forward to starting this
          therapeutic journey with you.
        </p>

        <button className="inline-flex items-center gap-3 border border-white px-8 py-4 text-sm tracking-widest transition hover:bg-white hover:text-[#7E7A46]">
          GET IN TOUCH <span className="text-lg">→</span>
        </button>
      </div>
    </section>
  );
}
