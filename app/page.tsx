"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

// ຮູບພາບສໍາລັບ Gallery
const images = [
  "/images/1.jpg", "/images/2.jpg", "/images/3.jpg", "/images/4.jpg", "/images/5.jpg",
];

export default function Home() {
  const [current, setCurrent] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  useEffect(() => {
    if (!isAutoPlay) return;
    const interval = setInterval(() => {
      setCurrent((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(interval);
  }, [isAutoPlay]);

  const prevSlide = () => {
    setIsAutoPlay(false);
    setCurrent(current === 0 ? images.length - 1 : current - 1);
  };

  const nextSlide = () => {
    setIsAutoPlay(false);
    setCurrent(current === images.length - 1 ? 0 : current + 1);
  };

  const goToSlide = (index: number) => {
    setIsAutoPlay(false);
    setCurrent(index);
  };

  return (
    <main className="font-sans">
      {/* Hero Section */}
      <section className="relative h-screen w-full overflow-hidden">
        <Image
          src="/images/1.jpg"
          alt="ນ້ຳຕົກກວາງຊີ"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/50 flex flex-col justify-center items-center text-center px-4">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 drop-shadow-lg">
            ນ້ຳຕົກກວາງຊີ
          </h1>
          <p className="text-white text-xl md:text-3xl mb-8 max-w-3xl">
            ເວັບໄຊທ໌ຂໍ້ມູນການທ່ອງທ່ຽວຫຼວງພະບາງ
          </p>
          <div className="flex flex-wrap gap-5 justify-center">
            <Link href="/places" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl shadow-lg transition transform hover:scale-105">
              ສະຖານທີ່
            </Link>
            <Link href="/map" className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-xl shadow-lg transition transform hover:scale-105">
              ແຜນທີ່
            </Link>
            <Link href="/review" className="bg-amber-500 hover:bg-amber-600 text-white px-8 py-4 rounded-xl shadow-lg transition transform hover:scale-105">
              ຄວາມຄິດເຫັນ
            </Link>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-20 px-4 md:px-20 bg-gray-50">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-8 text-blue-600">
          ຮູບພາບຂອງນ້ຳຕົກ
        </h2>
        <div className="relative max-w-5xl mx-auto">
          <div className="relative h-[400px] md:h-[500px] rounded-xl overflow-hidden shadow-lg">
            {images.map((img, idx) => (
              <div
                key={idx}
                className={`absolute inset-0 transition-all duration-700 ease-in-out ${idx === current ? "opacity-100 scale-100" : "opacity-0 scale-105"
                  }`}
              >
                <Image src={img} alt={`ນ້ຳຕົກ ${idx + 1}`} fill className="object-cover" />
              </div>
            ))}
          </div>

          {/* Buttons */}
          <button onClick={prevSlide} className="absolute top-1/2 left-4 transform -translate-y-1/2 bg-white p-3 rounded-full shadow-lg hover:scale-110 transition">
            ◀
          </button>
          <button onClick={nextSlide} className="absolute top-1/2 right-4 transform -translate-y-1/2 bg-white p-3 rounded-full shadow-lg hover:scale-110 transition">
            ▶
          </button>

          {/* Dots */}
          <div className="flex justify-center mt-4 gap-2">
            {images.map((_, idx) => (
              <button
                key={idx}
                onClick={() => goToSlide(idx)}
                className={`rounded-full transition-all ${idx === current ? "w-10 h-3 bg-blue-600" : "w-3 h-3 bg-gray-300 hover:bg-gray-400"
                  }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 px-6 md:px-20 bg-white">
        <h2 className="text-4xl md:text-5xl font-bold text-center text-green-600 mb-6">
          ກ່ຽວກັບນ້ຳຕົກ
        </h2>
        <p className="text-center text-gray-700 text-xl max-w-3xl mx-auto mb-12">
          ນ້ຳຕົກກວາງຊີ ຕັ້ງຢູ່ຫ່າງຈາກເມືອງຫຼວງພະບາງ 30 ກິໂລແມັດ ແລະເປັນຈຸດທ່ອງທ່ຽວຍອດນິຍົມ
        </p>

        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div className="p-6 bg-blue-50 rounded-xl shadow-lg hover:shadow-xl transition transform hover:scale-105">
            <h3 className="font-bold mb-2">📍 ທີ່ຕັ້ງ</h3>
            <p>ເມືອງຊຽງເງິນ, ແຂວງຫຼວງພະບາງ</p>
          </div>
          <div className="p-6 bg-green-50 rounded-xl shadow-lg hover:shadow-xl transition transform hover:scale-105">
            <h3 className="font-bold mb-2">⏰ ເວລາເປີດ</h3>
            <p>08:00 - 17:30 ທຸກມື້</p>
          </div>
          <div className="p-6 bg-amber-50 rounded-xl shadow-lg hover:shadow-xl transition transform hover:scale-105">
            <h3 className="font-bold mb-2">💵 ລາຄາ</h3>
            <p>40,000 ກີບ / ຄົນ</p>
          </div>
        </div>
      </section>

      {/* Call to Action / Footer */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-green-600 text-white text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">ພ້ອມທີ່ຈະມາສຳຫຼວດ?</h2>
        <Link href="/places" className="inline-block bg-white text-blue-600 px-10 py-4 rounded-xl shadow-lg hover:scale-105 transition">
          ເລີ່ມຕົ້ນ
        </Link>
      </section>
    </main>
  );
}
