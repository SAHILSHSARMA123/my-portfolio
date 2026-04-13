'use client'

import { motion } from 'framer-motion'
import { ReactIcon, NextJSIcon, JavaScriptIcon, TypeScriptIcon, TailwindIcon, HTMLIcon, CSSIcon, GitIcon } from '@/components/Icons'

const TechStack = () => {
  const technologies = [
    {
      name: 'React',
      icon: ReactIcon,
      color: 'from-blue-400 to-cyan-400',
      description: 'UI Library',
    },
    {
      name: 'Next.js',
      icon: NextJSIcon,
      color: 'from-slate-400 to-gray-600',
      description: 'Framework',
    },
    {
      name: 'TypeScript',
      icon: TypeScriptIcon,
      color: 'from-blue-600 to-blue-400',
      description: 'Language',
    },
    {
      name: 'JavaScript',
      icon: JavaScriptIcon,
      color: 'from-yellow-400 to-orange-400',
      description: 'Language',
    },
    {
      name: 'Tailwind CSS',
      icon: TailwindIcon,
      color: 'from-cyan-400 to-blue-500',
      description: 'Styling',
    },
    {
      name: 'HTML',
      icon: HTMLIcon,
      color: 'from-orange-400 to-red-500',
      description: 'Markup',
    },
    {
      name: 'CSS',
      icon: CSSIcon,
      color: 'from-blue-400 to-purple-500',
      description: 'Styling',
    },
    {
      name: 'Git',
      icon: GitIcon,
      color: 'from-orange-500 to-red-600',
      description: 'Version Control',
    },
  ]

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const item = {
    hidden: { opacity: 0, scale: 0.8 },
    show: { opacity: 1, scale: 1 },
  }

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Tech Stack
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Technologies and tools I use to build amazing web experiences
          </p>
        </motion.div>

        {/* Tech Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4"
        >
          {technologies.map((tech, index) => {
            const Icon = tech.icon
            return (
              <motion.div
                key={tech.name}
                variants={item}
                whileHover={{
                  y: -10,
                  scale: 1.1,
                  transition: { duration: 0.3 },
                }}
                className="group cursor-pointer"
              >
                <div className="relative">
                  {/* Background Glow */}
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-all duration-300" />

                  {/* Card */}
                  <div className={`relative bg-gradient-to-br from-slate-800/60 to-slate-900/60 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-6 flex flex-col items-center justify-center h-40 group-hover:border-purple-500/60 transition-all duration-300`}>
                    {/* Icon */}
                    <motion.div
                      whileHover={{ rotate: 360, scale: 1.2 }}
                      transition={{ duration: 0.6 }}
                      className={`w-16 h-16 mb-3 text-transparent bg-gradient-to-r ${tech.color} bg-clip-text flex items-center justify-center`}
                    >
                      <Icon className="w-12 h-12" />
                    </motion.div>

                    {/* Text */}
                    <h3 className="text-white font-bold text-center text-sm group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-400 group-hover:bg-clip-text transition-all duration-300">
                      {tech.name}
                    </h3>
                    <p className="text-gray-500 text-xs mt-1 group-hover:text-gray-300 transition-colors">
                      {tech.description}
                    </p>

                    {/* Shine Effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-2xl" />
                  </div>
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Skills Categories */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {[
            {
              title: 'Frontend',
              skills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'JavaScript'],
            },
            {
              title: 'Tools & Platform',
              skills: ['VS Code', 'GitHub', 'Git', 'Figma'],
            },
            {
              title: 'Specializations',
              skills: ['Responsive Design', 'Web Optimization', 'UI/UX', 'Animations'],
            },
          ].map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 + index * 0.1 }}
              className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-6 hover:border-purple-500/50 transition-all duration-300"
            >
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <span className="w-2 h-2 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full" />
                {category.title}
              </h3>
              <div className="space-y-2">
                {category.skills.map((skill) => (
                  <motion.div
                    key={skill}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="text-gray-300 text-sm flex items-center gap-2"
                  >
                    <span className="w-1 h-1 bg-purple-400 rounded-full" />
                    {skill}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default TechStack
