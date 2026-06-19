import Link from "next/link";
import { FileText } from "lucide-react";
import EnquiryBanner from "@/components/EnquiryBanner";

const BACKEND = process.env.NEXT_PUBLIC_BACKEND_URL || process.env.BACKEND_URL || "http://localhost:5000";

interface PricelistItem {
  _id: string;
  title: string;
  brand: string;
  pdfUrl: string;
  month: string;
  year: string;
}

async function getPricelist(): Promise<PricelistItem[]> {
  try {
    const res = await fetch(`${BACKEND}/api/pricelist`, { cache: "no-store" });
    if (!res.ok) return [];
    const json = await res.json();
    return json.data || [];
  } catch {
    return [];
  }
}

export const metadata = {
  title: "Pricelist | Ramdas Power Innovations",
  description: "Download the latest price lists from Ramdas Power Innovations. Stay updated with competitive product pricing.",
  keywords: "price list, pricelist, Ramdas Power Innovations, download pricelist, switchgear pricing Indore",
};

export default async function PricelistPage() {
  const items = await getPricelist();

  return (
    <div className="min-h-screen bg-[#f9f9fb] font-inter">
      {/* Breadcrumb Banner */}
      <div
        className="relative bg-cover bg-center h-[350px] md:h-[450px] flex items-center pt-[96px]"
        style={{ backgroundImage: "url('/images/image-banner/pricelist.png')" }}
      >
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 pl-6 sm:pl-10 lg:pl-16 w-full relative z-20 font-outfit">
          <h1 className="text-3xl md:text-[38px] font-bold tracking-wide mb-3 text-[#f26b31]">
            Pricelist
          </h1>
          <div className="text-sm font-semibold flex items-center gap-2 text-gray-700">
            <Link href="/" className="hover:text-[#f26b31] transition-colors">Home</Link>
            <span className="text-gray-500 font-bold">»</span>
            <span className="text-[#f26b31] font-bold">Pricelist</span>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        {items.length === 0 ? (
          <div className="text-center py-20">
            <FileText className="mx-auto h-16 w-16 text-gray-200 mb-4" />
            <h2 className="text-xl font-bold text-gray-500 font-outfit mb-2">No Pricelists Available</h2>
            <p className="text-gray-400">Please check back later or contact us for pricing information.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {items.map((item) => (
              <div key={item._id} className="bg-white rounded-[10px] overflow-hidden border border-gray-200 flex flex-col h-full shadow-sm hover:shadow-md transition-shadow">
                {/* PDF Icon Area */}
                <div className="w-full bg-red-50 flex items-center justify-center py-12">
                  <FileText className="h-24 w-24 text-red-300" />
                </div>

                {/* Card Body */}
                <div className="p-6 text-center flex flex-col justify-between flex-grow font-outfit">
                  <div className="mb-4">
                    {item.brand && (
                      <span className="text-xs bg-orange-100 text-orange-700 px-3 py-1 rounded-full font-semibold mb-3 inline-block">
                        {item.brand}
                      </span>
                    )}
                    <h3 className="text-xl md:text-2xl font-bold text-gray-900 mt-2 mb-1">
                      {item.title}
                    </h3>
                    {(item.month || item.year) && (
                      <p className="text-sm text-gray-500">
                        {[item.month, item.year].filter(Boolean).join(" ")}
                      </p>
                    )}
                  </div>

                  {item.pdfUrl ? (
                    <a
                      href={item.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block text-center rounded-[6px] bg-[#198754] hover:bg-[#157347] text-white px-6 py-3 font-medium text-lg shadow-sm hover:shadow transition-all duration-200 cursor-pointer"
                    >
                      Download PDF
                    </a>
                  ) : (
                    <span className="text-sm text-gray-400 italic">PDF not available</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <EnquiryBanner />
    </div>
  );
}

