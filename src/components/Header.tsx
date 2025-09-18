"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  Search,
  Menu,
  ChevronDown,
  Mail,
  Phone,
  Facebook,
  Twitter,
  Linkedin,
  MapPin,
  Globe,
} from "lucide-react";
import Image from "next/image";

// Type definitions
type NavLink = {
  label: string;
  href: string;
  hasDropdown?: boolean;
};

type SocialLink = {
  icon: React.ComponentType<{ className?: string }>;
  href: string;
  label: string;
};

// Navigation data
const navLinks: NavLink[] = [
  { label: "Home", href: "/", hasDropdown: false },
  { label: "About Us", href: "/pages", hasDropdown: true },
  { label: "Kindergarten", href: "/services", hasDropdown: true },
  { label: "Primary School", href: "/portfolios", hasDropdown: true },
  { label: "Secondary School", href: "/blog", hasDropdown: true },
];

const navLinksGerman: NavLink[] = [
  { label: "Startseite", href: "/", hasDropdown: false },
  { label: "Über uns", href: "/pages", hasDropdown: true },
  { label: "Kindergarten", href: "/services", hasDropdown: true },
  { label: "Grundschule", href: "/portfolios", hasDropdown: true },
  { label: "Weiterführende Schule", href: "/blog", hasDropdown: true },
];

const socialLinks: SocialLink[] = [
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: MapPin, href: "#", label: "Pinterest" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
];

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState<"en" | "de">("en");

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Toggle language function
  const toggleLanguage = () => {
    setCurrentLanguage(currentLanguage === "en" ? "de" : "en");
  };

  // Get the appropriate navigation links based on current language
  const getNavLinks = () => {
    return currentLanguage === "en" ? navLinks : navLinksGerman;
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out">
      {/* Top Bar - Hidden on scroll */}
      <div
        className={`transition-all duration-300 ease-in-out ${
          isScrolled ? "h-0 opacity-0 overflow-hidden" : "h-auto opacity-100"
        } bg-transparent backdrop-blur-lg`}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between py-2 text-sm">
            {/* Left side - Contact info */}
            <div className="hidden lg:flex items-center space-x-6 text-white/80">
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4" />
                <span>support@kbiz.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4" />
                <span>(+45) 658 - 69899</span>
              </div>
            </div>

            {/* Right side - Hiring & Social */}
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                {socialLinks.map((social, index) => (
                  <Link
                    key={index}
                    href={social.href}
                    className="w-8 h-8 bg-white/10 hover:bg-[#73B200] rounded-full flex items-center justify-center transition-colors duration-200"
                    aria-label={social.label}
                  >
                    <social.icon className="w-4 h-4 text-white" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav
        className={`transition-all duration-300 ease-in-out ${
          isScrolled ? "bg-white shadow-lg" : "bg-transparent backdrop-blur-lg"
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between py-4">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-1 ">
              <Image
                src="/German School Nairobi.png"
                alt=""
                width={200}
                height={100}
                // fill
              />
            </Link>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center space-x-8">
              {getNavLinks().map((link, index) => (
                <div key={index} className="relative group">
                  <Link
                    href={link.href}
                    className={`flex items-center text-md space-x-1 py-2 transition-colors duration-300 hover:text-[#4ade80] ${
                      isScrolled ? "text-gray-900" : "text-white"
                    }`}
                  >
                    <span className="font-medium">{link.label}</span>
                    {link.hasDropdown && (
                      <ChevronDown className=" mt-0.5 w-4 h-4" />
                    )}
                  </Link>
                </div>
              ))}
            </div>

            {/* Right Side Actions */}
            <div className="flex items-center space-x-4">
              {/* Language Switcher */}
              <button
                onClick={toggleLanguage}
                className={`flex items-center space-x-1 p-2 rounded-full transition-colors duration-300 hover:bg-[#73B200]/10 cursor-pointer ${
                  isScrolled
                    ? "text-gray-700 hover:text-[#4ade80]"
                    : "text-white hover:text-[#4ade80]"
                }`}
                aria-label="Change language"
              >
                <Globe className="w-5 h-5" />
                <span className="text-sm font-medium uppercase">
                  {currentLanguage}
                </span>
              </button>

              {/* Search Icon */}
              <button
                className={`p-2 rounded-full transition-colors duration-300 hover:bg-[#73B200]/30 cursor-pointer ${
                  isScrolled
                    ? "text-gray-700 hover:text-[#73B200]"
                    : "text-white hover:text-[#73B200]"
                }`}
                aria-label="Search"
              >
                <Search className="w-5 h-5" />
              </button>

              {/* Mobile Menu */}
              <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
                <SheetTrigger asChild>
                  <button
                    className={`lg:hidden p-2 rounded-full transition-colors duration-300 ${
                      isScrolled ? "text-gray-700" : "text-white"
                    }`}
                    aria-label="Menu"
                  >
                    <Menu className="w-6 h-6" />
                  </button>
                </SheetTrigger>
                <SheetContent side="right" className="w-80">
                  <div className="flex flex-col h-full">
                    {/* Mobile Logo */}
                    <div className="flex items-center mb-8">
                      <span className="text-2xl font-bold">
                        <span className="text-[#73B200]">K</span>
                        <span className="text-navy-900">biz.</span>
                      </span>
                    </div>

                    {/* Mobile Navigation Links */}
                    <div className="flex flex-col space-y-4">
                      {getNavLinks().map((link, index) => (
                        <Link
                          key={index}
                          href={link.href}
                          onClick={() => setIsMobileMenuOpen(false)}
                          className="flex items-center justify-between py-3 px-4 rounded-lg text-gray-900 hover:bg-pink-50 hover:text-[#73B200] transition-colors duration-200"
                        >
                          <span className="font-medium">{link.label}</span>
                          {link.hasDropdown && (
                            <ChevronDown className="w-4 h-4" />
                          )}
                        </Link>
                      ))}
                    </div>

                    {/* Mobile Language Switcher */}
                    <div className="mt-4">
                      <button
                        onClick={toggleLanguage}
                        className="flex items-center space-x-2 w-full py-3 px-4 rounded-lg text-gray-900 hover:bg-pink-50 hover:text-[#73B200] transition-colors duration-200"
                      >
                        <Globe className="w-4 h-4" />
                        <span className="font-medium">
                          {currentLanguage === "en" ? "Deutsch" : "English"}
                        </span>
                      </button>
                    </div>

                    {/* Mobile Contact Info */}
                    <div className="mt-8 pt-8 border-t border-gray-200 space-y-4">
                      <div className="flex items-center space-x-3 text-gray-600">
                        <Mail className="w-4 h-4" />
                        <span className="text-sm">support@kbiz.com</span>
                      </div>
                      <div className="flex items-center space-x-3 text-gray-600">
                        <Phone className="w-4 h-4" />
                        <span className="text-sm">(+45) 658 - 69899</span>
                      </div>

                      {/* Mobile Social Links */}
                      <div className="flex items-center space-x-2 pt-4">
                        {socialLinks.map((social, index) => (
                          <Link
                            key={index}
                            href={social.href}
                            className="w-10 h-10 bg-pink-100 hover:bg-[#4A7729] hover:text-white rounded-full flex items-center justify-center transition-colors duration-200"
                            aria-label={social.label}
                          >
                            <social.icon className="w-4 h-4" />
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
