"use client";

import { motion } from "framer-motion";
import {
  Code,
  Database,
  Cloud,
  Smartphone,
  Globe,
  Shield,
  Zap,
  Layers,
} from "lucide-react";

const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend Development",
      icon: Code,
      skills: [
        { name: "React", level: 95 },
        { name: "TypeScript", level: 90 },
        { name: "Next.js", level: 85 },
        { name: "Tailwind CSS", level: 90 },
        { name: "JavaScript", level: 95 },
      ],
    },
    {
      title: "Backend Development",
      icon: Database,
      skills: [
        { name: "Node.js", level: 90 },
        { name: "Express.js", level: 85 },
        { name: "MongoDB", level: 80 },
        { name: "PostgreSQL", level: 75 },
        { name: "REST APIs", level: 90 },
      ],
    },
    {
      title: "DevOps & Tools",
      icon: Cloud,
      skills: [
        { name: "Git", level: 90 },
        { name: "Docker", level: 75 },
        { name: "AWS", level: 70 },
        { name: "CI/CD", level: 80 },
        { name: "Linux", level: 85 },
      ],
    },
    {
      title: "Other Skills",
      icon: Zap,
      skills: [
        { name: "Problem Solving", level: 95 },
        { name: "Team Collaboration", level: 90 },
        { name: "Agile/Scrum", level: 85 },
        { name: "UI/UX Design", level: 75 },
        { name: "Performance Optimization", level: 80 },
      ],
    },
  ];

  const technologies = [
    { name: "React", icon: "⚛️" },
    { name: "TypeScript", icon: "📘" },
    { name: "Node.js", icon: "🟢" },
    { name: "Next.js", icon: "⚡" },
    { name: "MongoDB", icon: "🍃" },
    { name: "PostgreSQL", icon: "🐘" },
    { name: "Tailwind CSS", icon: "🎨" },
    { name: "Docker", icon: "🐳" },
    { name: "AWS", icon: "☁️" },
    { name: "Git", icon: "📝" },
    { name: "Express.js", icon: "🚀" },
    { name: "Redux", icon: "🔄" },
  ];

  return (
    <section id="skills" className="section-padding">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            My <span className="gradient-text">Skills</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            A comprehensive overview of my technical skills and expertise
          </p>
        </motion.div>

        {/* Skills Categories */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: categoryIndex * 0.1 }}
              viewport={{ once: true }}
              className="glass-effect-strong rounded-2xl p-8 card-hover"
            >
              <div className="flex items-center space-x-3 mb-6">
                <category.icon className="text-primary-400 w-6 h-6" />
                <h3 className="text-xl font-semibold text-white">
                  {category.title}
                </h3>
              </div>

              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skill.name}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-300 font-medium">
                        {skill.name}
                      </span>
                      <span className="text-primary-400 text-sm">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-700/50 rounded-full h-3 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ duration: 1.5, delay: skillIndex * 0.1 }}
                        viewport={{ once: true }}
                        className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 h-3 rounded-full shadow-lg"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Technologies Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-8"
        >
          <h3 className="text-2xl font-bold text-white mb-4">
            Technologies I Work With
          </h3>
          <p className="text-gray-400 mb-8">
            Here are some of the technologies and tools I use in my projects
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6"
        >
          {technologies.map((tech, index) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.1, rotateY: 10 }}
              className="glass-effect rounded-xl p-6 card-hover-strong text-center group"
            >
              <div className="text-3xl mb-2">{tech.icon}</div>
              <p className="text-gray-300 font-medium text-sm group-hover:text-white transition-colors">
                {tech.name}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Skills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-16 grid md:grid-cols-3 gap-6"
        >
          <div className="bg-dark-800/30 backdrop-blur-sm rounded-xl p-6 border border-gray-700/30 text-center">
            <Globe className="text-primary-400 w-8 h-8 mx-auto mb-4" />
            <h4 className="text-white font-semibold mb-2">Web Development</h4>
            <p className="text-gray-300 text-sm">
              Creating responsive and interactive web applications with modern
              frameworks
            </p>
          </div>

          <div className="bg-dark-800/30 backdrop-blur-sm rounded-xl p-6 border border-gray-700/30 text-center">
            <Smartphone className="text-primary-400 w-8 h-8 mx-auto mb-4" />
            <h4 className="text-white font-semibold mb-2">
              Mobile-First Design
            </h4>
            <p className="text-gray-300 text-sm">
              Ensuring optimal user experience across all devices and screen
              sizes
            </p>
          </div>

          <div className="bg-dark-800/30 backdrop-blur-sm rounded-xl p-6 border border-gray-700/30 text-center">
            <Shield className="text-primary-400 w-8 h-8 mx-auto mb-4" />
            <h4 className="text-white font-semibold mb-2">
              Security Best Practices
            </h4>
            <p className="text-gray-300 text-sm">
              Implementing secure coding practices and protecting user data
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
