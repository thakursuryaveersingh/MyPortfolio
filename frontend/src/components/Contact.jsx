import React, { useState } from 'react';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { useToast } from '../hooks/use-toast';
import { Mail, Phone, Linkedin, MapPin, Send, Download, Github, Calendar } from 'lucide-react';

const Contact = ({ personalInfo }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });
  const { toast } = useToast();

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Mock form submission
    toast({
      title: "Message Sent!",
      description: "Thank you for reaching out. I'll get back to you within 24 hours.",
    });
    setFormData({ name: '', email: '', company: '', message: '' });
  };

  const contactMethods = [
    {
      icon: <Mail className="w-5 h-5" />,
      title: "Email",
      value: personalInfo.email,
      action: () => window.open(`mailto:${personalInfo.email}`, '_blank')
    },
    {
      icon: <Phone className="w-5 h-5" />,
      title: "Phone",
      value: personalInfo.phone,
      action: () => window.open(`tel:${personalInfo.phone}`, '_blank')
    },
    {
      icon: <Linkedin className="w-5 h-5" />,
      title: "LinkedIn",
      value: "Professional Profile",
      action: () => window.open(personalInfo.linkedin, '_blank')
    },
    {
      icon: <MapPin className="w-5 h-5" />,
      title: "Location",
      value: personalInfo.location,
      action: () => {}
    }
  ];

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4">Let's Connect</Badge>
          <h2 className="text-4xl font-light text-gray-900 mb-6">
            Ready to Build Something Amazing?
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Whether you're looking for technical leadership, system architecture expertise, 
            or want to discuss innovative projects, I'd love to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card className="border-0 shadow-lg">
            <CardContent className="p-8">
              <h3 className="text-2xl font-semibold text-gray-900 mb-6">Send a Message</h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Your Name *
                    </label>
                    <Input
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="John Doe"
                      required
                      className="transition-all duration-300 focus:ring-2 focus:ring-gray-900"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <Input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="john@company.com"
                      required
                      className="transition-all duration-300 focus:ring-2 focus:ring-gray-900"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Company/Organization
                  </label>
                  <Input
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    placeholder="Your Company Name"
                    className="transition-all duration-300 focus:ring-2 focus:ring-gray-900"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Message *
                  </label>
                  <Textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Tell me about your project or opportunity..."
                    rows={5}
                    required
                    className="transition-all duration-300 focus:ring-2 focus:ring-gray-900"
                  />
                </div>

                <Button 
                  type="submit" 
                  className="w-full bg-black text-white hover:bg-gray-800 transition-all duration-300 hover:scale-105"
                  size="lg"
                >
                  <Send className="w-4 h-4 mr-2" />
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <div className="space-y-8">
            {/* Contact Methods */}
            <div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-6">Get In Touch</h3>
              <div className="space-y-4">
                {contactMethods.map((method, index) => (
                  <Card 
                    key={index} 
                    className="border-0 shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer group"
                    onClick={method.action}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center group-hover:bg-gray-200 transition-colors">
                          {method.icon}
                        </div>
                        <div>
                          <div className="font-medium text-gray-900">{method.title}</div>
                          <div className="text-sm text-gray-600">{method.value}</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div>
              <h4 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h4>
              <div className="space-y-3">
                <Button 
                  variant="outline" 
                  className="w-full justify-start hover:bg-gray-50 transition-colors"
                  onClick={() => window.open(personalInfo.linkedin, '_blank')}
                >
                  <Linkedin className="w-4 h-4 mr-3" />
                  View LinkedIn Profile
                </Button>
                
                <Button 
                  variant="outline" 
                  className="w-full justify-start hover:bg-gray-50 transition-colors"
                >
                  <Download className="w-4 h-4 mr-3" />
                  Download Resume (PDF)
                </Button>
                
                <Button 
                  variant="outline" 
                  className="w-full justify-start hover:bg-gray-50 transition-colors"
                >
                  <Github className="w-4 h-4 mr-3" />
                  GitHub Portfolio
                </Button>
                
                <Button 
                  variant="outline" 
                  className="w-full justify-start hover:bg-gray-50 transition-colors"
                >
                  <Calendar className="w-4 h-4 mr-3" />
                  Schedule a Call
                </Button>
              </div>
            </div>

            {/* Availability */}
            <Card className="border-0 shadow-sm bg-gray-50">
              <CardContent className="p-6">
                <h4 className="font-semibold text-gray-900 mb-3">Current Availability</h4>
                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span>Open to new opportunities</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span>Available for consulting projects</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                    <span>Open to technical mentorship</span>
                  </div>
                </div>
                <p className="text-xs text-gray-500 mt-4">
                  Response time: Within 24 hours
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;