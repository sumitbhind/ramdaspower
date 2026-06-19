import Link from "next/link";
import { Award } from "lucide-react";
import EnquiryBanner from "@/components/EnquiryBanner";

const BACKEND = process.env.NEXT_PUBLIC_BACKEND_URL || process.env.BACKEND_URL || "http://localhost:5000";

interface Certification {
  _id: string;
  title: string;
  description: string;
  image: string;
  year: string;
}

async function getCertifications(): Promise<Certification[]> {
  try {
    const res = await fetch(`${BACKEND}/api/certifications`, { cache: "no-store" });
    if (!res.ok) return [];
    const json = await res.json();
    return json.data || [];
  } catch {
    return [];
  }
}

export const metadata = {
  title: "Certifications | Ramdas Power Innovations",
  description: "View the certifications and quality standards maintained by Ramdas Power Innovations.",
  keywords: "certifications, ISO, quality standards, Ramdas Power Innovations",
};

export default async function CertificationsPage() {
  const items = await getCertifications();

  return (
    <div className="min-h-screen bg-[#f9f9fb] font-inter">
      {/* Breadcrumb Banner */}
      <div
        className="relative bg-cover bg-center bg-no-repeat flex items-end"
        style={{
          backgroundImage: "url('/images/image-banner/about.png')",
          minHeight: "clamp(180px, 28vw, 400px)",
        }}
      >
        <div className="absolute inset-0 bg-white/55" />
        <div className="relative z-10 max-w-[1600px] w-full mx-auto px-4 sm:px-6 lg:px-16 pb-[50px] pt-[100px]">
          <h1 className="text-3xl sm:text-4xl md:text-[42px] font-bold text-gray-900 font-outfit mb-3 leading-tight">
            Our <span className="text-[#f26b31]">Certifications</span>
          </h1>
          <div className="flex items-center gap-2 text-sm font-semibold text-gray-700">
            <Link href="/" className="hover:text-[#f26b31] transition-colors">Home</Link>
            <span className="text-gray-500 font-bold text-xs">»»</span>
            <span className="text-gray-800 font-bold">Certifications</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-16 py-16 md:py-24">
        {items.length === 0 ? (
          <div className="text-center py-20">
            <Award className="mx-auto h-16 w-16 text-gray-200 mb-4" />
            <h2 className="text-xl font-bold text-gray-500 font-outfit mb-2">No Certifications Available</h2>
            <p className="text-gray-400">Please check back later.</p>
          </div>
        ) : (
          <>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 font-outfit mb-3">
                Quality &amp; <span className="text-[#f26b31]">Standards</span>
              </h2>
              <p className="text-gray-500 max-w-xl mx-auto">
                We are committed to maintaining the highest quality standards backed by industry-recognized certifications.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {items.map((cert) => (
                <div
                  key={cert._id}
                  className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-shadow flex flex-col"
                >
                  <div className="h-52 bg-gray-50 flex items-center justify-center p-6 border-b border-gray-100">
                    {cert.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={cert.image}
                        alt={cert.title}
                        className="h-full w-full object-contain"
                      />
                    ) : (
                      <Award className="h-20 w-20 text-gray-200" />
                    )}
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <h3 className="font-bold text-gray-800 text-base font-outfit mb-1 leading-snug">
                      {cert.title}
                    </h3>
                    {cert.year && (
                      <p className="text-xs text-[#f26b31] font-semibold mb-2">Year: {cert.year}</p>
                    )}
                    {cert.description && (
                      <p className="text-sm text-gray-500 leading-relaxed">{cert.description}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      <EnquiryBanner />
    </div>
  );
}
