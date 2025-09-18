import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Quote } from "lucide-react";
import { Card, CardContent } from "./ui/card";
import { Heart, Users, Target, Lightbulb } from "lucide-react";

export function IntroSection() {
  const values = [
    {
      icon: Heart,
      titleDE: "Vertrauen",
      titleEN: "Trust",
      descriptionDE:
        "Vertrauen bildet das Fundament unserer Schulgemeinschaft.",
      descriptionEN: "Trust forms the foundation of our school community.",
    },
    {
      icon: Users,
      titleDE: "Verbundenheit",
      titleEN: "Connection",
      descriptionDE:
        "Starke Verbindungen zwischen Schülern, Lehrern und Familien.",
      descriptionEN:
        "Strong connections between students, teachers and families.",
    },
    {
      icon: Target,
      titleDE: "Verantwortung",
      titleEN: "Responsibility",
      descriptionDE:
        "Verantwortungsvolles Handeln für sich und die Gemeinschaft.",
      descriptionEN: "Responsible action for oneself and the community.",
    },
    {
      icon: Lightbulb,
      titleDE: "Verwirklichen",
      titleEN: "Realization",
      descriptionDE: "Träume und Potentiale in die Realität umsetzen.",
      descriptionEN: "Turning dreams and potential into reality.",
    },
  ];
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-12 lg:gap-16 items-center">
          {/* Principal's Photo */}
          <div className="lg:col-span-4 mb-6 lg:mb-0">
            <div className="relative">
              <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-lg">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1736939678218-bd648b5ef3bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2hvb2wlMjBwcmluY2lwYWwlMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzU4MDA4NTU0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Dr. Sarah Mueller - Principal"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 bg-white rounded-lg shadow-lg p-3">
                <Quote className="h-6 w-6 text-[#73B200]/60" />
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="lg:col-span-8">
            <div className="mb-6">
              <span className="inline-block px-4 py-2 bg-emerald-100 text-emerald-800 rounded-full text-sm font-medium">
                Welcome Message
              </span>
            </div>

            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
              Willkommen - <span className="text-emerald-600">Welcome</span> -
              Karibu sana!
            </h2>

            <div className="space-y-6 text-md font-medium text-gray-600 leading-relaxed">
              <p>
                &quot;At first glance, the German School Nairobi resembles a
                rural community. On the one hand, this is due to the spacious,
                green grounds, which seem like a retreat in the pulsating big
                city. On the other hand, the feeling is created by the way the
                people at the school get along with each other. They know each
                other, greet strangers, look out for each other, and feel like a
                community. .&quot;
              </p>

              <p>
                &quot;Here at the German School, the big shows in the small, 32
                nations meet, children who have lived in different places in the
                world, children who have grown up here in Kenya and are learning
                the German language. For all our tranquility, we are
                cosmopolitan and modern, working continuously to meet the needs
                of our student body and prepare them for tomorrow in the big
                world. &quot;
              </p>

              <p>&quot;Visit us and You will be warmly welcomed.&quot;</p>
            </div>

            <div className="mt-8 p-6 bg-gray-50 rounded-xl">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
                    <span className="text-emerald-600 font-bold">DM</span>
                  </div>
                </div>
                <div>
                  <div className="font-semibold text-gray-900">
                    Jörg Isenbeck,
                  </div>
                  <div className="text-gray-600">Principal</div>
                </div>
              </div>
            </div>

            {/* Key Features */}
          </div>
          <div className="lg:col-span-12 lg:mb-0">
            <div className="mt-12 grid grid-cols-1 md:grid-cols-4 gap-6">
              {values.map((value, index) => {
                const IconComponent = value.icon;
                return (
                  <Card
                    key={index}
                    className="border-l-4 border-l-[#73B200] hover:shadow-lg transition-shadow"
                  >
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <div className="bg-[#73B200] rounded-full p-3 flex-shrink-0">
                          <IconComponent className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900 mb-2">
                            {value.titleDE}
                          </h3>
                          <p className="text-gray-600 text-sm leading-relaxed">
                            {value.descriptionDE}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
