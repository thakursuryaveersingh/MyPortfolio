import React from 'react';
import { Button } from './ui/button';
import { Mail, Linkedin, Phone, Heart, ArrowUp } from 'lucide-react';

const Footer = ({ personalInfo }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const socialLinks = [
    {
      icon: <Mail className="w-4 h-4" />,
      label: "Email",
      action: () => window.open(`mailto:${personalInfo.email}`, '_blank')
    },
    {
      icon: <Linkedin className="w-4 h-4" />,
      label: "LinkedIn",
      action: () => window.open(personalInfo.linkedin, '_blank')
    },
    {
      icon: <Phone className="w-4 h-4" />,
      label: "Phone",
      action: () => window.open(`tel:${personalInfo.phone}`, '_blank')
    }
  ];

  const quickLinks = [
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Skills', href: '#skills' },
    { name: 'Leadership', href: '#leadership' },
    { name: 'Contact', href: '#contact' }
  ];

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* About Section */}
            <div className="lg:col-span-2">
              <h3 className="text-2xl font-semibold mb-4">{personalInfo.name}</h3>
              <p className="text-gray-400 leading-relaxed mb-6 max-w-md">
                Senior Software Engineer passionate about building scalable backend systems, 
                leading technical teams, and mentoring developers. Specializing in Python, 
                AWS, and system architecture with 10+ years of experience.
              </p>
              
              <div className="flex gap-3">
                {socialLinks.map((social, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    size="sm"
                    onClick={social.action}
                    className="border-gray-600 text-gray-300 hover:bg-white hover:text-gray-900 transition-colors"
                  >
                    {social.icon}
                  </Button>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                {quickLinks.map((link, index) => (
                  <li key={index}>
                    <button
                      onClick={() => scrollToSection(link.href)}
                      className="text-gray-400 hover:text-white transition-colors text-sm"
                    >
                      {link.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
              <div className="space-y-3 text-sm">
                <div className="text-gray-400">
                  <div className="font-medium text-white mb-1">Email</div>
                  {personalInfo.email}
                </div>
                <div className="text-gray-400">
                  <div className="font-medium text-white mb-1">Phone</div>
                  {personalInfo.phone}
                </div>
                <div className="text-gray-400">
                  <div className="font-medium text-white mb-1">Location</div>
                  {personalInfo.location}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-sm text-gray-400">
              <p className="flex items-center gap-1">
                © 2025 {personalInfo.name}. Built with 
                <Heart className="w-3 h-3 text-red-500 mx-1" />
                using React & FastAPI
              </p>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="text-xs text-gray-500">
                Last updated: January 2025
              </div>
              
              <Button
                variant="outline"
                size="sm"
                onClick={scrollToTop}
                className="border-gray-600 text-gray-300 hover:bg-white hover:text-gray-900 transition-all duration-300 hover:scale-105"
              >
                <ArrowUp className="w-3 h-3 mr-1" />
                Top
              </Button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;