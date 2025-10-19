import { Instagram, Youtube, Phone } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="py-8 sm:py-10 md:py-12 px-4 border-t border-border/50">
      <div className="container mx-auto">
        <div className="flex flex-col items-center gap-4 sm:gap-6">
          {/* Social Icons */}
          <div className="flex items-center gap-6">
            <a
              href="https://instagram.com/srivijayagayatridigitals"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full glass flex items-center justify-center hover-lift group"
            >
              <Instagram className="w-5 h-5 text-primary group-hover:scale-110 transition-transform" />
            </a>
            <a
              href="https://youtube.com/@srivijayagayatridigitals"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full glass flex items-center justify-center hover-lift group"
            >
              <Youtube className="w-5 h-5 text-primary group-hover:scale-110 transition-transform" />
            </a>
            <a
              href="tel:9849658327"
              className="w-12 h-12 rounded-full glass flex items-center justify-center hover-lift group"
            >
              <Phone className="w-5 h-5 text-primary group-hover:scale-110 transition-transform" />
            </a>
          </div>

          {/* Copyright */}
          <p className="text-center text-foreground/60 text-sm">
            © 2025 Sri Vijaya Gayatri Digitals. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
