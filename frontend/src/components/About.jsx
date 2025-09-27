import React from 'react';
import { Badge } from './ui/badge';
import { Card, CardContent } from './ui/card';
import { Code, Database, Cloud, Brain } from 'lucide-react';

const About = ({ personalInfo, achievements, futureGoals }) => {
  const highlights = [
    {
      icon: <Code className="w-6 h-6" />,
      title: "Backend Excellence",
      description: "Expert in Python, Django, FastAPI with 8+ years of scalable system development"
    },
    {
      icon: <Database className="w-6 h-6" />,
      title: "Data Engineering",
      description: "Building robust ETL pipelines and data processing systems with AWS and Snowflake"
    },
    {
      icon: <Cloud className="w-6 h-6" />,
      title: "Cloud Architecture",
      description: "AWS certified with hands-on experience in Lambda, S3, EC2, and CI/CD pipelines"
    },
    {
      icon: <Brain className="w-6 h-6" />,
      title: "AI/ML Integration",
      description: "Developing AI-powered solutions using OpenCV, speech recognition, and pose detection"
    }
  ];

  return (
    <section id="about" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4">About Me</Badge>
          <h2 className="text-4xl font-light text-gray-900 mb-6">
            Crafting Scalable Solutions
          </h2>
          <div className="max-w-3xl mx-auto">
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              With over 10 years of experience in software engineering, I specialize in building 
              robust backend systems, data pipelines, and leading technical teams. My journey spans 
              from web development to advanced AI/ML implementations, always focusing on scalable, 
              maintainable solutions.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              I believe in continuous learning and innovation, currently exploring advanced AWS 
              architectures and machine learning operations while mentoring the next generation 
              of developers.
            </p>
          </div>
        </div>

        {/* Key Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {highlights.map((highlight, index) => (
            <Card key={index} className="border-0 shadow-sm hover:shadow-md transition-shadow duration-300">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  {highlight.icon}
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{highlight.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{highlight.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Achievements & Future Goals */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Achievements */}
          <div>
            <h3 className="text-2xl font-light text-gray-900 mb-8">Key Achievements</h3>
            <div className="space-y-6">
              {achievements.map((achievement, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="w-2 h-2 bg-black rounded-full mt-3 flex-shrink-0"></div>
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <h4 className="font-semibold text-gray-900">{achievement.title}</h4>
                      <Badge variant="secondary" className="text-xs">{achievement.year}</Badge>
                    </div>
                    <p className="text-gray-600">{achievement.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Future Goals */}
          <div>
            <h3 className="text-2xl font-light text-gray-900 mb-8">Future Roadmap</h3>
            <div className="space-y-4">
              {futureGoals.map((goal, index) => (
                <div key={index} className="flex items-center gap-3 p-4 bg-white rounded-lg border border-gray-200 hover:border-gray-300 transition-colors">
                  <div className="w-2 h-2 bg-gray-400 rounded-full flex-shrink-0"></div>
                  <p className="text-gray-700">{goal}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;