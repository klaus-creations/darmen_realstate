
import Image from 'next/image';
import React from 'react';

const AboutUs: React.FC = () => {
  return (
    <section className="bg-[#1A1A1A] rounded-lg overflow-hidden flex flex-col md:flex-row">
      <div className="flex-1 p-8 md:p-12 space-y-8">
        <h2 className="text-3xl lg:text-5xl font-bold text-white leading-tight">
          About <span className="text-[#C28D4E]">Us</span>
        </h2>
        <div className="space-y-6 text-gray-200 text-lg [40px]l[40px]eading-relaxed max-w-2xl">
          <p>
            Housify: your trusted partner in the world of real estate!
            We take pride in offering top-notch services for buying, selling,
            and renting properties in the most sought-after areas—California, San Francisco, and Miami.
          </p>
          <p>
            Our agency specializes in finding the perfect homes and commercial properties for our clients. We believe that every transaction marks the beginning of a long-term relationship. Our team of experienced agents is committed to guiding you through every step of the process, from initial consultation to closing the deal. Your satisfaction is our top priority, and we strive to exceed your expectations with transparency, professionalism, and attention to detail.
          </p>
        </div>
      </div>
      <div className="flex-1 h-[400px] md:h-[60vh] overflow-hidden">
        <Image
          src="/images/property2.jpg"
          alt="Agents"
          width={400}
          height={400}
          className="w-full h-full object-cover grayscale-[0.2]"
        />
      </div>
    </section>
  );
};

export default AboutUs;
