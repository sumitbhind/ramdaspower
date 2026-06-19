"use client";

import { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, EffectFade } from "swiper/modules";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

const BACKEND = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5000";

interface Slide {
  _id: string;
  title: string;
  subtitle: string;
  image: string;
  bgColor: string;
  link: string;
  buttonText: string;
  position: string;
  isActive: boolean;
}

const DEFAULT_SLIDES: Slide[] = [
  {
    _id: "default-1",
    title: "SMART POWER. SMARTER FUTURE.",
    subtitle: "Schneider Electric Authorized Distributor",
    image: "/images/banner/banner_1.png",
    bgColor: "#f26b31",
    link: "",
    buttonText: "",
    position: "hero",
    isActive: true,
  },
  {
    _id: "default-2",
    title: "",
    subtitle: "",
    image: "/images/banner/banner_25.png",
    bgColor: "#f26b31",
    link: "",
    buttonText: "",
    position: "hero",
    isActive: true,
  },
];

export default function Hero() {
  const [slides, setSlides] = useState<Slide[]>(DEFAULT_SLIDES);

  useEffect(() => {
    const fetchBanners = () => {
      fetch(`${BACKEND}/api/banners?position=hero`)
        .then((r) => r.json())
        .then((json) => {
          if (json.status === "success" && json.data && json.data.length > 0) {
            setSlides(json.data);
          }
        })
        .catch(() => {});
    };
    fetchBanners();
    window.addEventListener("focus", fetchBanners);
    return () => window.removeEventListener("focus", fetchBanners);
  }, []);

  return (
    <section className="relative w-full h-[300px] sm:h-[450px] md:h-[600px] lg:h-[700px] xl:h-[780px] bg-gray-900 overflow-hidden">
      <Swiper
        modules={[Autoplay, Pagination, EffectFade]}
        effect="fade"
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
          el: ".swiper-pagination",
        }}
        loop={true}
        className="w-full h-full"
      >
        {slides.map((slide, index) => {
          const titleParts = slide.title
            ? slide.title
                .split(".")
                .map((p) => p.trim())
                .filter(Boolean)
            : [];
          return (
            <SwiperSlide key={slide._id || index} className="relative w-full h-full">
              <div className="relative w-full h-full">
                {slide.image ? (
                  <img
                    src={slide.image}
                    alt={slide.title || `Hero Slide ${index + 1}`}
                    className="w-full h-full object-cover object-center absolute inset-0"
                  />
                ) : (
                  <div className="w-full h-full absolute inset-0" style={{ backgroundColor: slide.bgColor }} />
                )}
                <div className="absolute inset-0 bg-black/10" />

                {/* Slogan Text Overlay */}
                {titleParts.length > 0 && (
                  <div className="absolute left-[5%] top-[10%] sm:top-[15%] md:top-[12%] lg:top-[10%] flex flex-col space-y-2 sm:space-y-3 md:space-y-4 max-w-[90%] sm:max-w-xl z-20 font-outfit">
                    {titleParts.map((part, pIdx) => (
                      <div
                        key={pIdx}
                        className="inline-block bg-[#3DAE4C] text-white px-4 py-2 sm:px-6 sm:py-3 md:px-8 md:py-4 rounded-md shadow-lg transform -skew-x-6 self-start"
                      >
                        <h2 className="text-xl sm:text-3xl md:text-5xl lg:text-6xl font-black tracking-wide uppercase italic transform skew-x-6">
                          {part}.
                        </h2>
                      </div>
                    ))}
                    {slide.subtitle && (
                      <div className="text-white bg-black/30 backdrop-blur-sm border border-white/10 px-3 py-1.5 rounded self-start font-semibold text-xs sm:text-sm tracking-wider uppercase font-inter">
                        {slide.subtitle}
                      </div>
                    )}
                    {slide.buttonText && slide.link && (
                      <a
                        href={slide.link}
                        className="inline-block bg-[#f26b31] hover:bg-[#d4581f] text-white px-6 py-3 rounded-lg text-sm font-semibold self-start transition-colors font-inter shadow-md"
                      >
                        {slide.buttonText}
                      </a>
                    )}
                  </div>
                )}
              </div>
            </SwiperSlide>
          );
        })}

        {/* Custom Pagination container placed at bottom */}
        <div className="absolute bottom-6 left-0 right-0 z-30 flex justify-center">
          <div className="swiper-pagination"></div>
        </div>
      </Swiper>
    </section>
  );
}

