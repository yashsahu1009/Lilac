export default function Footer() {
  return (
    <footer className="bg-[#FBF7F1] text-[#2F3B1F]">
      {/* Top section */}
      <div className="mx-auto max-w-7xl px-8 py-24">
        <div className="grid grid-cols-1 gap-16 md:grid-cols-3">
          {/* Left */}
          <div>
            <h3 className="mb-6 text-3xl font-medium">
              Lilac Template
            </h3>

            <address className="not-italic space-y-2 text-base">
              <p>123 Example Road</p>
              <p>Minneapolis, MN</p>
            </address>

            <div className="mt-6 space-y-2">
              <a
                href="mailto:email@example.com"
                className="block underline underline-offset-4"
              >
                email@example.com
              </a>
              <a
                href="tel:5555555555"
                className="block underline underline-offset-4"
              >
                (555) 555-5555
              </a>
            </div>
          </div>

          {/* Middle */}
          <div>
            <h4 className="mb-6 text-2xl font-medium">
              Hours
            </h4>

            <p className="mb-2">Monday – Friday</p>
            <p>10am – 6pm</p>
          </div>

          {/* Right */}
          <div className="md:text-right">
            <h4 className="mb-6 text-2xl font-medium">
              Find
            </h4>

            <ul className="space-y-2">
              {['Home', 'Contact', 'Blog'].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="underline underline-offset-4"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="bg-[#E6E1D9] px-6 py-12 text-center text-sm">
        <div className="mb-6 flex flex-wrap justify-center gap-x-6 gap-y-2">
          {[
            'Privacy & Cookies Policy',
            'Good Faith Estimate',
            'Website Terms & Conditions',
            'Disclaimer',
          ].map((item) => (
            <a
              key={item}
              href="#"
              className="underline underline-offset-4"
            >
              {item}
            </a>
          ))}
        </div>

        <p className="mb-8">
          Website Template Credits:{' '}
          <a
            href="#"
            className="underline underline-offset-4"
          >
            Go Bloom Creative
          </a>
        </p>

        <p>
          All Rights Reserved © 2024 Your Business Name Here, LLC.
        </p>
      </div>
    </footer>
  );
}
