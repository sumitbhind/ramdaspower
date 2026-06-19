import Link from "next/link";
import EnquiryBanner from "@/components/EnquiryBanner";
import BrandsSlider from "@/components/BrandsSlider";

const BACKEND = process.env.NEXT_PUBLIC_BACKEND_URL || process.env.BACKEND_URL || "http://localhost:5000";

const DEFAULTS = {
  heroTitle: "About Us",
  heroSubtitle: "",
  intro: "Ramdas Power Innovations (RPI) is a trusted and professionally managed electrical solution provider based in Indore, Madhya Pradesh. As an Authorized Distributor of Schneider Electric Low Voltage Switchgears, we specialize in delivering high-quality, reliable, and energy-efficient electrical distribution products that meet global standards of safety and performance.",
  description: "With an unwavering commitment to excellence, strong industry experience, and a customer-first approach, RPI has become a preferred supplier for industries, commercial establishments, and infrastructure projects across the region.",
  vision: "To be the region's most reliable and preferred electrical solution provider by offering world-class Schneider Electric switchgear backed by service excellence.",
  mission: "To supply genuine, certified, and energy-efficient LV switchgear solutions\nTo ensure timely delivery, transparent dealings, and competitive pricing\nTo support customers with technical guidance and dependable after-sales service",
  image: "",
  stats: [] as { label: string; value: string }[],
};

async function getAboutData() {
  try {
    const res = await fetch(`${BACKEND}/api/cms/about`, { cache: "no-store" });
    if (!res.ok) return DEFAULTS;
    const json = await res.json();
    return { ...DEFAULTS, ...json.data };
  } catch {
    return DEFAULTS;
  }
}

export const metadata = {
  title: "About Us | Ramdas Power Innovations",
  description:
    "Discover Ramdas Power Innovations (RPI), a trusted supplier and distributor of Schneider Electric Low Voltage Switchgears based in Indore, Madhya Pradesh.",
  keywords:
    "Ramdas Power Innovations, RPI, About Ramdas Power, Schneider Electric distributor Indore, electrical solutions Madhya Pradesh",
};

export default async function AboutPage() {
  const data = await getAboutData();

  return (
    <div className="min-h-screen bg-white font-inter">

      {/* ── Breadcrumb Banner ── */}
      <div
        className="relative bg-cover bg-center bg-no-repeat flex items-end"
        style={{
          backgroundImage: "url('/images/image-banner/about.png')",
          /* matches PHP CSS: min-height responsive breakpoints */
          minHeight: "clamp(180px, 28vw, 400px)",
        }}
      >
        {/* overlay — matches PHP .images-overlay (light left tint) */}
        <div className="absolute inset-0 bg-white/55" />

        {/* content anchored to bottom-left, matching PHP padding: 180px 0 0 + top:51px on heading */}
        <div className="relative z-10 max-w-[1600px] w-full mx-auto px-4 sm:px-6 lg:px-16 pb-[50px] pt-[100px]">
          <h1 className="text-3xl sm:text-4xl md:text-[42px] font-bold text-gray-900 font-outfit mb-3 leading-tight">
            About <span className="text-[#f26b31]">Us</span>
          </h1>
          <div className="flex items-center gap-2 text-sm font-semibold text-gray-700">
            <Link href="/" className="hover:text-[#f26b31] transition-colors">
              Home
            </Link>
            <span className="text-gray-500 font-bold text-xs">»»</span>
            <span className="text-gray-800 font-bold">About Us</span>
          </div>
        </div>
      </div>

      {/* ── Main Content ── */}
      <section className="py-14 md:py-20">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-16">
          <div className="flex flex-col lg:flex-row gap-12 items-start mb-16">
            <div className="flex-1 text-gray-700 leading-relaxed text-[15px] md:text-[16px]">
              
              {/* About Us */}
              <h2 className="text-3xl md:text-[40px] font-extrabold text-gray-900 font-outfit mb-3">
                {data.heroTitle}
              </h2>
              {data.heroSubtitle && (
                <h4 className="text-lg font-semibold text-[#f26b31] font-outfit mb-6">
                  {data.heroSubtitle}
                </h4>
              )}
              
              {data.intro && (
                <p className="text-justify font-semibold text-gray-800 text-[16px] mb-6">
                  {data.intro}
                </p>
              )}
              
              {data.description && (
                <p className="text-justify mb-10 whitespace-pre-line text-gray-600">
                  {data.description}
                </p>
              )}

              {/* Our Vision */}
              {data.vision && (
                <>
                  <h3 className="text-2xl md:text-3xl font-bold text-gray-900 font-outfit mb-4">
                    Our <span className="text-[#f26b31]">Vision</span>
                  </h3>
                  <p className="text-justify mb-10 text-gray-600 whitespace-pre-line">
                    {data.vision}
                  </p>
                </>
              )}

              {/* Our Mission */}
              {data.mission && (
                <>
                  <h3 className="text-2xl md:text-3xl font-bold text-gray-900 font-outfit mb-4">
                    Our <span className="text-[#f26b31]">Mission</span>
                  </h3>
                  <div className="space-y-3 text-gray-600">
                    {data.mission.split("\n").map((line: string, i: number) => {
                      const trimmed = line.trim();
                      if (!trimmed) return null;
                      return (
                        <p key={i} className="text-justify">
                          {trimmed}
                        </p>
                      );
                    })}
                  </div>
                </>
              )}
            </div>

            {/* Right: About Image */}
            {data.image && (
              <div className="w-full lg:w-[350px] xl:w-[400px] shrink-0 mx-auto">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-gray-200/50 bg-white p-2">
                  <img
                    src={data.image}
                    alt={data.heroTitle}
                    className="w-full h-auto rounded-xl object-cover max-h-[500px]"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Stats Section */}
          {data.stats && data.stats.length > 0 && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 border-t border-gray-100 pt-12 mt-12">
              {data.stats.map((stat: { value: string; label: string }, i: number) => (
                <div key={i} className="bg-gray-50/50 border border-gray-100 rounded-2xl p-6 text-center shadow-sm hover:shadow-md transition-shadow">
                  <h3 className="text-3xl sm:text-4xl font-extrabold text-[#f26b31] mb-2 font-outfit">
                    {stat.value}
                  </h3>
                  <p className="text-xs uppercase tracking-wider text-gray-500 font-semibold font-inter">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          )}

        </div>
      </section>

      {/* Brands Slider */}
      <BrandsSlider />

      {/* ── Enquiry Banner ── */}
      <EnquiryBanner />

    </div>
  );
}

