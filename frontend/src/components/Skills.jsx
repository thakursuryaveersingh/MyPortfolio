import React from 'react';
import { Badge } from './ui/badge';
import { Card, CardContent } from './ui/card';
import { Progress } from './ui/progress';

const Skills = ({ skills }) => {
  const skillCategories = [
    { 
      title: 'Programming & Frameworks', 
      key: 'programming', 
      icon: '💻',
      description: 'Backend development and API design expertise'
    },
    { 
      title: 'Cloud & DevOps', 
      key: 'cloud', 
      icon: '☁️',
      description: 'Infrastructure, deployment, and automation'
    },
    { 
      title: 'Databases', 
      key: 'databases', 
      icon: '🗄️',
      description: 'Data modeling and optimization'
    },
    { 
      title: 'AI & Machine Learning', 
      key: 'aiml', 
      icon: '🤖',
      description: 'Computer vision and ML model integration'
    }
  ];

  return (
    <section id="skills" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4">Technical Expertise</Badge>
          <h2 className="text-4xl font-light text-gray-900 mb-6">
            Skills & Technologies
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            A comprehensive toolkit built over 10+ years of hands-on development, 
            from backend systems to cutting-edge AI implementations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <Card key={categoryIndex} className="border-0 shadow-sm hover:shadow-md transition-shadow duration-300">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <span className="text-2xl">{category.icon}</span>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">{category.title}</h3>
                    <p className="text-sm text-gray-600">{category.description}</p>
                  </div>
                </div>

                <div className="space-y-6">
                  {skills[category.key]?.map((skill, index) => (
                    <div key={index} className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <span className="font-medium text-gray-900">{skill.name}</span>
                          <Badge variant="secondary" className="text-xs">
                            {skill.years}
                          </Badge>
                        </div>
                        <span className="text-sm font-medium text-gray-600">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-gradient-to-r from-gray-800 to-gray-600 h-2 rounded-full transition-all duration-1000 ease-out"
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional Skills Grid */}
        <div className="mt-16">
          <h3 className="text-2xl font-light text-gray-900 mb-8 text-center">Additional Technologies</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {[
              'Git/GitHub', 'CircleCI', 'PyCharm', 'VS Code', 'JIRA', 'Apache Benchmark',
              'Bootstrap', 'jQuery', 'HeidiSQL', 'Oracle Wallet', 'Agile/Scrum'
            ].map((tech, index) => (
              <Badge 
                key={index} 
                variant="outline" 
                className="text-sm py-2 px-4 hover:bg-gray-100 transition-colors cursor-default"
              >
                {tech}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;