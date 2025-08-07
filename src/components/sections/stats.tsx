"use client"

import { Users, School, Briefcase } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useEffect, useState } from 'react';

const stats = [
  {
    icon: <Users className="h-8 w-8 text-accent" />,
    value: 5000,
    label: 'Candidates Trained',
    suffix: '+',
  },
  {
    icon: <School className="h-8 w-8 text-accent" />,
    value: 100,
    label: 'Campus Partners',
    suffix: '+',
  },
  {
    icon: <Briefcase className="h-8 w-8 text-accent" />,
    value: 250,
    label: 'Hiring Partners',
    suffix: '+',
  },
];

const Counter = ({ value, suffix }: { value: number; suffix?: string }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const duration = 2000;
    let start = 0;
    const end = value;
    if (start === end) return;

    let startTime: number | null = null;

    const animate = (currentTime: number) => {
      if (startTime === null) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      const currentVal = Math.floor(progress * end);
      setCount(currentVal);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    const observer = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
            requestAnimationFrame(animate);
            observer.disconnect();
        }
    });

    const target = document.getElementById(`counter-${value}`);
    if (target) {
        observer.observe(target);
    }
    
    return () => observer.disconnect();
  }, [value]);

  return <span id={`counter-${value}`} className="text-4xl font-bold text-primary">{count.toLocaleString()}{suffix}</span>;
}

export function Stats() {
  return (
    <section id="stats" className="py-12 sm:py-16 lg:py-20 bg-secondary">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 gap-8 text-center sm:grid-cols-3">
          {stats.map((stat, index) => (
            <Card key={index} className="shadow-lg transform transition-transform duration-300 hover:-translate-y-2">
              <CardHeader className="flex flex-row items-center justify-center space-x-4 pb-2">
                {stat.icon}
                <CardTitle className="text-lg font-medium text-muted-foreground">{stat.label}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                    <Counter value={stat.value} suffix={stat.suffix} />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
