'use client';

import { useState } from 'react';

const sections = ['Education', 'Licensure', 'Certifications'];

export default function ProfessionalBackground() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="min-h-[50vh] bg-[#EFECE6] px-6 pt-20">

      <div className="mx-auto max-w-4xl">
        <h1 className="mb-20 text-center text-4xl font-medium text-[#2F3B1F] md:text-5xl">
          My Professional Background
        </h1>

        <div className="border-t border-[#2F3B1F]">
          {sections.map((title, index) => (
            <div
              key={title}
              className="border-b border-[#2F3B1F]"
            >
              <button
                onClick={() =>
                  setOpenIndex(openIndex === index ? null : index)
                }
                className="flex w-full items-center justify-between py-6 text-left text-2xl text-[#2F3B1F]"
              >
                <span>{title}</span>
                <span className="text-3xl leading-none">
                  {openIndex === index ? '–' : '+'}
                </span>
              </button>

              {openIndex === index && (
                <div className="pb-6 text-[#2F3B1F]/80">
                  <p>Content goes here</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
