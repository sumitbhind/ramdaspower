"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Swal from "sweetalert2";
import { MapPin, Phone, Mail } from "lucide-react";

const DEFAULT_MAP =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3678.5448685303077!2d75.90596457435993!3d22.782265825254935!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39631da62f44dfe1%3A0xb76224f845182eed!2sSiddharth%20Farms!5e0!3m2!1sen!2sin!4v1769062557226!5m2!1sen!2sin";

interface ContactInfo {
  phone: string;
  email: string;
  address: string;
  mapEmbedUrl: string;
}

const DEFAULTS: ContactInfo = {
  phone: "+91 9522952256",
  email: "info@ramdaspower.com",
  address: "54/2/16 & 54/2/18, Siddharth Farms, Lasudia Mori, Dewas Naka, Indore 452010",
  mapEmbedUrl: DEFAULT_MAP,
};

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    companyName: "",
    message: "",
  });
  const [errorMessage, setErrorMessage] = useState("");
  const [info, setInfo] = useState<ContactInfo>(DEFAULTS);

  useEffect(() => {
    const BACKEND = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5000";

    const fetchSettings = () => {
      fetch(`${BACKEND}/api/settings`)
        .then((r) => r.json())
        .then((json) => {
          if (!json.data) return;
          const d = json.data;
          const addrParts = [
            d.address,
            d.city && d.pincode
              ? `${d.city} ${d.pincode}`
              : d.city || d.pincode,
          ].filter(Boolean);
          setInfo({
            phone: d.phone || DEFAULTS.phone,
            email: d.email || DEFAULTS.email,
            address: addrParts.join(", ") || DEFAULTS.address,
            mapEmbedUrl: d.mapEmbedUrl || DEFAULTS.mapEmbedUrl,
          });
        })
        .catch(() => {});
    };

    fetchSettings();
    // Re-fetch when user switches back to this tab after saving in admin
    window.addEventListener("focus", fetchSettings);
    return () => window.removeEventListener("focus", fetchSettings);
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async (e: React.SyntheticEvent) => {
    e.preventDefault();
    setErrorMessage("");

    const { name, email, phone, companyName, message } = formData;

    if (!name || !email || !phone || !companyName || !message) {
      Swal.fire({
        icon: "warning",
        title: "Missing Fields",
        text: "Please fill all fields",
        confirmButtonColor: "#FF6A00",
      });
      return;
    }

    if (name.trim().length < 3) {
      setErrorMessage("Name must be at least 3 characters");
      return;
    }

    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!email.match(emailPattern)) {
      setErrorMessage("Enter a valid email address");
      return;
    }

    if (!/^[0-9]{10,15}$/.test(phone)) {
      setErrorMessage("Enter a valid phone number (10-15 digits)");
      return;
    }

    Swal.fire({
      title: "Please Wait...",
      text: "Sending your message",
      allowOutsideClick: false,
      didOpen: () => { Swal.showLoading(); },
    });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          company_name: companyName,
          message,
        }),
      });

      const result = await response.json();

      if (result.status === "success") {
        Swal.fire({
          icon: "success",
          title: "Mail Sent Successfully",
          timer: 5000,
          showConfirmButton: false,
        });
        setFormData({ name: "", email: "", phone: "", companyName: "", message: "" });
      } else {
        Swal.fire({
          icon: "error",
          title: "Mail Failed",
          text: result.message || "Failed to deliver mail",
          confirmButtonColor: "#FF6A00",
        });
      }
    } catch {
      Swal.fire({
        icon: "error",
        title: "Server Error",
        text: "Please try again later",
        confirmButtonColor: "#FF6A00",
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#f9f9fb] font-inter">
      {/* Breadcrumb Banner */}
      <div
        className="relative bg-cover bg-center h-[350px] md:h-[450px] flex items-center pt-[96px]"
        style={{ backgroundImage: "url('/images/image-banner/contact-us.png')" }}
      >
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 pl-6 sm:pl-10 lg:pl-16 w-full relative z-20 text-brand-dark font-outfit">
          <h1 className="text-3xl md:text-[38px] font-bold tracking-wide mb-3 text-[#f26b31]">
            Contact Us
          </h1>
          <div className="text-sm font-semibold flex items-center gap-2 text-gray-700">
            <Link href="/" className="hover:text-[#f26b31] transition-colors">Home</Link>
            <span className="text-gray-500 font-bold">»</span>
            <span className="text-gray-900 font-bold">Contact Us</span>
          </div>
        </div>
      </div>

      {/* Info Boxes */}
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Address */}
          <div className="flex-1 min-w-[250px] bg-white p-[30px] rounded-[10px] shadow-[0_5px_15px_rgba(0,0,0,0.1)] text-center flex flex-col items-center">
            <MapPin className="h-[30px] w-[30px] text-[#ff6600] mb-[15px]" />
            <h3 className="text-xl font-bold text-[#333] mb-[10px] font-outfit">Address</h3>
            <p className="text-[#555] leading-[1.6] text-sm max-w-[280px]">{info.address}</p>
          </div>

          {/* Phone */}
          <div className="flex-1 min-w-[250px] bg-white p-[30px] rounded-[10px] shadow-[0_5px_15px_rgba(0,0,0,0.1)] text-center flex flex-col items-center">
            <Phone className="h-[30px] w-[30px] text-[#ff6600] mb-[15px]" />
            <h3 className="text-xl font-bold text-[#333] mb-[10px] font-outfit">Phone</h3>
            <p className="text-[#555] leading-[1.6] text-sm">
              <a
                href={`tel:${info.phone.replace(/\s/g, "")}`}
                className="text-[#555] hover:text-[#f26b31] transition-colors"
              >
                {info.phone}
              </a>
            </p>
          </div>

          {/* Email */}
          <div className="flex-1 min-w-[250px] bg-white p-[30px] rounded-[10px] shadow-[0_5px_15px_rgba(0,0,0,0.1)] text-center flex flex-col items-center">
            <Mail className="h-[30px] w-[30px] text-[#ff6600] mb-[15px]" />
            <h3 className="text-xl font-bold text-[#333] mb-[10px] font-outfit">Email</h3>
            <p className="text-[#555] leading-[1.6] text-sm">
              <a
                href={`mailto:${info.email}`}
                className="text-[#555] hover:text-[#f26b31] transition-colors"
              >
                {info.email}
              </a>
            </p>
          </div>
        </div>
      </div>

      {/* Form Section */}
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white rounded-2xl p-8 md:p-12 shadow-[0_5px_15px_rgba(0,0,0,0.06)] border border-gray-100/80">
          <form onSubmit={handleSubmit} className="space-y-6">
            {errorMessage && (
              <div className="bg-red-50 text-red-600 p-4 rounded-lg text-sm font-medium border border-red-100 text-center">
                {errorMessage}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <input
                type="text"
                id="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your Name"
                className="w-full bg-white border border-gray-200 focus:border-[#f26b31] focus:ring-1 focus:ring-[#f26b31] rounded-lg px-4 py-4 text-sm outline-none transition-all placeholder:text-gray-400 text-gray-800"
              />
              <input
                type="email"
                id="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email Address"
                className="w-full bg-white border border-gray-200 focus:border-[#f26b31] focus:ring-1 focus:ring-[#f26b31] rounded-lg px-4 py-4 text-sm outline-none transition-all placeholder:text-gray-400 text-gray-800"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <input
                type="text"
                id="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Phone"
                className="w-full bg-white border border-gray-200 focus:border-[#f26b31] focus:ring-1 focus:ring-[#f26b31] rounded-lg px-4 py-4 text-sm outline-none transition-all placeholder:text-gray-400 text-gray-800"
              />
              <input
                type="text"
                id="companyName"
                value={formData.companyName}
                onChange={handleChange}
                placeholder="Company Name"
                className="w-full bg-white border border-gray-200 focus:border-[#f26b31] focus:ring-1 focus:ring-[#f26b31] rounded-lg px-4 py-4 text-sm outline-none transition-all placeholder:text-gray-400 text-gray-800"
              />
            </div>

            <textarea
              id="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Your Message..."
              rows={6}
              className="w-full bg-white border border-gray-200 focus:border-[#f26b31] focus:ring-1 focus:ring-[#f26b31] rounded-lg px-4 py-4 text-sm outline-none transition-all placeholder:text-gray-400 text-gray-800 resize-y"
            />

            <div className="pt-2">
              <button
                type="submit"
                className="rounded-full bg-[#0f1115] hover:bg-[#1f242e] text-white px-10 py-3.5 font-bold text-sm tracking-wider transition-all duration-300 shadow-md hover:shadow-lg active:scale-95 cursor-pointer"
              >
                Submit
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Map */}
      <div className="w-full h-[500px] md:h-[600px] overflow-hidden border-t border-gray-200 relative bg-gray-100">
        <iframe
          src={info.mapEmbedUrl}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0"
        />
      </div>
    </div>
  );
}
