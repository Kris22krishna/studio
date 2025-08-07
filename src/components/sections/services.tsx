import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Briefcase, BookOpen, GraduationCap, Users } from "lucide-react"

const corporateServices = [
  {
    icon: <Briefcase className="h-10 w-10 text-accent" />,
    title: 'Recruitment',
    description: 'Access a pool of pre-assessed, industry-ready talent to meet your hiring needs efficiently.'
  },
  {
    icon: <Users className="h-10 w-10 text-accent" />,
    title: 'Corporate Training',
    description: 'Upskill your workforce with our customized training programs designed to enhance productivity and innovation.'
  }
];

const universityServices = [
  {
    icon: <BookOpen className="h-10 w-10 text-accent" />,
    title: 'Industry-Electives',
    description: 'Integrate our industry-vetted elective courses into your curriculum to enhance student employability.'
  },
  {
    icon: <GraduationCap className="h-10 w-10 text-accent" />,
    title: 'Placement Support',
    description: 'Leverage our extensive network of corporate partners to provide your students with premier placement opportunities.'
  }
];

export function Services() {
  return (
    <section id="services" className="py-12 sm:py-16 lg:py-20 bg-background">
      <div className="container mx-auto">
        <div className="text-center">
          <h2 className="font-headline text-3xl font-bold text-primary sm:text-4xl">Our Services</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Tailored solutions for both corporate entities and academic institutions.
          </p>
        </div>
        <Tabs defaultValue="corporates" className="mt-10 w-full">
          <TabsList className="grid w-full grid-cols-2 max-w-md mx-auto">
            <TabsTrigger value="corporates">For Corporates</TabsTrigger>
            <TabsTrigger value="universities">For Universities</TabsTrigger>
          </TabsList>
          <TabsContent value="corporates" className="mt-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {corporateServices.map((service, index) => (
                <Card key={index} className="text-center shadow-md hover:shadow-xl transition-shadow duration-300">
                  <CardHeader>
                    <div className="mx-auto bg-secondary rounded-full p-4 w-fit">{service.icon}</div>
                    <CardTitle className="font-headline pt-4">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription>{service.description}</CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
          <TabsContent value="universities" className="mt-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {universityServices.map((service, index) => (
                <Card key={index} className="text-center shadow-md hover:shadow-xl transition-shadow duration-300">
                  <CardHeader>
                    <div className="mx-auto bg-secondary rounded-full p-4 w-fit">{service.icon}</div>
                    <CardTitle className="font-headline pt-4">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription>{service.description}</CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
