import { Bolt, Boxes, Tags, Handshake, Wrench, Factory } from "lucide-react";

export default function WhyChooseUs() {
  const cards = [
    {
      icon: Bolt,
      title: "Authorized Distributor",
      description: "Authorized Distributor for Schneider Electric LV switchgear ensuring genuine products.",
    },
    {
      icon: Boxes,
      title: "Large Inventory",
      description: "Extensive stock availability for quick and immediate product delivery.",
    },
    {
      icon: Tags,
      title: "Competitive Pricing",
      description: "Transparent pricing structure with the best value for your investment.",
    },
    {
      icon: Handshake,
      title: "Customer Support",
      description: "Dedicated and responsive support to assist customers at every stage.",
    },
    {
      icon: Wrench,
      title: "Technical Guidance",
      description: "Professional advice for selecting the right electrical products.",
    },
    {
      icon: Factory,
      title: "Industry Trust",
      description: "Trusted partner for industries and contractors across Madhya Pradesh.",
    },
  ];

  return (
    <section className="py-20 bg-white font-outfit">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-dark relative inline-block pb-3">
            Why Choose <span className="text-brand-orange">RPI</span>
            <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-16 h-1 bg-[#efad05] rounded-full" />
          </h2>
          <p className="mt-4 text-sm sm:text-base text-gray-500 font-inter max-w-xl mx-auto">
            Delivering reliable electrical solutions with trusted expertise and strong industry experience.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cards.map((card, index) => {
            const IconComponent = card.icon;
            return (
              <div
                key={index}
                className="group relative bg-white p-8 rounded-2xl border border-gray-100 shadow-lg hover:shadow-2xl hover:-translate-y-2 hover:bg-brand-orange transition-all duration-300 ease-out"
              >
                {/* Icon Badge */}
                <div className="mx-auto w-16 h-16 bg-brand-dark rounded-full flex items-center justify-center mb-6 transition-all duration-300 group-hover:scale-110 group-hover:bg-white group-hover:shadow-lg">
                  <IconComponent className="h-7 w-7 text-white transition-colors duration-300 group-hover:text-brand-orange" />
                </div>

                {/* Card Title */}
                <h4 className="text-lg font-bold text-brand-dark mb-3 transition-colors duration-300 group-hover:text-white">
                  {card.title}
                </h4>

                {/* Card Description */}
                <p className="text-sm font-inter text-gray-500 leading-relaxed transition-colors duration-300 group-hover:text-white/90">
                  {card.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
