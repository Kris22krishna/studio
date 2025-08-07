"use client"
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const milestones = [
  {
    year: '2021',
    title: 'Company Founded',
    description: 'Learners Digital was established with a vision to bridge the skill gap between academia and industry.',
  },
  {
    year: '2022',
    title: 'First 1,000 Trainees',
    description: 'Reached a major milestone by successfully training over 1,000 candidates in various tech domains.',
  },
  {
    year: '2023',
    title: '50+ University Partnerships',
    description: 'Expanded our academic network, partnering with over 50 universities across the country to offer specialized programs.',
  },
  {
    year: '2024',
    title: 'Launch of AI Skilling',
    description: 'Introduced new-age courses in Artificial Intelligence and Machine Learning, catering to future industry demands.',
  },
];

export function Timeline() {
  const [activeMilestone, setActiveMilestone] = useState(milestones.length - 1);

  return (
    <section id="timeline" className="py-12 sm:py-16 lg:py-20 bg-secondary">
      <div className="container mx-auto">
        <div className="text-center">
          <h2 className="font-headline text-3xl font-bold text-primary sm:text-4xl">Our Journey</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            A timeline of our growth, innovation, and impact.
          </p>
        </div>
        <div className="mt-16 w-full max-w-3xl mx-auto">
          <div className="relative">
            <div className="absolute left-1/2 top-2 h-full w-0.5 -translate-x-1/2 bg-border"></div>
            
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div key={index} className="relative flex items-center"
                  onMouseEnter={() => setActiveMilestone(index)}
                >
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                    {/* Placeholder for content on one side */}
                  </div>
                  <div className={`z-10 flex h-14 w-14 items-center justify-center rounded-full shrink-0 transition-all duration-300 cursor-pointer ${activeMilestone === index ? 'bg-primary text-primary-foreground scale-110 shadow-lg' : 'bg-card border-2'}`}>
                    <span className="font-bold">{milestone.year}</span>
                  </div>
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pl-8' : 'pr-8'}`}>
                    <Card className={`transition-all duration-300 ${activeMilestone === index ? 'shadow-2xl scale-105 border-primary' : 'shadow-md'}`}>
                      <CardHeader>
                        <CardTitle className="font-headline text-primary">{milestone.title}</CardTitle>
                      </CardHeader>
                      <CardContent>{milestone.description}</CardContent>
                    </Card>
                  </div>
                   {/* This is a trick to make the layout alternate */}
                  {index % 2 !== 0 && <div className="absolute left-0 w-1/2 h-full"><div className="w-1/2 h-full" /></div>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
