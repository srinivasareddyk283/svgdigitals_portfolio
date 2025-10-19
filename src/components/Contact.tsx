import { Phone, Instagram, Youtube, Mail, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

export const Contact = () => {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    toast.success("Thank you! We'll get back to you soon.");
    (e.target as HTMLFormElement).reset();
  };

  const contactInfo = [
    {
      icon: Phone,
      label: "Phone",
      value: "9849658327",
      link: "tel:9849658327"
    },
    {
      icon: Instagram,
      label: "Instagram",
      value: "@srivijayagayatridigitals",
      link: "https://instagram.com/srivijayagayatridigitals"
    },
    {
      icon: Youtube,
      label: "YouTube",
      value: "Sri Vijaya Gayatri Digitals",
      link: "https://youtube.com/@srivijayagayatridigitals"
    }
  ];

  return (
    <section id="contact" className="py-20 px-4">
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16 animate-fade-in">
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-3 md:mb-4 text-glow">
            Get In <span className="text-primary">Touch</span>
          </h2>
          <p className="text-base md:text-lg text-foreground/70 max-w-2xl mx-auto px-4">
            Let's create something beautiful together
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Info */}
          <div className="space-y-6 sm:space-y-8 animate-slide-up">
            <div className="glass rounded-xl sm:rounded-2xl p-6 sm:p-8">
              <h3 className="font-display text-xl sm:text-2xl font-bold mb-4 sm:mb-6 text-foreground">
                Contact Information
              </h3>
              <div className="space-y-6">
                {contactInfo.map((item, index) => (
                  <a
                    key={index}
                    href={item.link}
                    target={item.icon !== Phone ? "_blank" : undefined}
                    rel={item.icon !== Phone ? "noopener noreferrer" : undefined}
                    className="flex items-center gap-4 group hover-lift p-4 rounded-lg hover:bg-primary/10 transition-all"
                  >
                    <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center group-hover:bg-primary group-hover:scale-110 transition-all">
                      <item.icon className="w-6 h-6 text-primary group-hover:text-primary-foreground" />
                    </div>
                    <div>
                      <p className="text-sm text-foreground/60">{item.label}</p>
                      <p className="font-medium text-foreground group-hover:text-primary transition-colors">
                        {item.value}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Social Media Cards */}
            <div className="flex gap-4">
              <a
                href="https://instagram.com/srivijayagayatridigitals"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 glass rounded-xl p-6 flex flex-col items-center gap-3 hover-lift group"
              >
                <Instagram className="w-8 h-8 text-primary group-hover:scale-110 transition-transform" />
                <span className="text-sm font-medium">Instagram</span>
              </a>
              <a
                href="https://youtube.com/@srivijayagayatridigitals"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 glass rounded-xl p-6 flex flex-col items-center gap-3 hover-lift group"
              >
                <Youtube className="w-8 h-8 text-primary group-hover:scale-110 transition-transform" />
                <span className="text-sm font-medium">YouTube</span>
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="glass rounded-xl sm:rounded-2xl p-6 sm:p-8 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <h3 className="font-display text-xl sm:text-2xl font-bold mb-4 sm:mb-6 text-foreground">
              Send Us a Message
            </h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-2 text-foreground/80">
                  Name
                </label>
                <Input
                  id="name"
                  type="text"
                  required
                  placeholder="Your name"
                  className="glass border-primary/20 focus:border-primary"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2 text-foreground/80">
                  Email
                </label>
                <Input
                  id="email"
                  type="email"
                  required
                  placeholder="your.email@example.com"
                  className="glass border-primary/20 focus:border-primary"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2 text-foreground/80">
                  Message
                </label>
                <Textarea
                  id="message"
                  required
                  placeholder="Tell us about your project..."
                  rows={5}
                  className="glass border-primary/20 focus:border-primary resize-none"
                />
              </div>
              <Button
                type="submit"
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-display font-bold text-lg py-6"
              >
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
