import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { Calendar, UserPlus, Users2, FileText, ArrowRight } from "lucide-react";

export function QuickLinks() {
  const quickLinks = [
    {
      icon: UserPlus,
      titleDE: "Anmeldung",
      titleEN: "Admissions",
      descriptionDE: "Informationen zur Anmeldung und Aufnahme",
      descriptionEN: "Information about application and admission",
      color: "bg-blue-500",
      href: "#admissions",
    },
    {
      icon: Calendar,
      titleDE: "Schulkalender",
      titleEN: "School Calendar",
      descriptionDE: "Alle wichtigen Termine und Veranstaltungen",
      descriptionEN: "All important dates and events",
      color: "bg-purple-500",
      href: "#calendar",
    },
    {
      icon: Users2,
      titleDE: "Elternportal",
      titleEN: "Parent Portal",
      descriptionDE: "Zugang für Eltern und Erziehungsberechtigte",
      descriptionEN: "Access for parents and guardians",
      color: "bg-orange-500",
      href: "#parent-portal",
    },
    {
      icon: FileText,
      titleDE: "Downloads",
      titleEN: "Downloads",
      descriptionDE: "Formulare, Dokumente und Informationen",
      descriptionEN: "Forms, documents and information",
      color: "bg-green-500",
      href: "#downloads",
    },
  ];

  return (
    <section className="py-16 bg-[#4ade80] bg-opacity-5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Schnellzugriff
          </h2>
          <p className="text-lg text-gray-600">
            Wichtige Links und Informationen auf einen Blick
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {quickLinks.map((link, index) => {
            const IconComponent = link.icon;
            return (
              <Card
                key={index}
                className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <CardContent className="p-6 text-center">
                  <div
                    className={`${link.color} rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}
                  >
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">
                    {link.titleDE}
                  </h3>
                  <p className="text-sm text-gray-600 mb-4">
                    {link.descriptionDE}
                  </p>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-[#4ade80] hover:text-white hover:bg-[#4ade80] group/btn"
                  >
                    Öffnen
                    <ArrowRight className="w-4 h-4 ml-1 group-hover/btn:translate-x-1 transition-transform" />
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
