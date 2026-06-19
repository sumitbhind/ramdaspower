import Hero from "@/components/Hero";
import AboutUs from "@/components/AboutUs";
import WhyChooseUs from "@/components/WhyChooseUs";
import ProductPortfolio from "@/components/ProductPortfolio";
import BrandsSlider from "@/components/BrandsSlider";
import EnquiryBanner from "@/components/EnquiryBanner";
import ContactSection from "@/components/ContactSection";

const BACKEND = process.env.BACKEND_URL || "http://localhost:5000";

async function getCategories() {
  try {
    const res = await fetch(`${BACKEND}/api/categories`, { cache: "no-store" });
    const json = await res.json();
    return (json.data ?? []) as { _id: string; name: string; slug: string; description: string }[];
  } catch {
    return [];
  }
}

export default async function Home() {
  const categories = await getCategories();

  return (
    <>
      <Hero />
      <AboutUs />
      <WhyChooseUs />
      <ProductPortfolio categories={categories} />
      <BrandsSlider />
      <ContactSection />
      <EnquiryBanner />
    </>
  );
}
