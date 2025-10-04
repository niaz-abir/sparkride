"use client";

import Image from "next/image";
import image1 from "../../public/images/process.jpg";
import { FaCarSide } from "react-icons/fa";

const features = [
  {
    name: "Eco-Friendly Wash",
    description:
      "We use water-saving techniques and biodegradable products to keep your car and the planet clean.",
  },
  {
    name: "Quick Detailing",
    description:
      "Our fast detailing service gives your vehicle a spotless finish in minutes without compromising quality.",
  },
  {
    name: "Premium Wax Finish",
    description:
      "Enjoy a glossy, protective finish that keeps your car shining longer and safe from dirt and UV rays.",
  },
];

export default function Process() {
  return (
    <section id="about" className="relative bg-white overflow-hidden mt-16">
      <div className="max-w-7xl mx-auto">
        {/* Left content area */}
        <div className="relative z-10 pb-8 bg-white sm:pb-16 md:pb-20 lg:max-w-2xl lg:w-full lg:pb-28 xl:pb-32">
          {/* Diagonal SVG divider */}
          <svg
            className="hidden lg:block absolute right-0 inset-y-0 h-full w-48 text-white transform translate-x-1/2"
            fill="currentColor"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <polygon points="50,0 100,0 50,100 0,100" />
          </svg>

          <main className="mt-10 mx-auto max-w-7xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-20 lg:px-8 xl:mt-28">
            <div className="sm:text-center lg:text-left">
              {/* Headings */}
              <h2 className="text-base font-semibold leading-7 text-[#30914c]">
                Shine Smarter
              </h2>
              <p className="mt-2 text-3xl font-bold tracking-tight text-[#03440C] sm:text-4xl">
                Experience Professional Car Care
              </p>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Our car wash service is built around modern equipment, skilled
                professionals, and eco-conscious methods that deliver the best
                shine in less time.
              </p>

              {/* Feature list */}
              <dl className="mt-10 max-w-xl space-y-8 text-base leading-7 text-gray-600 lg:max-w-none">
                {features.map((feature, index) => (
                  <div key={index} className="relative pl-9">
                    <dt className=" flex gap-2 text-[20px] items-center font-semibold text-gray-900">
                      <FaCarSide /> {feature.name}
                    </dt>
                    <dd className="inline"> — {feature.description}</dd>
                  </div>
                ))}
              </dl>

              {/* Buttons */}
              <button className="w-full h-14 mt-4 bg-[#033d0b] hover:bg-[#132836] border-none rounded-md text-[18px] text-white font-bold transition-all duration-300">
                Book Now
              </button>
            </div>
          </main>
        </div>
      </div>

      {/* Right image */}
      <div className="lg:absolute  lg:block lg:inset-y-0 lg:right-0 lg:w-1/2  items-center justify-center">
        <Image
          className="w-full object-cover object-center sm:h-[20rem] md:h-[24rem] lg:h-[30rem] xl:h-[34rem] rounded-l-xl"
          src={image1}
          alt="Car Wash Service"
          width={1000}
          height={700}
          priority
        />
      </div>
    </section>
  );
}
