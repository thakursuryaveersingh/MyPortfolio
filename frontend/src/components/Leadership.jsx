import React from 'react';
import { Badge } from './ui/badge';
import { Card, CardContent } from './ui/card';
import { Users, Lightbulb, TrendingUp, Award } from 'lucide-react';

const Leadership = ({ leadership, testimonials }) => {
  const leadershipIcons = {
    "Team Leadership": <Users className="w-6 h-6" />,
    "Technical Mentorship": <Lightbulb className="w-6 h-6" />,
    "Process Improvement": <TrendingUp className="w-6 h-6" />
  };

  return (
    <section id="leadership" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4">Leadership & Impact</Badge>
          <h2 className="text-4xl font-light text-gray-900 mb-6">
            Leading Teams & Driving Innovation
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Beyond technical expertise, I focus on empowering teams, establishing best practices, 
            and mentoring the next generation of developers.
          </p>
        </div>

        {/* Leadership Areas */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {leadership.map((area, index) => (
            <Card key={index} className="border-0 shadow-sm hover:shadow-md transition-shadow duration-300 group">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-gray-200 transition-colors">
                  {leadershipIcons[area.title]}
                </div>
                
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {area.title}
                </h3>
                
                <div className="text-center mb-4">
                  <Badge variant="secondary" className="text-sm">
                    {area.metrics}
                  </Badge>
                </div>
                
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {area.description}
                </p>

                <div className="space-y-3 text-left">
                  <h4 className="text-sm font-semibold text-gray-900">Key Examples:</h4>
                  {area.examples.map((example, exampleIndex) => (
                    <div key={exampleIndex} className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 bg-gray-400 rounded-full mt-2 flex-shrink-0"></div>
                      <p className="text-sm text-gray-600 leading-relaxed">{example}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* System Design & Architecture Showcase */}
        <div className="mb-16">
          <h3 className="text-2xl font-light text-gray-900 mb-8 text-center">
            System Design & Architecture Expertise
          </h3>
          
          <Card className="border-0 shadow-sm">
            <CardContent className="p-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-xl font-semibold text-gray-900 mb-4">Architectural Principles</h4>
                  <div className="space-y-4">
                    {[
                      {
                        title: "Scalability Design",
                        description: "Built systems handling 10K+ concurrent users with microservices architecture"
                      },
                      {
                        title: "Performance Optimization",
                        description: "Reduced API response times by 40% through caching and query optimization"
                      },
                      {
                        title: "Fault Tolerance",
                        description: "Implemented robust error handling and recovery mechanisms in distributed systems"
                      },
                      {
                        title: "Cloud Architecture",
                        description: "Designed AWS-based solutions with Lambda, S3, and RDS for optimal performance"
                      }
                    ].map((principle, index) => (
                      <div key={index} className="p-4 bg-gray-50 rounded-lg">
                        <h5 className="font-semibold text-gray-900 mb-2">{principle.title}</h5>
                        <p className="text-sm text-gray-600">{principle.description}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-xl font-semibold text-gray-900 mb-4">Technical Leadership Impact</h4>
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    {[
                      { metric: "15+", label: "Developers Mentored" },
                      { metric: "60%", label: "Deployment Time Reduced" },
                      { metric: "45%", label: "Bug Reduction" },
                      { metric: "8+", label: "Teams Led" }
                    ].map((stat, index) => (
                      <div key={index} className="text-center p-4 bg-white rounded-lg border border-gray-200">
                        <div className="text-2xl font-bold text-gray-900">{stat.metric}</div>
                        <div className="text-sm text-gray-600">{stat.label}</div>
                      </div>
                    ))}
                  </div>

                  {/* Architecture Diagram Placeholder */}
                  <div className="bg-gray-100 rounded-lg p-8 text-center border-2 border-dashed border-gray-300">
                    <div className="space-y-3">
                      <Award className="w-12 h-12 text-gray-400 mx-auto" />
                      <h5 className="font-semibold text-gray-700">System Architecture Diagrams</h5>
                      <p className="text-sm text-gray-500">
                        Detailed architecture blueprints for Weather Data Pipeline, 
                        Smart Interview Assessment, and Load Balancer systems
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Testimonials */}
        <div>
          <h3 className="text-2xl font-light text-gray-900 mb-8 text-center">
            What Colleagues Say
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="border-0 shadow-sm hover:shadow-md transition-shadow duration-300">
                <CardContent className="p-6">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <div key={i} className="w-4 h-4 bg-yellow-400 rounded-full"></div>
                    ))}
                  </div>
                  
                  <blockquote className="text-gray-700 mb-4 leading-relaxed italic">
                    "{testimonial.feedback}"
                  </blockquote>
                  
                  <div className="border-t border-gray-100 pt-4">
                    <div className="font-semibold text-gray-900">{testimonial.name}</div>
                    <div className="text-sm text-gray-600">{testimonial.position}</div>
                    <div className="text-xs text-gray-500">{testimonial.company}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Leadership;