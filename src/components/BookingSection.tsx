import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, Clock, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

const BookingSection = () => {
  const courts = [
    {
      icon: Calendar,
      title: "Basketball Courts",
      description: "Professional indoor courts available 7 days a week",
      price: "£25/hour",
    },
    {
      icon: Clock,
      title: "Tennis Courts",
      description: "Indoor and outdoor courts with premium surfaces",
      price: "£30/hour",
    },
    {
      icon: Users,
      title: "Badminton Courts",
      description: "Competition-standard courts for singles and doubles",
      price: "£20/hour",
    },
  ];

  return (
    <section id="booking" className="py-20 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Book Your Court
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Reserve your spot at our premium facilities. Easy booking, flexible hours, and competitive rates.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {courts.map((court, index) => (
            <Card
              key={index}
              className="hover:shadow-2xl transition-shadow duration-300 border-2 hover:border-primary"
            >
              <CardHeader>
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center mb-4">
                  <court.icon className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-2xl">{court.title}</CardTitle>
                <CardDescription className="text-base">
                  {court.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-accent">
                    {court.price}
                  </span>
                  <Button className="bg-primary hover:bg-primary/90">
                    Book Now
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground text-lg px-8">
            View All Available Times
          </Button>
        </div>
      </div>
    </section>
  );
};

export default BookingSection;
