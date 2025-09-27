import React from 'react';
import { Badge } from './ui/badge';
import { Card, CardContent } from './ui/card';
import { MapPin, Calendar, Briefcase } from 'lucide-react';

const Experience = ({ experience, education }) => {
  return (
    <section id="experience" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4">Career Journey</Badge>
          <h2 className="text-4xl font-light text-gray-900 mb-6">
            Professional Experience
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            A decade of progressive growth in software engineering, from web development 
            to senior technical leadership roles.
          </p>
        </div>

        {/* Experience Timeline */}
        <div className="mb-16">
          <h3 className="text-2xl font-light text-gray-900 mb-8 text-center">Work Experience</h3>
          <div className="space-y-8">
            {experience.map((job, index) => (
              <div key={job.id} className="relative">
                {/* Timeline Line */}
                {index !== experience.length - 1 && (
                  <div className="absolute left-8 top-20 w-0.5 h-24 bg-gray-200"></div>
                )}
                
                <Card className="ml-16 border-0 shadow-sm hover:shadow-md transition-shadow duration-300">
                  <CardContent className="p-8">
                    {/* Timeline Dot */}
                    <div className="absolute left-6 top-8 w-4 h-4 bg-black rounded-full border-4 border-white shadow-sm"></div>
                    
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                      {/* Job Details */}
                      <div className="lg:col-span-1">
                        <div className="space-y-3">
                          <Badge variant="secondary" className="text-xs">
                            {job.duration}
                          </Badge>
                          <h3 className="text-xl font-semibold text-gray-900">
                            {job.position}
                          </h3>
                          <div className="space-y-1">
                            <div className="flex items-center gap-2 text-gray-600">
                              <Briefcase className="w-4 h-4" />
                              <span className="font-medium">{job.company}</span>
                            </div>
                            <div className="flex items-center gap-2 text-gray-500">
                              <MapPin className="w-4 h-4" />
                              <span>{job.location}</span>
                            </div>
                          </div>
                          <p className="text-sm text-gray-600 leading-relaxed">
                            {job.description}
                          </p>
                        </div>
                      </div>

                      {/* Achievements */}
                      <div className="lg:col-span-2">
                        <h4 className="text-lg font-semibold text-gray-900 mb-4">Key Achievements</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                          {job.achievements.map((achievement, achievementIndex) => (
                            <div key={achievementIndex} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                              <div className="w-2 h-2 bg-black rounded-full mt-2 flex-shrink-0"></div>
                              <p className="text-sm text-gray-700 leading-relaxed">{achievement}</p>
                            </div>
                          ))}
                        </div>

                        {/* Technologies */}
                        <div>
                          <h5 className="text-sm font-semibold text-gray-900 mb-3">Technologies Used</h5>
                          <div className="flex flex-wrap gap-2">
                            {job.technologies.map((tech, techIndex) => (
                              <span 
                                key={techIndex}
                                className="px-3 py-1 bg-white border border-gray-200 text-gray-700 text-xs rounded-full"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>

        {/* Education */}
        <div>
          <h3 className="text-2xl font-light text-gray-900 mb-8 text-center">Education</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {education.map((edu, index) => (
              <Card key={index} className="border-0 shadow-sm hover:shadow-md transition-shadow duration-300">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <Calendar className="w-6 h-6 text-gray-600" />
                  </div>
                  <Badge variant="outline" className="mb-3">
                    {edu.year}
                  </Badge>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">
                    {edu.degree}
                  </h4>
                  <p className="text-gray-600 font-medium mb-1">{edu.institution}</p>
                  <p className="text-sm text-gray-500">{edu.location}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;