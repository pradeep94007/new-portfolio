"use client";

import { motion } from "framer-motion";
import { User, MapPin, Calendar, Mail, Phone } from "lucide-react";

const About = () => {
  const personalInfo = [
    { icon: User, label: "Name", value: "Dushyant" },
    { icon: MapPin, label: "Location", value: "India" },
    { icon: Calendar, label: "Experience", value: "3+ Years" },
    { icon: Mail, label: "Email", value: "dushyant@example.com" },
    { icon: Phone, label: "Phone", value: "+91 98765 43210" },
  ];

  return (
    <section id="about" className="section-padding">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Get to know me better and understand my journey in the world of web
            development
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Image and Personal Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {/* Profile Image */}
            <div className="relative">
              <div className="w-80 h-80 mx-auto relative">
                <div className="absolute inset-0 bg-gradient-to-br from-primary-500 to-purple-600 rounded-full blur-xl opacity-20"></div>
                <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-primary-500/20">
                  <img
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face"
                    alt="Dushyant"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Personal Information */}
            <div className="bg-dark-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50">
              <h3 className="text-xl font-semibold text-white mb-4">
                Personal Information
              </h3>
              <div className="space-y-3">
                {personalInfo.map((info, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <info.icon className="text-primary-400 w-5 h-5" />
                    <span className="text-gray-300">{info.label}:</span>
                    <span className="text-white font-medium">{info.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column - About Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div>
              <h3 className="text-2xl font-bold text-white mb-4">
                Full Stack Developer with a Passion for Innovation
              </h3>
              <p className="text-gray-300 leading-relaxed mb-4">
                I'm a dedicated full-stack developer with over 3 years of
                experience in building modern web applications. My journey in
                technology started with a curiosity about how things work on the
                internet, which led me to dive deep into web development.
              </p>
              <p className="text-gray-300 leading-relaxed mb-4">
                I specialize in React, Node.js, and TypeScript, creating
                scalable and maintainable applications. My approach combines
                technical expertise with creative problem-solving, ensuring that
                every project I work on delivers exceptional user experiences.
              </p>
              <p className="text-gray-300 leading-relaxed">
                When I'm not coding, you can find me exploring new technologies,
                contributing to open-source projects, or sharing knowledge with
                the developer community. I believe in continuous learning and
                staying updated with the latest industry trends.
              </p>
            </div>

            {/* Key Points */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="bg-dark-800/30 rounded-lg p-4 border border-gray-700/30">
                <h4 className="text-primary-400 font-semibold mb-2">
                  Frontend Expertise
                </h4>
                <p className="text-gray-300 text-sm">
                  React, TypeScript, Next.js, Tailwind CSS, and modern UI/UX
                  principles
                </p>
              </div>
              <div className="bg-dark-800/30 rounded-lg p-4 border border-gray-700/30">
                <h4 className="text-primary-400 font-semibold mb-2">
                  Backend Development
                </h4>
                <p className="text-gray-300 text-sm">
                  Node.js, Express, MongoDB, PostgreSQL, and RESTful API design
                </p>
              </div>
              <div className="bg-dark-800/30 rounded-lg p-4 border border-gray-700/30">
                <h4 className="text-primary-400 font-semibold mb-2">
                  DevOps & Tools
                </h4>
                <p className="text-gray-300 text-sm">
                  Git, Docker, AWS, CI/CD pipelines, and deployment strategies
                </p>
              </div>
              <div className="bg-dark-800/30 rounded-lg p-4 border border-gray-700/30">
                <h4 className="text-primary-400 font-semibold mb-2">
                  Problem Solving
                </h4>
                <p className="text-gray-300 text-sm">
                  Analytical thinking, debugging, and optimizing application
                  performance
                </p>
              </div>
            </div>

            {/* Download CV Button */}
            <div className="pt-4">
              <a
                href="/resume.pdf"
                download
                className="inline-flex items-center space-x-2 bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300"
              >
                <span>Download CV</span>
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;

