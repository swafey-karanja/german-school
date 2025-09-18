import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Calendar, ArrowRight, Clock, Tag } from "lucide-react";

export function NewsEvents() {
  const news = [
    {
      title: "International Science Fair 2025",
      excerpt:
        "Our students showcase innovative projects at the annual science fair, demonstrating creativity and scientific thinking.",
      date: "March 10, 2025",
      readTime: "3 min read",
      category: "Events",
      image:
        "https://images.unsplash.com/photo-1584988592525-2e97c5d3683b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaWdoJTIwc2Nob29sJTIwc3R1ZGVudHMlMjBzY2llbmNlfGVufDF8fHx8MTc1ODAwODU1MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      featured: true,
    },
    {
      title: "IB Results Excellence",
      excerpt:
        "Congratulations to our Class of 2024 for achieving outstanding IB Diploma results with a 100% pass rate.",
      date: "February 28, 2025",
      readTime: "2 min read",
      category: "Academic",
      image:
        "https://images.unsplash.com/photo-1509062522246-3755977927d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50cyUyMGxlYXJuaW5nJTIwY2xhc3Nyb29tfGVufDF8fHx8MTc1NzkyMzE0Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      featured: false,
    },
    {
      title: "New Sports Complex Opening",
      excerpt:
        "Our state-of-the-art sports facility opens next month, featuring modern equipment and outdoor courts.",
      date: "February 15, 2025",
      readTime: "4 min read",
      category: "Campus",
      image:
        "https://images.unsplash.com/photo-1672073233308-f58af32a0761?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2hvb2wlMjBidWlsZGluZyUyMG1vZGVybiUyMGFyY2hpdGVjdHVyZXxlbnwxfHx8fDE3NTc5MjYwODV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      featured: false,
    },
    {
      title: "Cultural Exchange Program",
      excerpt:
        "Students participate in our sister school exchange program with schools in Germany and other international partners.",
      date: "February 5, 2025",
      readTime: "5 min read",
      category: "International",
      image:
        "https://images.unsplash.com/photo-1650504148053-ae51b12dc1d4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxraW5kZXJnYXJ0ZW4lMjBjaGlsZHJlbiUyMHBsYXlpbmd8ZW58MXx8fHwxNzU3OTE5Mzg3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      featured: false,
    },
  ];

  const getCategoryColor = (category: string) => {
    const colors = {
      Events: "bg-emerald-100 text-emerald-800",
      Academic: "bg-blue-100 text-blue-800",
      Campus: "bg-indigo-100 text-indigo-800",
      International: "bg-purple-100 text-purple-800",
    };
    return (
      colors[category as keyof typeof colors] || "bg-gray-100 text-gray-800"
    );
  };

  const featuredNews = news.find((item) => item.featured);
  const regularNews = news.filter((item) => !item.featured);

  return (
    <section className="py-10 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-15">
          <span className="inline-block px-4 py-2 bg-emerald-100 text-emerald-800 rounded-full text-sm font-medium mb-4">
            Latest Updates
          </span>
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
            Latest <span className="text-emerald-600">News & Events</span>{" "}
          </h2>

          {/* Divider */}
          <div className="mx-auto w-20 h-1 bg-[#73B200] rounded-full"></div>
        </div>

        <div className="lg:grid lg:grid-cols-12 lg:gap-8">
          {/* Featured Article */}
          {featuredNews && (
            <div className="lg:col-span-7 mb-12 lg:mb-0">
              <article className="group cursor-pointer">
                <div className="aspect-[16/10] rounded-2xl overflow-hidden mb-6">
                  <ImageWithFallback
                    src={featuredNews.image}
                    alt={featuredNews.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                <div className="flex items-center gap-2 mb-2">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${getCategoryColor(
                      featuredNews.category
                    )}`}
                  >
                    <Tag className="inline-block w-3 h-3 mr-1" />
                    {featuredNews.category}
                  </span>
                  <div className="flex items-center text-gray-500 text-sm">
                    <Calendar className="w-4 h-4 mr-1" />
                    {featuredNews.date}
                  </div>
                  <div className="flex items-center text-gray-500 text-sm">
                    <Clock className="w-4 h-4 mr-1" />
                    {featuredNews.readTime}
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-[#4A7729] transition-colors">
                  {featuredNews.title}
                </h3>

                <p className="text-md text-gray-600 mb-6 leading-relaxed">
                  {featuredNews.excerpt}
                </p>
                {/* Main Button (READ MORE) */}
                <Button className="bg-[#73B200] hover:bg-[#005BBB] text-white px-8 py-2 text-base font-medium rounded-sm ml-auto cursor-pointer">
                  Read Full Story
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </article>
            </div>
          )}

          {/* Regular Articles */}
          <div className="lg:col-span-5 mt-1">
            <div className="space-y-8">
              {regularNews.map((article, index) => (
                <article key={index} className="group cursor-pointer">
                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-24 h-24 rounded-xl overflow-hidden">
                        <ImageWithFallback
                          src={article.image}
                          alt={article.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-2">
                        <span
                          className={`px-2 py-1 rounded-md text-xs font-medium ${getCategoryColor(
                            article.category
                          )}`}
                        >
                          {article.category}
                        </span>
                        <span className="text-gray-500 text-xs">
                          {article.date}
                        </span>
                      </div>

                      <h4 className="font-semibold text-gray-900 mb-2 group-hover:text-[#4A7729] transition-colors line-clamp-2">
                        {article.title}
                      </h4>

                      <p className="text-sm text-gray-600 line-clamp-2 mb-2">
                        {article.excerpt}
                      </p>

                      <div className="flex items-center text-xs text-gray-500">
                        <Clock className="w-3 h-3 mr-1" />
                        {article.readTime}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-8 text-center">
              <Button
                variant="outline"
                className="border-[#73B200] text-[#73B200] hover:bg-[#005BBB] hover:text-white px-8 py-3 text-base font-medium rounded-sm w-full cursor-pointer"
              >
                View All News
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
