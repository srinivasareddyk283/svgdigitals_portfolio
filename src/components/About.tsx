import { Camera, Film, Award } from "lucide-react";

export const About = () => {
  const features = [
    {
      icon: Camera,
      title: "Professional Photography",
      description: "Capturing timeless moments with artistic precision"
    },
    {
      icon: Film,
      title: "Cinematic Videography",
      description: "Creating visual stories that move hearts"
    },
    {
      icon: Award,
      title: "Award-Winning Quality",
      description: "Excellence recognized by industry leaders"
    }
  ];

  return (
    <section id="about" className="py-20 px-4 relative overflow-hidden">
      {/* Spotlight Background Effect */}
      <div className="spotlight absolute inset-0" />
      
      <div className="container mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16 animate-fade-in">
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-3 md:mb-4 text-glow">
            About <span className="text-primary">Us</span>
          </h2>
        </div>

        {/* Main Content Card */}
        <div className="max-w-4xl mx-auto glass rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-12 mb-8 md:mb-12 hover-lift">
          <div className="text-center mb-8 sm:mb-10 md:mb-12">
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl leading-relaxed text-foreground/90 px-2">
              <span className="text-primary font-bold">Sri Vijaya Gayatri Digitals</span> is where art meets technology — 
              capturing emotions, stories, and timeless memories through our lens.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="text-center group"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="w-14 h-14 sm:w-16 sm:h-16 mx-auto mb-3 sm:mb-4 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-all group-hover:scale-110">
                  <feature.icon className="w-7 h-7 sm:w-8 sm:h-8 text-primary" />
                </div>
                <h3 className="font-display text-base sm:text-lg font-bold mb-2 text-foreground">
                  {feature.title}
                </h3>
                <p className="text-sm text-foreground/70 px-2">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Shutter Ring Animation */}
        <div className="flex justify-center">
          <div className="w-32 h-32 rounded-full border-4 border-primary/30 relative animate-glow-pulse">
            <div className="absolute inset-2 rounded-full border-4 border-primary/50" />
            <div className="absolute inset-4 rounded-full border-4 border-primary/70" />
            <div className="absolute inset-6 rounded-full bg-primary/20" />
          </div>
        </div>
      </div>
    </section>
  );
};
