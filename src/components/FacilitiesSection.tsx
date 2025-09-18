"use client";

import React from "react";
import { Button } from "@/components/ui/button";
// import { Play } from "lucide-react";

// Type definitions
interface CardProps {
  title: string;
  subtitle?: string;
  backgroundColor: string;
  backgroundImage?: string;
  textColor?: string;
  hoverTextColor?: string;
  overlayOpacity?: string; // New prop for overlay opacity
  overlayColor?: string;
  buttonBgColor?: string;
}

interface SectionHeadingProps {
  overline: string;
  heading: string;
  description: string;
}

// Reusable Card Component
const Card: React.FC<CardProps> = ({
  title,
  subtitle,
  backgroundColor,
  backgroundImage,
  textColor = "text-white",
  hoverTextColor = "text-black",
  overlayColor = "bg-black",
  overlayOpacity = "opacity-40",
  buttonBgColor = "bg-transparent",
}) => {
  return (
    <div
      className={`relative p-6 min-h-[300px] flex flex-col justify-between ${backgroundColor} ${textColor} overflow-hidden`}
      style={
        backgroundImage
          ? {
              backgroundImage: `url(${backgroundImage})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }
          : {}
      }
    >
      {/* Overlay for better text readability when using background images */}
      {backgroundImage && (
        <div
          className={`absolute inset-0 ${overlayColor} ${overlayOpacity}`}
        ></div>
      )}

      <div className="relative z-10">
        <h3 className="text-xl md:text-2xl font-bold mb-2 leading-tight">
          {title}
        </h3>
        {subtitle && (
          <p className="text-sm md:text-base opacity-90 mb-4">{subtitle}</p>
        )}
      </div>

      <div className="relative z-10">
        <Button
          variant="outline"
          className={`${buttonBgColor} border-white hover:border-[#005BBB] ${textColor} hover:bg-[#005BBB] hover:${hoverTextColor} transition-colors duration-300 cursor-pointer`}
        >
          Discover more
        </Button>
      </div>
    </div>
  );
};

// Reusable Section Heading Component
const SectionHeading: React.FC<SectionHeadingProps> = ({
  overline,
  heading,
  description,
}) => {
  return (
    <div className="space-y-4">
      <div className="text-[#73B200] text-sm font-semibold tracking-wider uppercase">
        {overline}
      </div>
      <h2 className="text-2xl md:text-3xl font-bold text-gray-900 leading-tight">
        {heading}
      </h2>
      <p className="text-gray-600 text-base md:text-lg leading-relaxed">
        {description}
      </p>
    </div>
  );
};

// Main Component
const FacilitiesSection: React.FC = () => {
  const cards: CardProps[] = [
    {
      title: "School facilities",
      // subtitle: "Integer mi senectus maecenas pede facilisis praesent torquent",
      backgroundColor: "bg-[#73B200]",
      // buttonBgColor: "bg-[#005BBB]",
    },
    {
      title: "Campus Life & Community",
      backgroundColor: "bg-gray-700",
      backgroundImage:
        "https://dsnairobi.de/wp-content/uploads/bb-plugin/cache/news-landscape-37d23a3c952ad5d2c72e0660c100721c-.jpg",
      // buttonBgColor: "",
    },
    {
      title: "Co-curricular activities",
      backgroundColor: "bg-gray-200",
      textColor: "text-white",
      backgroundImage:
        "https://dsnairobi.de/wp-content/uploads/bb-plugin/cache/anlagen-landscape-7f52cc6b343a66a4220f860c98b0b69b-.jpg",
      overlayColor: "bg-black",
      overlayOpacity: "opacity-40",
      // buttonBgColor: "",
    },
    {
      title: "CSR/community programs",
      backgroundColor: "bg-gray-200",
      textColor: "text-white",
      backgroundImage:
        "https://images.unsplash.com/photo-1716558833641-0a2ac4bc6849?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlsZHJlbiUyMHBsYXlpbmclMjBzY2hvb2wlMjBwbGF5Z3JvdW5kfGVufDF8fHx8MTc1ODAxMzg0OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", // Students walking
      overlayColor: "bg-black",
      overlayOpacity: "opacity-30",
      // buttonBgColor: "",
    },
  ];

  return (
    <div className="w-full bg-white">
      {/* Main Section */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="text-center mb-20">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
            The <span className="text-emerald-600">German School</span>{" "}
            Experience
          </h2>

          {/* Divider */}
          <div className="mx-auto w-20 h-1 bg-[#73B200] rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left Side - Cards Grid */}
          <div className="order-2 lg:order-1">
            <div className="grid grid-cols-1 sm:grid-cols-2">
              {cards.map((card, index) => (
                <Card
                  key={index}
                  title={card.title}
                  subtitle={card.subtitle}
                  backgroundColor={card.backgroundColor}
                  backgroundImage={card.backgroundImage}
                  textColor={card.textColor}
                  overlayColor={card.overlayColor}
                  overlayOpacity={card.overlayOpacity}
                  buttonBgColor={card.buttonBgColor}
                />
              ))}
            </div>
          </div>

          {/* Right Side - Text Section */}
          <div className="order-1 lg:order-2 flex flex-col justify-center">
            <SectionHeading
              overline="WHO WE ARE"
              heading="Knowledge will bring you the opportunity to make a difference."
              description="Mus volutpat ultrices massa nec fusce. Massa ac porttitor nascetur auctor cursus himenaeos velit ligula justo torquent hac. Pede quisque augue iaculis auctor nisl. Tortor ligula mus elit pede risus luctus adipiscing nisl."
            />

            <div className="flex flex-col sm:flex-row gap-4 mt-8">
              <Button className="bg-[#73B200] hover:bg-[#005BBB] text-white px-8 py-3 text-base font-medium rounded-sm cursor-pointer">
                Apply Now
              </Button>
              <Button
                variant="outline"
                className="border-[#73B200] text-[#73B200] hover:bg-[#005BBB] hover:text-white px-8 py-3 text-base font-medium rounded-sm cursor-pointer"
              >
                Discover more
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Video Player Section */}
      <div className="w-full relative">
        <div className="relative w-full h-[60vh] md:h-[70vh] lg:h-[80vh] overflow-hidden">
          {/* YouTube Video Background */}
          <div className="absolute inset-0 w-full h-full">
            <iframe
              className="w-full h-full "
              src="https://www.youtube.com/embed/XgwSwqHRCTM"
              title="CynthiaUNTAMED| German School Nairobi visit"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FacilitiesSection;
