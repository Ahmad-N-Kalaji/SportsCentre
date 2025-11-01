import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Star, Trophy, Heart } from "lucide-react";
import childrenImage from "@/assets/children-activities.jpg";

const ChildrenActivities = () => {
  const activities = [
    {
      icon: Star,
      title: "Junior Sports Camps",
      age: "Ages 5-12",
      description: "Fun-filled sports camps during school holidays",
    },
    {
      icon: Trophy,
      title: "Skill Development",
      age: "Ages 8-16",
      description: "Professional coaching to enhance athletic abilities",
    },
    {
      icon: Heart,
      title: "Multi-Sport Programs",
      age: "Ages 6-14",
      description: "Try different sports and discover your passion",
    },
  ];

  return (
    <section id="children" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Children Activities
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Give your children the gift of sports. Our programs are designed to build confidence, develop skills, and foster a lifelong love of physical activity.
            </p>

            <div className="space-y-6 mb-8">
              {activities.map((activity, index) => (
                <Card key={index} className="border-l-4 border-l-accent">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center flex-shrink-0">
                        <activity.icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-foreground mb-1">
                          {activity.title}
                        </h3>
                        <p className="text-sm font-semibold text-accent mb-2">
                          {activity.age}
                        </p>
                        <p className="text-muted-foreground">
                          {activity.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Button size="lg" className="bg-primary hover:bg-primary/90 text-lg px-8">
              View All Children Programs
            </Button>
          </div>

          <div className="relative">
            <img
              src={childrenImage}
              alt="Children enjoying sports activities"
              className="rounded-2xl shadow-2xl w-full h-[600px] object-cover"
            />
            <div className="absolute -bottom-6 -left-6 bg-accent text-accent-foreground p-6 rounded-xl shadow-xl">
              <p className="text-4xl font-bold">500+</p>
              <p className="text-sm">Happy Young Athletes</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ChildrenActivities;
