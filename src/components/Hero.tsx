import { ChevronDown } from "lucide-react";
import heroCamera from "@/assets/hero-camera.jpg";

export const Hero = () => {
  const scrollToPortfolio = () => {
    const element = document.getElementById("portfolio");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img 
          src={heroCamera} 
          alt="Professional DSLR Camera" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/70 to-background" />
      </div>

      {/* Floating Particles Effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute w-2 h-2 bg-primary/20 rounded-full animate-float" style={{ top: '20%', left: '10%' }} />
        <div className="absolute w-3 h-3 bg-primary/30 rounded-full animate-float" style={{ top: '40%', right: '15%', animationDelay: '1s' }} />
        <div className="absolute w-2 h-2 bg-primary/20 rounded-full animate-float" style={{ top: '60%', left: '20%', animationDelay: '2s' }} />
        <div className="absolute w-4 h-4 bg-primary/10 rounded-full animate-float" style={{ bottom: '30%', right: '10%', animationDelay: '1.5s' }} />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 animate-fade-in">
        <h1 className="font-display text-3xl sm:text-4xl md:text-6xl lg:text-7xl xl:text-8xl font-bold mb-4 md:mb-6 text-glow leading-tight">
          We Capture Moments,
          <br />
          <span className="text-primary">You Live Them</span>
        </h1>
        <p className="text-lg sm:text-xl md:text-2xl text-foreground/80 mb-8 md:mb-12 max-w-2xl mx-auto px-4">
          — Sri Vijaya Gayatri Digitals
        </p>

        {/* Scroll Indicator */}
        <button
          onClick={scrollToPortfolio}
          className="group inline-flex flex-col items-center gap-2 text-primary hover:text-primary/80 transition-all animate-bounce"
        >
          <span className="text-sm font-medium">Explore Our Work</span>
          <div className="w-10 h-10 rounded-full glass flex items-center justify-center group-hover:scale-110 transition-transform">
            <ChevronDown className="w-5 h-5" />
          </div>
        </button>
      </div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};
