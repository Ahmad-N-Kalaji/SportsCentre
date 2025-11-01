import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dumbbell, Activity, Zap } from "lucide-react";
import adultImage from "@/assets/adult-courses.jpg";

const AdultCourses = () => {
  const courses = [
    {
      icon: Dumbbell,
      title: "Fitness Classes",
      sessions: "20+ classes per week",
      description: "From yoga to HIIT, find your perfect workout",
    },
    {
      icon: Activity,
      title: "Personal Training",
      sessions: "1-on-1 sessions",
      description: "Customized programs to achieve your goals",
    },
    {
      icon: Zap,
      title: "Sports Leagues",
      sessions: "Seasonal leagues",
      description: "Competitive and recreational leagues for all levels",
    },
  ];

  return (
    <section id="adults" className="py-20 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1 relative">
            <img
              src={adultImage}
              alt="Adults participating in fitness courses"
              className="rounded-2xl shadow-2xl w-full h-[600px] object-cover"
            />
            <div className="absolute -top-6 -right-6 bg-primary text-primary-foreground p-6 rounded-xl shadow-xl">
              <p className="text-4xl font-bold">1000+</p>
              <p className="text-sm">Active Members</p>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Adult Courses & Programs
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Whether you're looking to stay fit, compete, or simply have fun, we offer a wide range of programs tailored for adults of all fitness levels.
            </p>

            <div className="space-y-6 mb-8">
              {courses.map((course, index) => (
                <Card key={index} className="border-l-4 border-l-primary hover:shadow-xl transition-shadow">
                  <CardHeader>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center flex-shrink-0">
                        <course.icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <CardTitle className="text-xl">{course.title}</CardTitle>
                        <p className="text-sm font-semibold text-primary">
                          {course.sessions}
                        </p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{course.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground text-lg px-8">
              Explore All Courses
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AdultCourses;
