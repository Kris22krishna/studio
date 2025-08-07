"use client"

import Image from 'next/image';
import { Card, CardContent } from "@/components/ui/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel"
import Autoplay from "embla-carousel-autoplay"

const partners = [
  { name: 'TechCorp', logo: 'https://placehold.co/150x60.png', hint: 'tech company' },
  { name: 'Innovate Inc', logo: 'https://placehold.co/150x60.png', hint: 'startup logo' },
  { name: 'Global Solutions', logo: 'https://placehold.co/150x60.png', hint: 'global company' },
  { name: 'Future Systems', logo: 'https://placehold.co/150x60.png', hint: 'technology logo' },
  { name: 'University of Excellence', logo: 'https://placehold.co/150x60.png', hint: 'university crest' },
  { name: 'Institute of Technology', logo: 'https://placehold.co/150x60.png', hint: 'college logo' },
  { name: 'National University', logo: 'https://placehold.co/150x60.png', hint: 'university emblem' },
  { name: 'State College', logo: 'https://placehold.co/150x60.png', hint: 'school logo' },
  { name: 'Data Dynamics', logo: 'https://placehold.co/150x60.png', hint: 'data analytics' },
  { name: 'CloudNet', logo: 'https://placehold.co/150x60.png', hint: 'cloud computing' },
];

export function Partners() {
  return (
    <section id="partners" className="py-12 sm:py-16 lg:py-20 bg-background">
      <div className="container mx-auto">
        <div className="text-center">
          <h2 className="font-headline text-3xl font-bold text-primary sm:text-4xl">Our Trusted Partners</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            We are proud to collaborate with leading companies and academic institutions.
          </p>
        </div>
        <div className="mt-10">
          <Carousel
            plugins={[
              Autoplay({
                delay: 2000,
                stopOnInteraction: false,
                stopOnMouseEnter: true,
              }),
            ]}
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full max-w-6xl mx-auto"
          >
            <CarouselContent>
              {partners.map((partner, index) => (
                <CarouselItem key={index} className="sm:basis-1/2 md:basis-1/3 lg:basis-1/5">
                  <div className="p-2">
                    <Card className="bg-card hover:bg-secondary transition-colors">
                      <CardContent className="flex aspect-video items-center justify-center p-6">
                        <Image
                          src={partner.logo}
                          alt={partner.name}
                          width={150}
                          height={60}
                          data-ai-hint={partner.hint}
                          className="grayscale hover:grayscale-0 transition-all duration-300"
                        />
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>
      </div>
    </section>
  );
}
