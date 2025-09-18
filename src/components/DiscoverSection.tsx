import React from "react";
import { Button } from "@/components/ui/button";

type CardProps = {
  title: string;
  imageSrc: string;
  buttonText: string;
};

const Card: React.FC<CardProps> = ({ title, imageSrc, buttonText }) => {
  return (
    <div className="relative h-112 overflow-hidden group">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-transform duration-300 group-hover:scale-105"
        style={{ backgroundImage: `url(${imageSrc})` }}
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black opacity-50" />

      {/* Content */}
      <div className="relative z-10 flex flex-col justify-between h-full p-6">
        {/* Date */}

        {/* Title */}
        <div className="flex-1 flex flex-col items-center justify-center space-y-5">
          <h3 className="text-white text-2xl md:text-3xl font-bold text-center leading-tight">
            {title}
          </h3>
          <div className="flex items-center justify-between">
            {/* Main Button (READ MORE) */}
            <Button className="bg-[#73B200] hover:bg-[#005BBB] text-white px-8 py-2 text-sm font-medium rounded-sm ml-auto cursor-pointer">
              {buttonText}
            </Button>
          </div>
        </div>

        {/* Buttons */}
      </div>
    </div>
  );
};

const DiscoverSection: React.FC = () => {
  const cardData: CardProps[] = [
    {
      title: "Admissions",
      imageSrc:
        "https://dsnairobi.de/wp-content/uploads/bb-plugin/cache/anmeldung-landscape-3a4ea6c64d85453a145e787c97ffe776-.jpg", // Replace with your actual image path
      buttonText: "READ MORE",
    },
    {
      title: "Calendar",
      imageSrc:
        "https://images.unsplash.com/photo-1650504148053-ae51b12dc1d4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxraW5kZXJnYXJ0ZW4lMjBjaGlsZHJlbiUyMHBsYXlpbmd8ZW58MXx8fHwxNzU3OTE5Mzg3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", // Replace with your actual image path
      buttonText: "READ MORE",
    },
    {
      title: "Parent portal",
      imageSrc:
        "https://plus.unsplash.com/premium_photo-1677567996070-68fa4181775a?q=80&w=1472&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", // Replace with your actual image path
      buttonText: "READ MORE",
    },
  ];

  return (
    <section className="py-12 w-full">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1">
        {cardData.map((card, index) => (
          <Card
            key={index}
            title={card.title}
            imageSrc={card.imageSrc}
            buttonText={card.buttonText}
          />
        ))}
      </div>
    </section>
  );
};

export default DiscoverSection;
