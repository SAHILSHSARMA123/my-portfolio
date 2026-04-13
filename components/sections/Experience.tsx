'use client'

import { motion } from 'framer-motion'
import { Briefcase, Calendar, MapPin } from 'lucide-react'

const Experience = () => {
  const experiences = [
    {
      id: 1,
      role: 'Frontend Developer',
      company: 'AiMantra',
      period: 'April 2025 - Present',
      location: 'Remote',
      description: [
        'Developed and maintained responsive web applications using React.js, JavaScript, and Tailwind CSS',
        'Collaborated with backend developers and designers to implement UI/UX improvements and integrate APIs',
        'Optimized application performance and ensured cross-browser compatibility',
        'Participated in code reviews and contributed to improving development practices',
      ],
      technologies: ['React', 'JavaScript', 'Tailwind CSS', 'APIs'],
    },
    {
      id: 2,
      role: 'Web Development Intern',
      company: 'Tech Startup',
      period: 'June 2024 - March 2025',
      location: 'Hybrid',
      description: [
        'Built responsive web pages using HTML, CSS, and JavaScript',
        'Assisted in converting UI designs from Figma into functional web components',
        'Fixed bugs and implemented requested features in existing projects',
        'Learned best practices for web development and modern JavaScript frameworks',
      ],
      technologies: ['HTML', 'CSS', 'JavaScript', 'React Basics'],
    },
    {
      id: 3,
      role: 'Student Developer',
      company: 'Chandigarh University',
      period: 'August 2022 - May 2024',
      location: 'On-Site',
      description: [
        'Developed multiple projects as part of academic coursework',
        'Learned data structures, algorithms, and object-oriented programming',
        'Completed projects in web development, database management, and software engineering',
        'Collaborated with peers on group projects and academic assignments',
      ],
      technologies: ['C++', 'JavaScript', 'React', 'SQL', 'Git'],
    },
  ]

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const item = {
    hidden: { opacity: 0, x: -50 },
    show: { opacity: 1, x: 0 },
  }

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Professional Journey
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            My experience and milestones in the world of web development
          </p>
        </motion.div>

        {/* Timeline */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="relative"
        >
          {/* Timeline Line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-500 via-purple-500 to-pink-500 transform md:-translate-x-1/2 md:w-0.5" />

          {/* Timeline Items */}
          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.id}
                variants={item}
                whileHover={{ x: index % 2 === 0 ? -10 : 10 }}
                className={`relative md:flex ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                } gap-8 items-start`}
              >
                {/* Timeline Dot */}
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  className="absolute left-0 md:left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center z-10 mt-4 md:mt-0"
                >
                  <Briefcase size={16} className="text-white" />
                </motion.div>

                {/* Content */}
                <div className="w-full md:w-1/2 pl-12 md:pl-0">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-6 hover:border-purple-500/60 transition-all duration-300 group"
                  >
                    {/* Header */}
                    <div className="mb-4">
                      <h3 className="text-xl font-bold text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-400 group-hover:bg-clip-text transition-all duration-300">
                        {exp.role}
                      </h3>
                      <p className="text-purple-400 font-semibold text-sm mt-1">{exp.company}</p>
                    </div>

                    {/* Meta Info */}
                    <div className="flex flex-col gap-2 mb-4 text-gray-400 text-sm">
                      <div className="flex items-center gap-2">
                        <Calendar size={16} className="text-purple-400" />
                        {exp.period}
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin size={16} className="text-purple-400" />
                        {exp.location}
                      </div>
                    </div>

                    {/* Description */}
                    <ul className="space-y-2 mb-4">
                      {exp.description.map((desc, i) => (
                        <motion.li
                          key={i}
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.3 + i * 0.1 }}
                          className="flex items-start gap-2 text-gray-300 text-sm leading-relaxed"
                        >
                          <span className="w-1.5 h-1.5 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full mt-1.5 flex-shrink-0" />
                          {desc}
                        </motion.li>
                      ))}
                    </ul>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech) => (
                        <motion.span
                          key={tech}
                          initial={{ opacity: 0, scale: 0.8 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          className="px-3 py-1 rounded-full bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-purple-500/50 text-purple-300 text-xs font-semibold"
                        >
                          {tech}
                        </motion.span>
                      ))}
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Education Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-20 border-t border-purple-500/20 pt-20"
        >
          <h3 className="text-3xl font-bold mb-12 text-center">
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Education
            </span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                degree: 'Bachelor of Technology (BTech) in Information Technology',
                school: 'Chandigarh University',
                period: 'May 2020 - July 2024',
                location: 'Punjab',
              },
              {
                degree: 'Higher Secondary Education (12th Grade), Science Stream',
                school: 'Govt. Sen. Sec. School Garli',
                period: 'April 2019 - May 2020',
                location: 'Hamirpur, Himachal Pradesh',
              },
            ].map((edu, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + index * 0.1 }}
                whileHover={{ scale: 1.02 }}
                className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-6 hover:border-purple-500/60 transition-all duration-300"
              >
                <h4 className="text-lg font-bold text-white mb-2">{edu.degree}</h4>
                <p className="text-purple-400 font-semibold mb-2">{edu.school}</p>
                <div className="flex items-center gap-2 text-gray-400 text-sm mb-1">
                  <Calendar size={14} />
                  {edu.period}
                </div>
                <div className="flex items-center gap-2 text-gray-400 text-sm">
                  <MapPin size={14} />
                  {edu.location}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Experience
