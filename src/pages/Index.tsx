import { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import BookingSection from "@/components/BookingSection";
import ChildrenActivities from "@/components/ChildrenActivities";
import AdultCourses from "@/components/AdultCourses";
import Footer from "@/components/Footer";
import AuthModal from "@/components/AuthModal";

const Index = () => {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  return (
    <div className="min-h-screen">
      <Navbar onAuthClick={() => setIsAuthModalOpen(true)} />
      <Hero />
      <BookingSection />
      <ChildrenActivities />
      <AdultCourses />
      <Footer />
      <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />
    </div>
  );
};

export default Index;
