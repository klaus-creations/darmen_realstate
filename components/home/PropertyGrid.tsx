import React from "react";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

const PropertyGrid: React.FC = () => {
  const featuredProperty = {
    price: "$930,000",
    address: "789 Lombard Street, San Francisco, CA 94133",
    sqft: "2,225",
    beds: 3,
    baths: 2,
    image: "/images/property1.jpg"
  };

  const gridProperties = [
    { id: 1, image: "/images/property6.jpg", price: "$1,250,000", beds: 4, baths: 3 },
    { id: 2, image: "/images/property3.jpg", price: "$890,000", beds: 3, baths: 2 },
    { id: 3, image: "/images/property4.jpg", price: "$2,100,000", beds: 5, baths: 4 },
    { id: 4, image: "/images/property5.jpg", price: "$750,000", beds: 2, baths: 2 },
    { id: 5, image: "/images/property7.jpg", price: "$1,850,000", beds: 4, baths: 3 },
    { id: 6, image: "/images/property8.jpg", price: "$995,000", beds: 3, baths: 2 },
  ];

  return (
    <section className="">
      <div className="flex flex-col justify-between items-start mb-12">
        <h2 className="text-3xl md:text-4xl  font-extrabold leading-[1.1]">
          Discover Your Perfect <br />
          <span className="text-[#C28D4E]">Property Match</span>
        </h2>
        <p className="max-w-4xl text-gray-700 text-sm leading-relaxed mt-4">
          Discover Your Perfect Property Match with our expert team, dedicated
          to finding the ideal home or investment in California, San Francisco,
          and Miami. We combine deep market knowledge with personalized service
          to ensure a seamless real estate experience tailored to your needs.
          Trust us to guide you every step of the way.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Main Big Card */}
        <div className="relative group rounded-lg overflow-hidden aspect-4/3 lg:aspect-auto">
          <Image
            src={featuredProperty.image}
            width={700}
            height={800}
            alt="Feature Property"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />

          <div className="absolute bottom-6 left-6 right-6 bg-white/80 backdrop-blur-md rounded-3xl p-6 flex justify-between items-end">
            <div className="space-y-3">
              <div className="text-3xl font-extrabold text-[#1A1A1A]">
                {featuredProperty.price}
              </div>
              <div className="text-sm text-gray-600 font-medium">
                {featuredProperty.address}
              </div>
            </div>

            <div className="flex flex-col items-end space-y-4">
              <button className="bg-[#C28D4E] p-3 rounded-full text-white hover:bg-[#A6753D] transition-colors">
                <ArrowUpRight size={24} />
              </button>
              <div className="flex gap-4 text-[11px] font-bold text-gray-500">
                <div className="text-center">
                  <div className="text-black text-sm">{featuredProperty.sqft}</div>
                  <div>Sq. Ft</div>
                </div>
                <div className="text-center">
                  <div className="text-black text-sm">{featuredProperty.beds}</div>
                  <div>Beds</div>
                </div>
                <div className="text-center">
                  <div className="text-black text-sm">{featuredProperty.baths}</div>
                  <div>Baths</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Small Cards Grid */}
        <div className="grid grid-cols-2 gap-6">
          {gridProperties.map((property) => (
            <div key={property.id} className="relative rounded-lg overflow-hidden aspect-square group">
              <Image
                src={property.image}
                alt={`Property ${property.id}`}
                width={400}
                height={400}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />

              {/* Hover overlay with details */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                <div className="text-white font-bold text-lg mb-1">{property.price}</div>
                <div className="flex gap-3 text-white/80 text-xs">
                  <span>{property.beds} Beds</span>
                  <span>•</span>
                  <span>{property.baths} Baths</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PropertyGrid;
