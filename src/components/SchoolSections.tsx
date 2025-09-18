import React from "react";
import Image from "next/image";
import { BookOpen, Users, Award } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "./ui/button";

type FeatureSectionProps = {
  overline?: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  statValue: string;
  statLabel: string;
  statIcon?: React.ReactNode;
  reverse?: boolean;
};

const FeatureSection: React.FC<FeatureSectionProps> = ({
  overline,
  title,
  description,
  imageSrc,
  imageAlt,
  statValue,
  statLabel,
  statIcon,
  reverse = false,
}) => {
  const textContent = (
    <div className="flex flex-col justify-center space-y-3">
      <div className="space-y-2">
        <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">
          — {overline}
        </p>
        <h2 className="text-2xl lg:text-3xl font-bold text-[#73B200] leading-tight">
          {title}
        </h2>
      </div>
      <div className="space-y-2">
        <p className="text-md font-normal text-gray-700 leading-tight w-[80%]">
          {description}
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 mt-8">
        <Button className="bg-[#73B200] hover:bg-[#005BBB] text-white px-8 py-3 text-base font-medium rounded-sm cursor-pointer">
          Learn more
        </Button>
        {/* <Button
          variant="outline"
          className="border-[#73B200] text-[#73B200] hover:bg-[#005BBB] hover:text-white px-8 py-3 text-base font-medium rounded-sm"
        >
          Discover more
        </Button> */}
      </div>
    </div>
  );

  const imageContent = (
    <div className="relative">
      {/* Green background container */}
      <div className="absolute -bottom-4 -right-4 w-[calc(100%-2rem)] h-[calc(100%-1rem)] bg-[#73B200] rounded-sm opacity-80 z-0"></div>

      {/* Main image container */}
      <div className="relative z-10">
        {/* Main image */}
        <div className="relative bg-white rounded-md overflow-hidden border-white">
          <Image
            src={imageSrc}
            alt={imageAlt}
            width={500}
            height={400}
            className="w-full h-80 object-cover"
          />
        </div>
      </div>

      {/* Floating stat card */}
      <Card className="absolute -bottom-12 -left-16 bg-[#F2A900] border-none z-20">
        <CardContent className="py-4 px-6 text-center">
          <div className="flex justify-center mb-2">
            {statIcon || <BookOpen className="w-8 h-8 text-gray-800" />}
          </div>
          <div className="text-3xl font-bold text-gray-900 mb-1">
            {statValue}
          </div>
          <div className="text-xs font-normal text-gray-700 uppercase tracking-wider">
            {statLabel}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div
          className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center ${
            reverse ? "lg:grid-flow-col-dense" : ""
          }`}
        >
          <div className={`${reverse ? "lg:col-start-2" : ""}`}>
            {textContent}
          </div>
          <div
            className={`${
              reverse ? "lg:col-start-1" : ""
            } flex justify-center lg:justify-start`}
          >
            {imageContent}
          </div>
        </div>
      </div>
    </section>
  );
};

const SchoolSections: React.FC = () => {
  const sections: FeatureSectionProps[] = [
    {
      overline: "KINDERGATEN",
      title: "Bilingual Kindergarten",
      description:
        "Nurturing young minds through play-based learning, creativity, and early German/English language immersion in a warm, multicultural environment.",
      imageSrc:
        "https://dsnairobi.de/wp-content/uploads/bb-plugin/cache/kiga-landscape-e973f453b7a548af5226e0b5d0aa3349-.jpg",
      imageAlt: "Student learning online",
      statValue: "150+",
      statLabel: "Active Courses",
      statIcon: <BookOpen className="w-8 h-8 text-gray-800" />,
      reverse: false,
    },
    {
      overline: "PRIMARY",
      title: "Primary School",
      description:
        "Building strong academic foundations with innovative teaching methods, emphasizing critical thinking, collaboration, and cultural awareness.",
      imageSrc:
        "https://dsnairobi.de/wp-content/uploads/bb-plugin/cache/grundschule-landscape-bab75bbb148b721239f2e105d8a81652-.jpg",
      imageAlt: "Students collaborating",
      statValue: "25K+",
      statLabel: "Active Students",
      statIcon: <Users className="w-8 h-8 text-gray-800" />,
      reverse: true,
    },
    {
      overline: "SECONDARY",
      title: "Secondary School",
      description:
        "Preparing students for university and careers through rigorous academics, leadership opportunities, and international perspectives leading to IB or Abitur.",
      imageSrc:
        "https://dsnairobi.de/wp-content/uploads/bb-plugin/cache/gymnasium-landscape-41b882258c37729f25ba1a127e9bb67f-.jpg",
      imageAlt: "Certificate achievement",
      statValue: "500+",
      statLabel: "Certificates Issued",
      statIcon: <Award className="w-8 h-8 text-gray-800" />,
      reverse: false,
    },
  ];

  return (
    <div className="bg-white max-w-7xl mx-auto py-20">
      <div className="text-center">
        <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
          Explore<span className="text-emerald-600"> Our</span> Schools
        </h2>

        {/* Divider */}
        <div className="mx-auto w-20 h-1 bg-[#73B200] rounded-full"></div>
      </div>
      {sections.map((section, index) => (
        <FeatureSection key={index} {...section} />
      ))}
    </div>
  );
};

export default SchoolSections;
