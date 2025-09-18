"use client";

import { useState, useEffect } from "react";
// import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

// Mock ImageWithFallback component

export function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      image:
        "https://images.unsplash.com/photo-1585495299625-a70394b57b40?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBzY2hvb2wlMjBidWlsZGluZyUyMGV4dGVyaW9yfGVufDF8fHx8MTc1NzkxMDU4NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      titleDE: "Willkommen an der Deutschen Schule Nürnberg",
      titleEN: "Welcome to Deutsche Schule Nürnberg",
      subtitleDE: "Exzellente Bildung in einer multikulturellen Gemeinschaft",
      subtitleEN: "Excellence in education within a multicultural community",
    },
    {
      image:
        "https://images.unsplash.com/photo-1509062522246-3755977927d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGFzc3Jvb20lMjBzdHVkZW50cyUyMGxlYXJuaW5nfGVufDF8fHx8MTc1ODAxMzg1MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      titleDE: "Individuelle Förderung für jeden Schüler",
      titleEN: "Individual support for every student",
      subtitleDE: "Moderne Lernmethoden und persönliche Betreuung",
      subtitleEN: "Modern learning methods and personal care",
    },
    {
      image:
        "https://images.unsplash.com/photo-1716558833641-0a2ac4bc6849?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlsZHJlbiUyMHBsYXlpbmclMjBzY2hvb2wlMjBwbGF5Z3JvdW5kfGVufDF8fHx8MTc1ODAxMzg0OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      titleDE: "Gemeinschaft und Entwicklung",
      titleEN: "Community and Development",
      subtitleDE: "Ein Ort zum Lernen, Wachsen und Entdecken",
      subtitleEN: "A place to learn, grow and discover",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 8000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section className="relative h-[85vh] overflow-hidden border-b-5 border-[#73B200]">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? "opacity-100" : "opacity-0"
          }`}
        >
          <ImageWithFallback
            src={slide.image}
            alt="School"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#4A7729] opacity-60" />

          {/* Content positioned on the right side */}
          <div className="absolute inset-0 flex items-center justify-end pr-12 md:pr-24 lg:pr-48">
            <div className="text-right text-white max-w-4xl">
              <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight">
                {slide.titleDE}
              </h1>
              <p className="text-base md:text-lg text-gray-200 leading-relaxed max-w-xl ml-auto">
                {slide.subtitleDE}
              </p>
              {/* Slide Indicators as Lines */}
              <div className="flex justify-end space-x-2 mt-5">
                {slides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`h-2 transition-all duration-300 ${
                      index === currentSlide
                        ? "bg-[#73B200] w-8"
                        : "bg-white w-4 hover:bg-white/60"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/10 backdrop-blur-sm hover:bg-[#73B200]/80 rounded-full p-3 transition-all cursor-pointer"
      >
        <ChevronLeft className="w-5 h-5 text-white" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/10 backdrop-blur-sm hover:bg-[#73B200]/80 rounded-full p-3 transition-all cursor-pointer"
      >
        <ChevronRight className="w-5 h-5 text-white" />
      </button>

      {/* Slide Indicators
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all ${
              index === currentSlide ? "bg-white" : "bg-white/40"
            }`}
          />
        ))}
      </div> */}
    </section>
  );
}
