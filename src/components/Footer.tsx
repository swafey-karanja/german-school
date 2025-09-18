import Link from "next/link";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Separator } from "./ui/separator";
import {
  MapPin,
  Phone,
  Mail,
  Facebook,
  Twitter,
  Instagram,
  Youtube,
} from "lucide-react";
import Image from "next/image";

export function Footer() {
  const quickLinks = [
    { title: "Über uns", href: "#about" },
    { title: "Kindergarten", href: "#kindergarten" },
    { title: "Grundschule", href: "#primary" },
    { title: "Weiterführende Schule", href: "#secondary" },
    { title: "Aufnahme", href: "#admissions" },
    { title: "Kontakt", href: "#contact" },
  ];

  const resources = [
    { title: "Schulkalender", href: "#calendar" },
    { title: "Downloads", href: "#downloads" },
    { title: "Elternportal", href: "#parent-portal" },
    { title: "Neuigkeiten", href: "#news" },
    { title: "Stellenangebote", href: "#careers" },
    { title: "Alumni", href: "#alumni" },
  ];

  const schools = [
    { title: "Kindergarten", href: "#calendar" },
    { title: "Primary School", href: "#downloads" },
    { title: "Secondary School", href: "#parent-portal" },
  ];

  const policies = [
    { title: "Datenschutz", href: "#privacy" },
    { title: "Impressum", href: "#imprint" },
    { title: "Nutzungsbedingungen", href: "#terms" },
    { title: "Cookie-Richtlinie", href: "#cookies" },
  ];

  const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Youtube, href: "#", label: "YouTube" },
  ];

  return (
    <footer className="bg-gray-100 text-black">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-5 gap-8 py-15">
          {/* Contact Information */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2 mb-4">
              <Link href="/" className="flex items-center space-x-1 ">
                <Image
                  src="/German School Nairobi.png"
                  alt=""
                  width={200}
                  height={100}
                  // fill
                />
              </Link>
            </div>

            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-[#4ade80] mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-normal">Musterstraße 123</p>
                  <p className="text-sm font-normal">90402 Nürnberg</p>
                  <p className="text-sm font-normal">Deutschland</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-[#4ade80]" />
                <span className="text-sm font-normal">+49 (0) 911 123 456</span>
              </div>

              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-[#4ade80]" />
                <span className="text-sm font-normal">
                  info@dsn-nuernberg.de
                </span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-sm text-black font-normal hover:text-[#4ade80] transition-colors"
                  >
                    {link.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Policies */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Policies</h4>
            <ul className="space-y-2">
              {resources.map((resource, index) => (
                <li key={index}>
                  <a
                    href={resource.href}
                    className="text-sm text-black font-normal hover:text-[#4ade80] transition-colors"
                  >
                    {resource.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Schools */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Schools</h4>
            <ul className="space-y-2">
              {schools.map((school, index) => (
                <li key={index}>
                  <a
                    href={school.href}
                    className="text-sm text-black font-normal hover:text-[#4ade80] transition-colors"
                  >
                    {school.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter Signup */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Newsletter</h4>
            <p className="text-sm text-black mb-4 font-normal">
              Bleiben Sie über wichtige Neuigkeiten und Veranstaltungen
              informiert.
            </p>
            <div className="space-y-3">
              <Input
                type="email"
                placeholder="Enter your E-mail Adrress"
                className="bg-white border-white text-black placeholder-gray-400 focus:border-[#4ade80]"
              />
              <Button
                className="border-[#73B200] text-white bg-[#73B200] hover:bg-[#005BBB] px-8 py-3 text-base font-normal rounded-sm w-full cursor-pointer"
                size="sm"
              >
                Subscribe
              </Button>
            </div>
            <p className="text-xs text-black mt-2">
              Mit der Anmeldung stimmen Sie unserer Datenschutzerklärung zu.
            </p>
          </div>
        </div>

        <Separator className="bg-gray-700 my-8" />

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="text-sm text-black font-medium">
            © 2024 Deutsche Schule Nürnberg. Alle Rechte vorbehalten.
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            {policies.map((policy, index) => (
              <a
                key={index}
                href={policy.href}
                className="text-sm font-medium text-black hover:text-[#4ade80] transition-colors"
              >
                {policy.title}
              </a>
            ))}
          </div>
        </div>

        {/* School Values */}
        <div className="mt-8 pt-8 border-t border-gray-700">
          <div className="text-center">
            <p className="text-md text-black mb-2 font-medium">Unsere Werte</p>
            <div className="flex flex-wrap justify-center gap-4 text-sm font-medium text-[#4ade80]">
              <span>Vertrauen</span>
              <span>•</span>
              <span>Verbundenheit</span>
              <span>•</span>
              <span>Verantwortung</span>
              <span>•</span>
              <span>Verwirklichen</span>
            </div>
            {/* Social Media */}
            <div className="pt-10">
              <h4 className="text-md font-semibold mb-3">Folgen Sie uns</h4>
              <div className="flex justify-center space-x-3">
                {socialLinks.map((social, index) => {
                  const IconComponent = social.icon;
                  return (
                    <a
                      key={index}
                      href={social.href}
                      className="bg-[#4ade80]/80 text-white hover:text-white p-2 rounded-full hover:bg-[#4ade80] transition-colors"
                      aria-label={social.label}
                    >
                      <IconComponent className="w-6 h-6" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
