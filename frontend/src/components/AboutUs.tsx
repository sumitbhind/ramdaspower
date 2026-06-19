"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const BACKEND = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5000";

const DEFAULTS = {
  heroTitle: "Welcome To Ramdas Power Innovations.",
  heroSubtitle: "Authorized Schneider Electric Distributor for Low Voltage Switchgears",
  intro: "Ramdas Power Innovations (RPI) is a trusted and professionally managed electrical solution provider based in Indore, Madhya Pradesh. As an Authorized Distributor of Schneider Electric Low Voltage Switchgears, we specialize in delivering high-quality, reliable, and energy-efficient electrical distribution products that meet global standards of safety and performance.",
  description: "With an unwavering commitment to excellence, strong industry experience, and a customer-first approach, we have become a preferred supplier for industries, commercial establishments, and infrastructure projects across the region.",
  image: "/ramdas.jpg",
};

export default function AboutUs() {
  const [data, setData] = useState(DEFAULTS);

  useEffect(() => {
    const loadData = async () => {
      try {
        const cmsRes = await fetch(`${BACKEND}/api/cms/about`);
        const cmsJson = await cmsRes.json();
        
        const setRes = await fetch(`${BACKEND}/api/settings`);
        const setJson = await setRes.json();
        
        const cms = cmsJson.data || {};
        const settings = setJson.data || {};

        setData({
          heroTitle: cms.heroTitle || `Welcome To ${settings.businessName || "Ramdas Power Innovations"}.`,
          heroSubtitle: cms.heroSubtitle || settings.tagline || DEFAULTS.heroSubtitle,
          intro: cms.intro || `${settings.businessName || "Ramdas Power Innovations"} is a trusted and professionally managed electrical solution provider based in ${settings.city || "Indore"}, ${settings.state || "Madhya Pradesh"}. As an Authorized Distributor of Schneider Electric Low Voltage Switchgears, we specialize in delivering high-quality, reliable, and energy-efficient electrical distribution products that meet global standards of safety and performance.`,
          description: cms.description || DEFAULTS.description,
          image: cms.image || DEFAULTS.image,
        });
      } catch {
        // Fallback to DEFAULTS
      }
    };

    loadData();
    window.addEventListener("focus", loadData);
    return () => window.removeEventListener("focus", loadData);
  }, []);

  return (
    <section id="about-us" className="py-20 bg-[#f9f9fb] overflow-hidden font-inter">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-center">

          {/* Left: Image */}
          <div className="w-full lg:w-1/2 relative group">
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-brand-orange/10 rounded-full blur-2xl pointer-events-none" />
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-gray-200/50 bg-white p-2 transform group-hover:scale-[1.01] transition-transform duration-300">
              <img
                src={data.image}
                alt={data.heroTitle}
                className="w-full h-auto rounded-xl object-cover max-h-[480px]"
              />
            </div>
          </div>

          {/* Right: Content */}
          <div className="w-full lg:w-1/2 font-outfit text-left">
            <h5 className="text-sm font-bold text-brand-orange tracking-widest uppercase mb-3">
              ABOUT OUR COMPANY
            </h5>

            <h2 className="text-3xl sm:text-4xl lg:text-4xl font-extrabold text-brand-dark leading-tight mb-4">
              {data.heroTitle}
            </h2>

            {data.heroSubtitle && (
              <h4 className="text-base sm:text-lg font-bold text-brand-gray-dark border-l-4 border-[#3DAE4C] pl-4 mb-6 leading-relaxed">
                {data.heroSubtitle}
              </h4>
            )}

            <div className="space-y-4 font-inter text-sm text-gray-600 leading-relaxed text-justify">
              <p className="whitespace-pre-line">
                {data.intro}
              </p>
              {data.description && (
                <p className="whitespace-pre-line text-gray-500">
                  {data.description}
                </p>
              )}
            </div>

            <div className="mt-8">
              <Link
                href="/about"
                className="relative inline-block overflow-hidden rounded-full bg-brand-dark text-white px-8 py-3.5 font-bold text-sm border border-brand-dark shadow-md tracking-wider transition-all duration-300 hover:scale-[1.02] hover:shadow-lg active:scale-100 animate-shine"
              >
                Read More
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

