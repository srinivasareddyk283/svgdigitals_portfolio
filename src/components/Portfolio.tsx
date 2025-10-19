import { useState } from "react";
import weddingImg from "@/assets/portfolio-wedding.jpg";
import babybumpImg from "@/assets/portfolio-babybump.jpg";
import preweddingImg from "@/assets/portfolio-prewedding.jpg";
import eventsImg from "@/assets/portfolio-events.jpg";
import portraitsImg from "@/assets/portfolio-portraits.jpg";

const portfolioItems = [
  { id: 1, category: "Weddings", image: weddingImg, title: "Wedding Photography" },
  { id: 2, category: "BabyBumps", image: babybumpImg, title: "Maternity Shoots" },
  { id: 3, category: "Pre-Weddings", image: preweddingImg, title: "Pre-Wedding Sessions" },
  { id: 4, category: "Events", image: eventsImg, title: "Event Coverage" },
  { id: 5, category: "Portraits", image: portraitsImg, title: "Portrait Photography" },
];

export const Portfolio = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const categories = ["All", "Weddings", "BabyBumps", "Pre-Weddings", "Events", "Portraits"];

  const filteredItems = selectedCategory === "All" 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === selectedCategory);

  return (
    <section id="portfolio" className="py-20 px-4">
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16 animate-fade-in">
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-3 md:mb-4 text-glow">
            Our <span className="text-primary">Portfolio</span>
          </h2>
          <p className="text-base md:text-lg text-foreground/70 max-w-2xl mx-auto px-4">
            Discover our finest moments captured through the lens
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 md:gap-4 mb-8 md:mb-12 animate-slide-up px-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-3 py-2 sm:px-4 sm:py-2.5 md:px-6 md:py-3 rounded-lg text-sm sm:text-base font-medium transition-all hover-lift ${
                selectedCategory === category
                  ? "bg-primary text-primary-foreground shadow-lg shadow-primary/50"
                  : "glass text-foreground/70 hover:text-foreground"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              className="portfolio-card glass rounded-xl sm:rounded-2xl overflow-hidden group cursor-pointer"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative aspect-square overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="font-display text-lg sm:text-xl md:text-2xl font-bold text-foreground mb-1 sm:mb-2">
                    {item.title}
                  </h3>
                  <p className="text-primary font-medium text-sm sm:text-base">{item.category}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
