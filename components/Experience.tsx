"use client";

import { motion } from "framer-motion";
import {
  Calendar,
  MapPin,
  ExternalLink,
  Building,
  GraduationCap,
} from "lucide-react";

const Experience = () => {
  const workExperience = [
    {
      title: "Senior Full Stack Developer",
      company: "TechCorp Solutions",
      location: "Remote",
      period: "Jan 2023 - Present",
      description: [
        "Developed Nextstaff HRMS platform for employee management, payroll, and attendance tracking",
        "Built Zirotix ticket-selling platform with real-time seat selection and digital ticket delivery",
        "Created Peliswan IMS inventory management system for chemical stock control and billing",
        "Implemented CI/CD pipelines using GitHub Actions and deployed on AWS with 99.9% uptime",
        "Mentored 3 junior developers and improved team productivity by 35%",
      ],
      technologies: [
        "React",
        "Node.js",
        "TypeScript",
        "MongoDB",
        "AWS",
        "Docker",
      ],
    },
    {
      title: "Full Stack Developer",
      company: "Digital Innovations Inc.",
      location: "Mumbai, India",
      period: "Mar 2021 - Dec 2022",
      description: [
        "Built Nextstaff HRMS with employee management and automated payroll processing",
        "Developed Zirotix platform with Ant Design UI and real-time event management",
        "Created Peliswan IMS with chemical inventory tracking and transport monitoring",
        "Integrated payment gateways and third-party APIs for seamless transactions",
        "Optimized database queries and improved application performance by 40%",
      ],
      technologies: [
        "React",
        "Express.js",
        "PostgreSQL",
        "Redis",
        "Git",
        "Jest",
      ],
    },
    {
      title: "Frontend Developer",
      company: "WebTech Solutions",
      location: "Delhi, India",
      period: "Jun 2020 - Feb 2021",
      description: [
        "Developed responsive user interfaces for Nextstaff HRMS using React and Tailwind CSS",
        "Built Zirotix ticket platform with real-time seat selection and booking system",
        "Created Peliswan IMS dashboard with inventory tracking and billing features",
        "Implemented SEO optimization strategies resulting in 60% improvement in search rankings",
        "Collaborated with UI/UX designers to create pixel-perfect implementations",
      ],
      technologies: [
        "React",
        "JavaScript",
        "CSS3",
        "HTML5",
        "Bootstrap",
        "jQuery",
      ],
    },
  ];

  const education = [
    {
      degree: "Bachelor of Technology in Computer Science",
      institution: "Delhi Technological University",
      location: "Delhi, India",
      period: "2016 - 2020",
      description:
        "Graduated with distinction. Specialized in web technologies and software engineering.",
      achievements: [
        "First Class with Distinction",
        "Final Year Project Award",
        "Technical Club President",
      ],
    },
    {
      degree: "Full Stack Web Development Certification",
      institution: "Udemy",
      location: "Online",
      period: "2020",
      description:
        "Comprehensive course covering modern web development technologies and best practices.",
      achievements: [
        "Certificate of Completion",
        "Project Portfolio",
        "Real-world Applications",
      ],
    },
  ];

  return (
    <section id="experience" className="section-padding">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Work <span className="gradient-text">Experience</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            My professional journey and the companies I've had the privilege to
            work with
          </p>
        </motion.div>

        {/* Work Experience */}
        <div className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-8"
          >
            <h3 className="text-2xl font-bold text-white mb-2 flex items-center justify-center">
              <Building className="text-primary-400 w-6 h-6 mr-2" />
              Professional Experience
            </h3>
          </motion.div>

          <div className="space-y-8">
            {workExperience.map((job, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                className={`flex flex-col lg:flex-row gap-8 ${
                  index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                }`}
              >
                {/* Timeline */}
                <div className="lg:w-1/3">
                  <div className="bg-dark-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50 h-full">
                    <div className="flex items-center space-x-2 mb-3">
                      <Calendar className="text-primary-400 w-5 h-5" />
                      <span className="text-primary-400 font-medium">
                        {job.period}
                      </span>
                    </div>
                    <h4 className="text-xl font-bold text-white mb-2">
                      {job.title}
                    </h4>
                    <div className="flex items-center space-x-2 mb-3">
                      <MapPin className="text-gray-400 w-4 h-4" />
                      <span className="text-gray-400">{job.location}</span>
                    </div>
                    <p className="text-gray-300 font-medium mb-4">
                      {job.company}
                    </p>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-2">
                      {job.technologies.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="bg-primary-600/20 text-primary-400 px-2 py-1 rounded-md text-xs font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="lg:w-2/3">
                  <div className="bg-dark-800/30 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50">
                    <ul className="space-y-3">
                      {job.description.map((item, itemIndex) => (
                        <li
                          key={itemIndex}
                          className="flex items-start space-x-3"
                        >
                          <div className="w-2 h-2 bg-primary-400 rounded-full mt-2 flex-shrink-0"></div>
                          <span className="text-gray-300 leading-relaxed">
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Education */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-8"
          >
            <h3 className="text-2xl font-bold text-white mb-2 flex items-center justify-center">
              <GraduationCap className="text-primary-400 w-6 h-6 mr-2" />
              Education
            </h3>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {education.map((edu, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="bg-dark-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50"
              >
                <div className="flex items-center space-x-2 mb-3">
                  <Calendar className="text-primary-400 w-5 h-5" />
                  <span className="text-primary-400 font-medium">
                    {edu.period}
                  </span>
                </div>
                <h4 className="text-xl font-bold text-white mb-2">
                  {edu.degree}
                </h4>
                <div className="flex items-center space-x-2 mb-3">
                  <MapPin className="text-gray-400 w-4 h-4" />
                  <span className="text-gray-400">{edu.location}</span>
                </div>
                <p className="text-gray-300 font-medium mb-4">
                  {edu.institution}
                </p>
                <p className="text-gray-300 mb-4 leading-relaxed">
                  {edu.description}
                </p>

                {/* Achievements */}
                <div>
                  <h5 className="text-primary-400 font-semibold mb-2">
                    Achievements:
                  </h5>
                  <ul className="space-y-1">
                    {edu.achievements.map((achievement, achievementIndex) => (
                      <li
                        key={achievementIndex}
                        className="text-gray-300 text-sm flex items-center space-x-2"
                      >
                        <div className="w-1.5 h-1.5 bg-primary-400 rounded-full"></div>
                        <span>{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-primary-600/20 to-purple-600/20 rounded-2xl p-8 border border-primary-500/30">
            <h3 className="text-2xl font-bold text-white mb-4">
              Ready to Work Together?
            </h3>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              I'm always open to discussing new opportunities and exciting
              projects. Let's connect and explore how we can collaborate!
            </p>
            <a
              href="#contact"
              className="inline-flex items-center space-x-2 bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300"
            >
              <span>Get In Touch</span>
              <ExternalLink size={18} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
