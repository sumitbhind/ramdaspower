import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import FloatingSocialBar from "@/components/FloatingSocialBar";
import PopupDisplay from "@/components/PopupDisplay";
import type { SiteSettings } from "@/lib/types";

const BACKEND = process.env.BACKEND_URL || "http://localhost:5000";

const DEFAULT_SETTINGS: SiteSettings = {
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
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3678.5448685303077!2d75.90596457435993!3d22.782265825254935!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39631da62f44dfe1%3A0xb76224f845182eed!2sSiddharth%20Farms!5e0!3m2!1sen!2sin!4v1769062557226!5m2!1sen!2sin",
};

async function getNavCategories(): Promise<{ _id: string; name: string; slug: string }[]> {
  try {
    const res = await fetch(`${BACKEND}/api/categories`, { cache: "no-store" });
    const json = await res.json();
    return json.data ?? [];
  } catch { return []; }
}

async function getPanelSections(): Promise<{ _id: string; name: string; slug: string }[]> {
  try {
    const res = await fetch(`${BACKEND}/api/panel-sections`, { cache: "no-store" });
    const json = await res.json();
    return json.data ?? [];
  } catch { return []; }
}

async function getSiteSettings(): Promise<SiteSettings> {
  try {
    const res = await fetch(`${BACKEND}/api/settings`, { cache: "no-store" });
    const json = await res.json();
    return { ...DEFAULT_SETTINGS, ...(json.data ?? {}) };
  } catch { return DEFAULT_SETTINGS; }
}

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [categories, panelSections, settings] = await Promise.all([
    getNavCategories(),
    getPanelSections(),
    getSiteSettings(),
  ]);

  return (
    <div className="font-inter min-h-screen flex flex-col justify-between">
      <Header categories={categories} panelSections={panelSections} />
      <main className="flex-grow">{children}</main>
      <PopupDisplay />
      <ScrollToTop />
      <FloatingSocialBar settings={settings} />
      <Footer settings={settings} />
    </div>
  );
}
