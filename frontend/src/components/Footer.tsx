"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin } from "lucide-react";
import type { SiteSettings } from "@/lib/types";

const BACKEND = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5000";


const DEFAULTS: SiteSettings = {
  businessName: "Ramdas Power Innovations",
  tagline: "",
  phone: "+91 9522952256",
  whatsapp: "919522952256",
  email: "info@ramdaspower.com",
  address: "54/2/16 & 54/2/18, Siddharth Farms, Lasudia Mori, Dewas Naka",
  city: "Indore",
  state: "Madhya Pradesh",
  pincode: "452010",
  instagram: "",
  facebook: "",
  twitter: "",
  youtube: "",
  linkedin: "",
  mapEmbedUrl: "",
};

export default function Footer({ settings: initialSettings }: { settings?: Partial<SiteSettings> }) {
  const [s, setS] = useState<SiteSettings>({ ...DEFAULTS, ...initialSettings });
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    const fetchSettings = () => {
      fetch(`${BACKEND}/api/settings`)
        .then((r) => r.json())
        .then((json) => { if (json.data) setS({ ...DEFAULTS, ...json.data }); })
        .catch(() => {});
    };
    // Re-fetch when user switches back to this tab (e.g., after saving in admin)
    window.addEventListener("focus", fetchSettings);
    return () => window.removeEventListener("focus", fetchSettings);
  }, []);

  const addressParts = [
    s.address,
    s.city && s.pincode
      ? `${s.city} – ${s.pincode}`
      : s.city || s.pincode,
  ].filter(Boolean);
  const fullAddress = addressParts.join(", ");

return (
    <>
      <footer className="bg-[#111214] text-white font-outfit py-[60px] relative z-10 w-full">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">

            {/* Column 1: Logo and About */}
            <div className="md:col-span-5 flex flex-col">
              <Link href="/" className="inline-block">
                <Image
                  src="/images/logo/footer_without_bg.png"
                  alt="Ramdas Power Innovations Logo"
                  width={250}
                  height={70}
                  className="w-auto h-16 object-contain"
                />
              </Link>
              <div className="w-[100px] h-[2px] bg-[#f26b31] mt-[15px] mb-[20px]" />
              <p className="text-white font-inter font-semibold text-base mb-1">{s.businessName}</p>
              {s.tagline && (
                <p className="text-[#f26b31] font-inter text-xs mb-3 italic">{s.tagline}</p>
              )}
              <p className="text-white font-inter text-sm leading-relaxed text-justify max-w-[352px]">
                {s.businessName} is a trusted and professionally managed
                electrical solution provider based in {s.city || "Indore"},{" "}
                {s.state || "Madhya Pradesh"}.
              </p>
            </div>

            {/* Column 2: Quick Links */}
            <div className="md:col-span-3 md:pl-10 md:mt-[20px]">
              <h3 className="relative text-[20px] font-medium text-white font-roboto pl-[10px] mb-[20px] before:content-[''] before:absolute before:left-0 before:top-[2px] before:w-[2px] before:h-[22px] before:bg-[#f26b31] capitalize">
                Quick Links
              </h3>
              <ul className="space-y-[7px] font-inter text-sm text-white">
                <li>
                  <Link href="/" className="hover:text-[#f26b31] transition-colors">Home</Link>
                </li>
                <li>
                  <Link href="/#about-us" className="hover:text-[#f26b31] transition-colors">About Us</Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-[#f26b31] transition-colors">Schneider</Link>
                </li>
                <li>
                  <Link href="/pricelist" className="hover:text-[#f26b31] transition-colors">Pricelist</Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-[#f26b31] transition-colors">Contact Us</Link>
                </li>
              </ul>
            </div>

            {/* Column 3: Contact Info */}
            <div className="md:col-span-4 md:mt-[20px]">
              <h3 className="relative text-[20px] font-medium text-white font-roboto pl-[10px] mb-[20px] before:content-[''] before:absolute before:left-0 before:top-[2px] before:w-[2px] before:h-[22px] before:bg-[#f26b31] capitalize">
                Contact Info
              </h3>

              <ul className="space-y-[10px] font-inter text-[15px] text-white mb-[15px]">
                {s.phone && (
                  <li className="flex items-center">
                    <Phone className="h-[16px] w-[16px] text-[#fea52c] mr-[10px] flex-shrink-0" />
                    <a
                      href={`tel:${s.phone.replace(/\s/g, "")}`}
                      className="hover:text-[#f26b31] transition-colors"
                    >
                      {s.phone}
                    </a>
                  </li>
                )}
                {s.email && (
                  <li className="flex items-center">
                    <Mail className="h-[16px] w-[16px] text-[#fea52c] mr-[10px] flex-shrink-0" />
                    <a
                      href={`mailto:${s.email}`}
                      className="hover:text-[#f26b31] transition-colors"
                    >
                      {s.email}
                    </a>
                  </li>
                )}
              </ul>

              {fullAddress && (
                <div className="flex items-start text-[14px] text-white leading-[1.6] mb-4">
                  <MapPin className="h-[18px] w-[18px] text-[#fea52c] mr-[10px] flex-shrink-0 mt-[3px]" />
                  <span className="text-justify leading-relaxed">{fullAddress}</span>
                </div>
              )}

            </div>

          </div>
        </div>
      </footer>

      {/* Copyright Banner */}
      <div className="bg-[#000] text-white py-[15px] relative z-10 w-full font-inter border-t border-gray-900/10">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-[15px] text-white leading-normal inline-block">
            Copyright © {currentYear}{" "}
            <Link href="/" className="text-[#fea52c] hover:text-[#fea52c]/90 transition-colors font-semibold">
              {s.businessName}
            </Link>
            . Developed by{" "}
            <a
              href="https://www.bdminfotech.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block align-middle transition-opacity hover:opacity-95"
            >
              <img
                src="/images/bdm_logo_footer.png"
                alt="BDM Logo"
                className="inline-block w-[150px] h-auto align-middle ml-1"
              />
            </a>
          </p>
        </div>
      </div>
    </>
  );
}
