import Link from "next/link";
import { Briefcase, MapPin, Tag } from "lucide-react";
import EnquiryBanner from "@/components/EnquiryBanner";

const BACKEND = process.env.NEXT_PUBLIC_BACKEND_URL || process.env.BACKEND_URL || "http://localhost:5000";

interface CareerJob {
  _id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  description: string;
  requirements: string[];
}

const TYPE_COLORS: Record<string, string> = {
  "Full-time":  "bg-green-100 text-green-700",
  "Part-time":  "bg-blue-100 text-blue-700",
  "Contract":   "bg-purple-100 text-purple-700",
  "Internship": "bg-orange-100 text-orange-700",
};

async function getCareers(): Promise<CareerJob[]> {
  try {
    const res = await fetch(`${BACKEND}/api/careers`, { cache: "no-store" });
    if (!res.ok) return [];
    const json = await res.json();
    return json.data || [];
  } catch {
    return [];
  }
}

export const metadata = {
  title: "Careers | Ramdas Power Innovations",
  description: "Join the Ramdas Power Innovations team. Explore current job openings and career opportunities in Indore.",
  keywords: "careers, jobs, Ramdas Power Innovations, job openings Indore, electrical jobs",
};

export default async function CareersPage() {
  const jobs = await getCareers();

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
            <span className="text-[#f26b31]">Careers</span>
          </h1>
          <div className="flex items-center gap-2 text-sm font-semibold text-gray-700">
            <Link href="/" className="hover:text-[#f26b31] transition-colors">Home</Link>
            <span className="text-gray-500 font-bold text-xs">»»</span>
            <span className="text-gray-800 font-bold">Careers</span>
          </div>
        </div>
      </div>

      {/* Jobs Section */}
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-16 py-16 md:py-24">
        {jobs.length === 0 ? (
          <div className="text-center py-20">
            <Briefcase className="mx-auto h-16 w-16 text-gray-200 mb-4" />
            <h2 className="text-2xl font-bold text-gray-700 font-outfit mb-3">No Openings Right Now</h2>
            <p className="text-gray-500 mb-6">
              We&apos;re not actively hiring at the moment, but we&apos;d love to hear from talented people.
            </p>
            <a
              href="mailto:info@ramdaspower.com"
              className="inline-block bg-[#f26b31] hover:bg-[#d85720] text-white font-semibold px-6 py-3 rounded-lg transition-colors"
            >
              Send Your CV
            </a>
          </div>
        ) : (
          <>
            <div className="mb-10">
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 font-outfit mb-3">
                Current <span className="text-[#f26b31]">Openings</span>
              </h2>
              <p className="text-gray-500">
                Join our growing team and be part of Ramdas Power Innovations&apos; success story.
              </p>
            </div>

            <div className="space-y-5">
              {jobs.map((job) => (
                <div
                  key={job._id}
                  className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow p-6 md:p-8"
                >
                  <div className="flex flex-col md:flex-row md:items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
                      <Briefcase className="h-6 w-6 text-blue-500" />
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-3">
                        <h3 className="text-xl font-bold text-gray-800 font-outfit">{job.title}</h3>
                        <a
                          href="mailto:info@ramdaspower.com"
                          className="inline-block shrink-0 bg-[#f26b31] hover:bg-[#d85720] text-white text-sm font-semibold px-5 py-2 rounded-lg transition-colors"
                        >
                          Apply Now
                        </a>
                      </div>

                      <div className="flex flex-wrap gap-3 mb-4">
                        <span
                          className={`text-xs font-semibold px-2.5 py-1 rounded-full ${TYPE_COLORS[job.type] || "bg-gray-100 text-gray-600"}`}
                        >
                          {job.type}
                        </span>
                        {job.department && (
                          <span className="flex items-center gap-1 text-sm text-gray-500">
                            <Tag className="h-3.5 w-3.5" /> {job.department}
                          </span>
                        )}
                        {job.location && (
                          <span className="flex items-center gap-1 text-sm text-gray-500">
                            <MapPin className="h-3.5 w-3.5" /> {job.location}
                          </span>
                        )}
                      </div>

                      {job.description && (
                        <p className="text-gray-600 text-sm leading-relaxed mb-4">{job.description}</p>
                      )}

                      {job.requirements.length > 0 && (
                        <div>
                          <h4 className="text-sm font-bold text-gray-700 mb-2">Requirements:</h4>
                          <ul className="space-y-1">
                            {job.requirements.map((req, i) => (
                              <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#f26b31] shrink-0" />
                                {req}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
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
