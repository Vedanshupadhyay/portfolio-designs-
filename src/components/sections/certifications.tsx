
import AnimatedSection from '../animated-section';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/card';
import { Trophy, Award } from 'lucide-react';

const certifications = [
  {
    title: 'Tata Imagination Cup',
    description: 'Shortlisted for innovative ideas and problem-solving skills in this prestigious national competition.',
    icon: <Trophy className="w-8 h-8 text-primary" />,
  },
  {
    title: 'Naukri Campus Young Turks',
    description: 'Achieved 96th percentile and was shortlisted in this competitive contest for young talent.',
    icon: <Award className="w-8 h-8 text-primary" />,
  },
];

export default function Certifications() {
  return (
    <AnimatedSection id="certifications" className="py-24 sm:py-32 bg-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">
          Awards & Certifications
        </h2>
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
          {certifications.map((cert, index) => (
            <Card key={index} className="transition-all duration-300 hover:shadow-primary/20 hover:shadow-xl hover:-translate-y-1">
              <CardHeader className="flex flex-row items-center gap-4">
                {cert.icon}
                <div className="flex-grow">
                  <CardTitle>{cert.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription>{cert.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
