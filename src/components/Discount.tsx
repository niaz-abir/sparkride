// components/Discount.tsx
export default function Discount() {
  return (
    <section className="bg-[#033d0b] mt-14 text-center py-24 px-6 rounded-lg shadow-md">
      <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
        Up to 20% Discount for this Month&apos;s Wash
      </h2>
      <p className="text-white/80 max-w-2xl mx-auto mb-6 text-sm md:text-base">
        Enjoy huge discounts this month on our premium wash services. Car wash,
        interior cleanup, spot-free finish, and more available!
      </p>
      <button className="bg-white text-[#033d0b] font-semibold py-3 px-8 rounded-lg shadow hover:bg-gray-100 transition">
        Book Now
      </button>
    </section>
  );
}
