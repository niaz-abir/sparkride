"use client";

import {
  FaCarSide,
  FaWater,
  FaPumpSoap,
  FaWind,
  FaSprayCan,
  FaBrush,
} from "react-icons/fa";

const services = [
  {
    icon: <FaCarSide className="text-4xl text-[#03440C]" />,
    title: "Exterior Wash",
    description:
      "Thorough exterior wash to remove dirt, dust, and grime for a spotless shine.",
  },
  {
    icon: <FaPumpSoap className="text-4xl text-[#03440C]" />,
    title: "Interior Cleaning",
    description:
      "Vacuuming and deep cleaning of seats, carpets, and dashboard for a fresh feel.",
  },
  {
    icon: <FaWater className="text-4xl text-[#03440C]" />,
    title: "Underbody Wash",
    description:
      "High-pressure wash to clean and protect the underside of your car from rust.",
  },
  {
    icon: <FaSprayCan className="text-4xl text-[#03440C]" />,
    title: "Wax & Polish",
    description:
      "Premium waxing and polishing service to give your car a glossy, protected finish.",
  },
  {
    icon: <FaWind className="text-4xl text-[#03440C]" />,
    title: "Dry & Shine",
    description:
      "Quick dry with microfiber and shine treatment for a streak-free sparkling look.",
  },
  {
    icon: <FaBrush className="text-4xl text-[#03440C]" />,
    title: "Detailing Service",
    description:
      "Comprehensive detailing inside and out for a showroom-ready appearance.",
  },
];

export default function Services() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-6">
        {/* Section Heading */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-[#033d0b] ">Our Services</h2>
          <p className="text-gray-600 text-[18px] mt-2">
            Explore our professional car washing services designed to keep your
            vehicle<br></br> spotless, protected, and shining like new.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <div
              key={index}
              className="p-6 bg-white rounded-xl shadow-md border hover:shadow-lg transition-shadow duration-300"
            >
              <div className="mb-4">{service.icon}</div>
              <h3 className="text-xl font-semibold text-[#03440C]">
                {service.title}
              </h3>
              <p className="mt-2 text-gray-600">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
