"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Github, Eye, Code, Globe, Database } from "lucide-react";

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState("all");

  const filters = [
    { id: "all", name: "All Projects" },
    { id: "fullstack", name: "Full Stack" },
    { id: "hrms", name: "HRMS" },
    { id: "ecommerce", name: "E-commerce" },
    { id: "ims", name: "Inventory" },
  ];

  const projects = [
    {
      id: 1,
      title: "Nextstaff HRMS",
      description:
        "Nextstaff is an HRMS platform designed to simplify employee management, payroll, attendance, and leave tracking. It streamlines HR operations, enhances efficiency, and ensures smooth workforce management for growing businesses.",
      image:
        "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop",
      category: "hrms",
      technologies: [
        "React",
        "Next.js",
        "Node.js",
        "MongoDB",
        "Express",
        "JWT",
      ],
      liveUrl: "https://nextstaff-demo.com",
      githubUrl: "https://github.com/dushyant/nextstaff",
      features: [
        "Employee management with role-based access",
        "Automated payroll processing with tax compliance",
        "Attendance and shift scheduling system",
        "Leave management with approval workflow",
        "Real-time performance tracking and reporting",
        "Document and policy management for HR teams",
      ],
    },
    {
      id: 2,
      title: "Zirotix Ticket Platform",
      description:
        "Zirotix is a ticket-selling platform for sports matches, concerts, and events. It provides a smooth and secure booking experience with real-time event updates, easy seat selection, and fast digital ticket delivery.",
      image:
        "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=600&h=400&fit=crop",
      category: "ecommerce",
      technologies: [
        "React",
        "Ant Design",
        "Tailwind CSS",
        "Node.js",
        "Express",
        "MongoDB",
      ],
      liveUrl: "https://zirotix-demo.com",
      githubUrl: "https://github.com/dushyant/zirotix",
      features: [
        "Real-time event listing and updates",
        "Seat selection with dynamic availability",
        "Fast and secure digital ticket delivery",
        "User authentication and profile management",
        "Admin dashboard for event management",
        "Payment integration for seamless checkout",
      ],
    },
    {
      id: 3,
      title: "Peliswan IMS",
      description:
        "Peliswan IMS is an inventory management system for chemical stock control, transport tracking, and billing. It ensures accurate inventory updates, smooth logistics, and efficient bill management for streamlined operations.",
      image:
        "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop",
      category: "ims",
      technologies: [
        "React",
        "Tailwind CSS",
        "Node.js",
        "MongoDB",
        "Express",
        "Socket.io",
      ],
      liveUrl: "https://peliswan-ims-demo.com",
      githubUrl: "https://github.com/dushyant/peliswan-ims",
      features: [
        "Chemical stock management with real-time updates",
        "Transport tracking and delivery status monitoring",
        "Automated billing and invoice generation",
        "Role-based access for admins and staff",
        "Reports and analytics for inventory trends",
        "Alerts for low stock and expiry dates",
      ],
    },
  ];

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  return (
    <section id="projects" className="section-padding">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            My <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            A showcase of my recent work and the technologies I've used to bring
            ideas to life
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`px-6 py-2 rounded-lg font-medium transition-all duration-300 ${
                activeFilter === filter.id
                  ? "bg-primary-600 text-white"
                  : "bg-dark-800/50 text-gray-300 hover:bg-dark-700/50 hover:text-white border border-gray-700/50"
              }`}
            >
              {filter.name}
            </button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass-effect-strong rounded-2xl overflow-hidden card-hover-strong"
              >
                {/* Project Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 to-transparent"></div>

                  {/* Project Links */}
                  <div className="absolute top-4 right-4 flex space-x-3">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-white/20 backdrop-blur-xl p-3 rounded-xl hover:bg-white/30 transition-all duration-300 hover:scale-110"
                      >
                        <ExternalLink size={18} className="text-white" />
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-white/20 backdrop-blur-xl p-3 rounded-xl hover:bg-white/30 transition-all duration-300 hover:scale-110"
                      >
                        <Github size={18} className="text-white" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Project Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-2">
                    {project.title}
                  </h3>
                  <p className="text-gray-300 text-sm mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="bg-primary-600/20 text-primary-400 px-2 py-1 rounded-md text-xs font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Features */}
                  <div className="space-y-2">
                    <h4 className="text-primary-400 font-semibold text-sm flex items-center">
                      <Code size={14} className="mr-1" />
                      Key Features:
                    </h4>
                    <ul className="space-y-1">
                      {project.features
                        .slice(0, 3)
                        .map((feature, featureIndex) => (
                          <li
                            key={featureIndex}
                            className="text-gray-400 text-xs flex items-start space-x-2"
                          >
                            <div className="w-1 h-1 bg-primary-400 rounded-full mt-1.5 flex-shrink-0"></div>
                            <span>{feature}</span>
                          </li>
                        ))}
                      {project.features.length > 3 && (
                        <li className="text-primary-400 text-xs">
                          +{project.features.length - 3} more features
                        </li>
                      )}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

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
              Interested in My Work?
            </h3>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              I'm always working on new projects and exploring new technologies.
              Let's discuss how we can bring your ideas to life!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://github.com/pradeeplemolite"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center space-x-2 bg-dark-800/50 hover:bg-dark-700/50 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 border border-gray-700/50"
              >
                <Github size={18} />
                <span>View More on GitHub</span>
              </a>
              <a
                href="#contact"
                className="flex items-center justify-center space-x-2 bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300"
              >
                <span>Start a Project</span>
                <ExternalLink size={18} />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
