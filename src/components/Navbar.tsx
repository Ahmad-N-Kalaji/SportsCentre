import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

interface NavbarProps {
  onAuthClick: () => void;
}

const Navbar = ({ onAuthClick }: NavbarProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsOpen(false);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              SportZone
            </h1>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection("booking")}
              className="text-foreground hover:text-primary transition-colors"
            >
              Book a Court
            </button>
            <button
              onClick={() => scrollToSection("children")}
              className="text-foreground hover:text-primary transition-colors"
            >
              Children Activities
            </button>
            <button
              onClick={() => scrollToSection("adults")}
              className="text-foreground hover:text-primary transition-colors"
            >
              Adult Courses
            </button>
            <Button onClick={onAuthClick} className="bg-gradient-to-r from-primary to-accent text-primary-foreground hover:opacity-90 transition-opacity">
              Login / Sign Up
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-foreground"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 space-y-4">
            <button
              onClick={() => scrollToSection("booking")}
              className="block w-full text-left text-foreground hover:text-primary transition-colors py-2"
            >
              Book a Court
            </button>
            <button
              onClick={() => scrollToSection("children")}
              className="block w-full text-left text-foreground hover:text-primary transition-colors py-2"
            >
              Children Activities
            </button>
            <button
              onClick={() => scrollToSection("adults")}
              className="block w-full text-left text-foreground hover:text-primary transition-colors py-2"
            >
              Adult Courses
            </button>
            <Button onClick={onAuthClick} className="w-full bg-gradient-to-r from-primary to-accent text-primary-foreground hover:opacity-90 transition-opacity">
              Login / Sign Up
            </Button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
